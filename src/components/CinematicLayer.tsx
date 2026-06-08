"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import styles from '../styles/CinematicLayer.module.css';

export default function CinematicLayer() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera Setup - Perspective for strong 3D depth field
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 8);

    // WebGLRenderer - Transparent, antialiased, performance optimized
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio to 2 for performance
    currentMount.appendChild(renderer.domElement);

    // Helper: Create a high-res radial gradient texture for soft, dreamy bokeh
    const createBokehTexture = (colorStop0: string, colorStop1: string, colorStop2: string) => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, colorStop0);
        gradient.addColorStop(0.2, colorStop1);
        gradient.addColorStop(0.6, colorStop2);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearFilter;
      return texture;
    };

    // Textures for different layers
    // 1. Warm Golden/Orange Bokeh
    const warmBokehTexture = createBokehTexture(
      'rgba(255, 255, 255, 1)',
      'rgba(249, 115, 22, 0.8)', // Orange core
      'rgba(249, 115, 22, 0.1)'  // Outer halo
    );

    // 2. Soft Blue/White Bokeh
    const coolBokehTexture = createBokehTexture(
      'rgba(255, 255, 255, 1)',
      'rgba(59, 130, 246, 0.7)',  // Blue core
      'rgba(59, 130, 246, 0.08)' // Outer halo
    );

    // LAYER 1: Background dust particles (Denser, smaller, cool white/blue color, far Z)
    const bgCount = 200;
    const bgGeometry = new THREE.BufferGeometry();
    const bgPositions = new Float32Array(bgCount * 3);
    for (let i = 0; i < bgCount; i++) {
      bgPositions[i * 3] = (Math.random() - 0.5) * 35;     // Wide spread X
      bgPositions[i * 3 + 1] = (Math.random() - 0.5) * 20; // Wide spread Y
      bgPositions[i * 3 + 2] = -10 - Math.random() * 15;   // Deep background Z (-10 to -25)
    }
    bgGeometry.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    
    const bgMaterial = new THREE.PointsMaterial({
      size: 0.15,
      map: coolBokehTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const bgParticles = new THREE.Points(bgGeometry, bgMaterial);
    scene.add(bgParticles);

    // LAYER 2: Midground floating bokeh (Medium count, warm orange/golden highlights)
    const midCount = 80;
    const midGeometry = new THREE.BufferGeometry();
    const midPositions = new Float32Array(midCount * 3);
    for (let i = 0; i < midCount; i++) {
      midPositions[i * 3] = (Math.random() - 0.5) * 22;     // Mid spread X
      midPositions[i * 3 + 1] = (Math.random() - 0.5) * 12; // Mid spread Y
      midPositions[i * 3 + 2] = -2 - Math.random() * 8;     // Mid depth Z (-2 to -10)
    }
    midGeometry.setAttribute('position', new THREE.BufferAttribute(midPositions, 3));

    const midMaterial = new THREE.PointsMaterial({
      size: 0.45,
      map: warmBokehTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    const midParticles = new THREE.Points(midGeometry, midMaterial);
    scene.add(midParticles);

    // LAYER 3: Foreground camera leaks (Sparse, very large, slow moving, close Z)
    const fgCount = 20;
    const fgGeometry = new THREE.BufferGeometry();
    const fgPositions = new Float32Array(fgCount * 3);
    for (let i = 0; i < fgCount; i++) {
      fgPositions[i * 3] = (Math.random() - 0.5) * 10;     // Narrower spread X
      fgPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;  // Narrower spread Y
      fgPositions[i * 3 + 2] = 1 + Math.random() * 4;      // In front of focus Z (1 to 5, close to camera at 8)
    }
    fgGeometry.setAttribute('position', new THREE.BufferAttribute(fgPositions, 3));

    const fgMaterial = new THREE.PointsMaterial({
      size: 1.8,
      map: warmBokehTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.22, // Very low opacity to keep it subtle and moody, not distracting
      depthWrite: false,
    });
    const fgParticles = new THREE.Points(fgGeometry, fgMaterial);
    scene.add(fgParticles);

    // Mouse interactive coordinates
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event: MouseEvent) => {
      // Normalize to -1 to 1 range
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Animation variables
    let animationFrameId: number;

    const animate = () => {
      const elapsedTime = performance.now() * 0.001;

      // 1. Slow floating movements using mathematical sine-wave offsets
      // Background rotates slowly
      bgParticles.rotation.y = elapsedTime * 0.015;
      bgParticles.position.y = Math.sin(elapsedTime * 0.1) * 0.15;

      // Midground floats slightly opposite
      midParticles.rotation.y = -elapsedTime * 0.025;
      midParticles.position.y = Math.cos(elapsedTime * 0.08) * 0.2;
      midParticles.position.x = Math.sin(elapsedTime * 0.05) * 0.1;

      // Foreground floats in a very lazy, slow motion
      fgParticles.position.y = Math.sin(elapsedTime * 0.04) * 0.3;
      fgParticles.position.x = Math.cos(elapsedTime * 0.03) * 0.25;

      // 2. Camera Parallax Lerping
      // Ease camera position based on mouse coordinate target
      targetX = mouseX * 1.8;
      targetY = mouseY * 1.2;

      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (targetY - camera.position.y) * 0.04;
      
      // Keep camera oriented towards a dynamic focal point
      const lookAtTarget = new THREE.Vector3(camera.position.x * 0.25, camera.position.y * 0.25, 0);
      camera.lookAt(lookAtTarget);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Debounced Resize handler
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }, 100);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup logic for Three.js resources to prevent memory leaks
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimeout);

      // Dispose Geometries
      bgGeometry.dispose();
      midGeometry.dispose();
      fgGeometry.dispose();

      // Dispose Materials & Textures
      bgMaterial.dispose();
      midMaterial.dispose();
      fgMaterial.dispose();

      warmBokehTexture.dispose();
      coolBokehTexture.dispose();

      renderer.dispose();

      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={styles.canvasContainer} />;
}
