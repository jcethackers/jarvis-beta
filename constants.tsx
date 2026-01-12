import React from 'react';
import { Chapter } from './types';

export const APP_NAME = "Lumina & Shadow";

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "The Awakening",
    subtitle: "Top Notes",
    text: "It begins with a whisper. A sudden burst of Bergamot and frozen ozone that captures the fleeting moment before dawn. Sharp, ethereal, and impossibly bright.",
    image: "https://picsum.photos/seed/ice/1920/1080", // Cold/Fresh
    colorHex: "#A5F3FC" // Cyan-200
  },
  {
    id: 2,
    title: "The Bloom",
    subtitle: "Heart Notes",
    text: "As the skin warms, the complexity unfolds. Rare midnight Jasmine intertwined with spicy Pink Pepper. It is the pulse of the fragrance, beating with a floral rhythm.",
    image: "https://picsum.photos/seed/flower/1920/1080", // Floral/Rich
    colorHex: "#FBCFE8" // Pink-200
  },
  {
    id: 3,
    title: "The Eternal",
    subtitle: "Base Notes",
    text: "The memory that remains. Smoky Oud, aged Sandalwood, and a touch of raw Amber. It clings to existence, a dark shadow that defines the light.",
    image: "https://picsum.photos/seed/wood/1920/1080", // Dark/Woody
    colorHex: "#D4AF37" // Gold
  }
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Void & Velvet",
    price: "$240",
    image: "https://picsum.photos/seed/perfume1/600/600",
    cols: "col-span-12 md:col-span-8",
    desc: "Black currant and smoked leather."
  },
  {
    id: 2,
    name: "Solar Flare",
    price: "$195",
    image: "https://picsum.photos/seed/perfume2/600/600",
    cols: "col-span-6 md:col-span-4",
    desc: "Yuzu and hot sand."
  },
  {
    id: 3,
    name: "Night Shade",
    price: "$210",
    image: "https://picsum.photos/seed/perfume3/600/600",
    cols: "col-span-6 md:col-span-4",
    desc: "Violet leaf and wet earth."
  },
  {
    id: 4,
    name: "Ethereal Mist",
    price: "$180",
    image: "https://picsum.photos/seed/perfume4/600/600",
    cols: "col-span-12 md:col-span-8",
    desc: "White tea and musk."
  }
];