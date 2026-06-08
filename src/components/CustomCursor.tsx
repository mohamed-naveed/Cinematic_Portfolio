"use client";

import { useEffect, useRef, useState } from 'react';
import styles from '../styles/CustomCursor.module.css';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    // Check if device supports hover/mouse
    const mediaQuery = window.matchMedia("(any-hover: hover)");
    if (!mediaQuery.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsHidden(false);
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const onMouseEnter = () => {
      setIsHidden(false);
    };

    // Interpolation (lerp) factor for the trailing ring
    const delay = 0.15; 

    let animationFrameId: number;

    const updateCursor = () => {
      // Direct update for the dot
      if (dot) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Smooth interpolation for the trailing ring
      ringX += (mouseX - ringX) * delay;
      ringY += (mouseY - ringY) * delay;

      if (ring) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(updateCursor);
    };

    animationFrameId = requestAnimationFrame(updateCursor);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive = 
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest(`.${styles.interactive}`) ||
        target.classList.contains('interactive-hover') ||
        target.closest('[class*="gc"]') ||
        target.closest('[class*="tilt-card"]') ||
        target.closest('[class*="skillBadge"]') ||
        target.closest('[class*="contactCard"]');

      if (isInteractive) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (typeof window !== 'undefined' && !window.matchMedia("(any-hover: hover)").matches) {
    return null;
  }

  return (
    <>
      <div 
        ref={dotRef} 
        className={`${styles.cursorDot} ${isHidden ? styles.hidden : ''} ${isHovered ? styles.hovered : ''}`}
      />
      <div 
        ref={ringRef} 
        className={`${styles.cursorRing} ${isHidden ? styles.hidden : ''} ${isHovered ? styles.hovered : ''}`}
      />
    </>
  );
}
