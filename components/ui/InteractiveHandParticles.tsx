
"use client"
import React, { useEffect, useRef, useState } from "react"
import * as THREE from "three"

// Type definitions for MediaPipe globals added via script tags
declare global {
  interface Window {
    Hands: any;
    Camera: any;
  }
}

export const InteractiveHandParticles: React.FC<{ className?: string }> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  const [activeShape, setActiveShape] = useState("Sphere");

  useEffect(() => {
    if (!containerRef.current || !videoRef.current) return;

    // --- 1. CONFIGURATION ---
    const PARTICLE_COUNT = 8000;
    const PARTICLE_SIZE = 0.15;
    const MORPH_SPEED = 0.08;

    // --- 2. THREE.JS SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.02); // Match bg color

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- 3. PARTICLE SYSTEM SETUP ---
    const shapes: Record<string, number[]> = {
        sphere: [],
        heart: [],
        saturn: [],
        flower: [],
        fireworks: []
    };

    const geometry = new THREE.BufferGeometry();
    const initialPositions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    
    // Brand Colors: Cyan to Pink/Gold gradient
    const color1 = new THREE.Color(0xA5F3FC); // Cyan
    const color2 = new THREE.Color(0xD4AF37); // Gold

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        initialPositions[i * 3] = (Math.random() - 0.5) * 10;
        initialPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        initialPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;

        const mixedColor = color1.clone().lerp(color2, Math.random());
        colors[i * 3] = mixedColor.r;
        colors[i * 3 + 1] = mixedColor.g;
        colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(initialPositions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Texture Helper
    const createCircleTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 32; canvas.height = 32;
        const context = canvas.getContext('2d');
        if (context) {
            const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
            gradient.addColorStop(0, 'rgba(255,255,255,1)');
            gradient.addColorStop(0.2, 'rgba(255,255,255,0.8)');
            gradient.addColorStop(0.5, 'rgba(255,255,255,0.2)');
            gradient.addColorStop(1, 'rgba(0,0,0,0)');
            context.fillStyle = gradient;
            context.fillRect(0, 0, 32, 32);
        }
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    };

    const material = new THREE.PointsMaterial({
        size: PARTICLE_SIZE,
        vertexColors: true,
        map: createCircleTexture(),
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- 4. SHAPE GENERATORS ---
    const generateShapes = () => {
        // 1. Sphere
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const phi = Math.acos(-1 + (2 * i) / PARTICLE_COUNT);
            const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi;
            const r = 4;
            shapes.sphere.push(
                r * Math.cos(theta) * Math.sin(phi),
                r * Math.sin(theta) * Math.sin(phi),
                r * Math.cos(phi)
            );
        }

        // 2. Heart
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const t = Math.random() * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
            const z = (Math.random() - 0.5) * 4;
            const scale = 0.25;
            shapes.heart.push(x * scale, y * scale, z);
        }

        // 3. Saturn
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            if (i < PARTICLE_COUNT * 0.7) {
                const phi = Math.acos(-1 + (2 * i) / (PARTICLE_COUNT * 0.7));
                const theta = Math.sqrt((PARTICLE_COUNT * 0.7) * Math.PI) * phi;
                const r = 2.5;
                shapes.saturn.push(r * Math.cos(theta) * Math.sin(phi), r * Math.sin(theta) * Math.sin(phi), r * Math.cos(phi));
            } else {
                const angle = Math.random() * Math.PI * 2;
                const radius = 3.5 + Math.random() * 2.5;
                shapes.saturn.push(Math.cos(angle) * radius, (Math.random() - 0.5) * 0.2, Math.sin(angle) * radius);
            }
        }

        // 4. Flower
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const u = Math.random() * Math.PI * 2;
            const v = Math.random() * Math.PI;
            const r = 3 + Math.sin(5 * u) * Math.sin(4 * v);
            shapes.flower.push(r * Math.sin(v) * Math.cos(u), r * Math.sin(v) * Math.sin(u), r * Math.cos(v));
        }

        // 5. Fireworks
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            shapes.fireworks.push((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15);
        }
    }
    generateShapes();

    let currentShapeArr = shapes.sphere;
    let gestureScale = 1;
    let targetRotationX = 0;
    let targetRotationY = 0;

    // --- 5. MEDIAPIPE LOGIC ---
    let cameraInstance: any = null;

    const onResults = (results: any) => {
        setLoading(false);
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const landmarks = results.multiHandLandmarks[0];

            // Position mapping
            const handX = (0.5 - landmarks[9].x) * 15;
            const handY = (0.5 - landmarks[9].y) * 10;

            // Gesture Detection
            let fingersUp = 0;
            if (landmarks[8].y < landmarks[6].y) fingersUp++; // Index
            if (landmarks[12].y < landmarks[10].y) fingersUp++; // Middle
            if (landmarks[16].y < landmarks[14].y) fingersUp++; // Ring
            if (landmarks[20].y < landmarks[18].y) fingersUp++; // Pinky
            if (Math.abs(landmarks[4].x - landmarks[0].x) > 0.05) fingersUp++; // Thumb approx

            if (fingersUp === 0) { currentShapeArr = shapes.fireworks; setActiveShape("Chaos"); }
            if (fingersUp === 1) { currentShapeArr = shapes.heart; setActiveShape("Heart"); }
            if (fingersUp === 2) { currentShapeArr = shapes.saturn; setActiveShape("Cosmos"); }
            if (fingersUp === 3) { currentShapeArr = shapes.flower; setActiveShape("Bloom"); }
            if (fingersUp >= 4)  { currentShapeArr = shapes.sphere; setActiveShape("Sphere"); }

            // Pinch Scale
            const dx = landmarks[8].x - landmarks[4].x;
            const dy = landmarks[8].y - landmarks[4].y;
            const distance = Math.sqrt(dx*dx + dy*dy);
            const targetScale = Math.min(Math.max((distance * 10), 0.5), 2.5);
            
            gestureScale += (targetScale - gestureScale) * 0.1;
            targetRotationX = handY * 0.1;
            targetRotationY = handX * 0.1;

            // Dynamic Color
            const hue = (landmarks[9].x + Date.now() * 0.0001) % 1;
            material.color.setHSL(hue, 1.0, 0.6);
        } else {
             // Idle
             gestureScale += (1 - gestureScale) * 0.05;
             targetRotationY += 0.005; 
        }
    };

    if (window.Hands && window.Camera && videoRef.current) {
        const hands = new window.Hands({locateFile: (file: string) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }});

        hands.setOptions({
            maxNumHands: 1,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });
        hands.onResults(onResults);

        cameraInstance = new window.Camera(videoRef.current, {
            onFrame: async () => {
                await hands.send({image: videoRef.current});
            },
            width: 320,
            height: 240
        });
        cameraInstance.start();
    }

    // --- 6. ANIMATION LOOP ---
    let animationId: number;
    const animate = () => {
        animationId = requestAnimationFrame(animate);

        const positions = particles.geometry.attributes.position.array as Float32Array;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const ix = i * 3;
            let tx = currentShapeArr[ix] * gestureScale;
            let ty = currentShapeArr[ix + 1] * gestureScale;
            let tz = currentShapeArr[ix + 2] * gestureScale;

            positions[ix] += (tx - positions[ix]) * MORPH_SPEED;
            positions[ix + 1] += (ty - positions[ix + 1]) * MORPH_SPEED;
            positions[ix + 2] += (tz - positions[ix + 2]) * MORPH_SPEED;
        }

        particles.geometry.attributes.position.needsUpdate = true;
        particles.rotation.x += (targetRotationX - particles.rotation.x) * 0.05;
        particles.rotation.y += (targetRotationY - particles.rotation.y) * 0.05;
        
        const time = Date.now() * 0.001;
        particles.position.y = Math.sin(time) * 0.5;

        renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
        if (!containerRef.current) return;
        camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);
        if (cameraInstance) cameraInstance.stop();
        if (containerRef.current && containerRef.current.contains(renderer.domElement)) {
            containerRef.current.removeChild(renderer.domElement);
        }
        geometry.dispose();
        material.dispose();
        renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden ${className || ''}`}>
      {/* Video Preview & Controls */}
      <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-4 pointer-events-none">
        <div className="w-32 h-24 rounded-lg overflow-hidden border border-white/10 glass-panel relative shadow-2xl">
            <video ref={videoRef} className="w-full h-full object-cover scale-x-[-1]" playsInline muted />
            {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-obsidian/80 text-[10px] text-white tracking-widest uppercase">
                    Initializing...
                </div>
            )}
        </div>
        
        {/* Instructions */}
        <div className="glass-panel p-4 rounded-sm border border-white/10 backdrop-blur-md">
            <div className="text-[10px] uppercase tracking-widest text-gold mb-2">Gesture Control</div>
            <ul className="text-xs text-gray-400 space-y-1 font-light">
                <li className={activeShape === 'Heart' ? 'text-white' : ''}><span className="text-gold">1 Finger:</span> Heart</li>
                <li className={activeShape === 'Cosmos' ? 'text-white' : ''}><span className="text-gold">2 Fingers:</span> Cosmos</li>
                <li className={activeShape === 'Bloom' ? 'text-white' : ''}><span className="text-gold">3 Fingers:</span> Bloom</li>
                <li className={activeShape === 'Sphere' ? 'text-white' : ''}><span className="text-gold">5 Fingers:</span> Sphere</li>
                <li><span className="text-gold">Pinch:</span> Resize</li>
            </ul>
        </div>
      </div>
    </div>
  );
}
