
"use client"
import React, { useEffect, useRef } from "react"
import * as THREE from "three"

// Vertex Shader
const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Fragment Shader
const fragmentShader = `
uniform float uTime;
uniform sampler2D uTexture;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  float time = uTime * 0.2; // Slower, more elegant
  
  // Liquid distortion effect
  float dx = sin(uv.y * 10.0 + time) * 0.02 + sin(uv.y * 25.0 + time * 1.5) * 0.005;
  float dy = cos(uv.x * 10.0 + time) * 0.02 + cos(uv.x * 25.0 + time * 1.5) * 0.005;
  
  vec2 distortedUv = uv + vec2(dx, dy);
  
  // Vignette for depth
  float dist = distance(uv, vec2(0.5));
  float vignette = smoothstep(0.7, 0.2, dist);
  
  vec4 color = texture2D(uTexture, distortedUv);
  color.rgb *= vignette;
  
  // Add a slight blue-gold tint
  color.rgb += vec3(0.0, 0.02, 0.05) * 0.1;

  gl_FragColor = color;
}
`;

export function LiquidEffectAnimation({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Explicitly target the ID as requested by user logic
    renderer.domElement.id = 'LiquidBackgroundCanvas';
    container.appendChild(renderer.domElement);

    // --- Texture Loading Strategy ---
    const textureLoader = new THREE.TextureLoader();
    textureLoader.crossOrigin = "Anonymous";
    
    // Primary High-Res Abstract Texture
    const textureUrl = "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop";
    
    // Fallback Texture generator
    const createFallbackTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            const grad = ctx.createLinearGradient(0,0,512,512);
            grad.addColorStop(0, '#050505');
            grad.addColorStop(0.5, '#1a1a2e');
            grad.addColorStop(1, '#000000');
            ctx.fillStyle = grad;
            ctx.fillRect(0,0,512,512);
            
            // Add stars/noise
            for(let i=0; i<500; i++) {
                ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.3})`;
                ctx.beginPath();
                ctx.arc(Math.random()*512, Math.random()*512, Math.random()*2, 0, Math.PI*2);
                ctx.fill();
            }
        }
        return new THREE.CanvasTexture(canvas);
    };

    const texture = textureLoader.load(textureUrl, undefined, undefined, (err) => {
        console.warn("Texture load failed, using fallback.", err);
        material.uniforms.uTexture.value = createFallbackTexture();
        material.needsUpdate = true;
    });

    texture.wrapS = THREE.MirroredRepeatWrapping;
    texture.wrapT = THREE.MirroredRepeatWrapping;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    // --- Material & Mesh ---
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uTexture: { value: texture },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);

    // --- Animation Loop ---
    const clock = new THREE.Clock();
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      material.uniforms.uTime.value = elapsed;
      renderer.render(scene, camera);
    };
    
    // Start animation immediately
    animate();

    // --- Resize Handler ---
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
    };
    
    window.addEventListener('resize', handleResize);
    // Trigger once to ensure size is correct
    handleResize();

    // --- Cleanup ---
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      id="LiquidBackground" 
      ref={containerRef} 
      className={`relative w-full h-full overflow-hidden ${className || ''}`}
    />
  );
}
