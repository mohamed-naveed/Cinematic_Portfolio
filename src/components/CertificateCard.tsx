"use client";

import { useRef, useState } from "react";
import styles from "../styles/CertificateCard.module.css";

interface CertificateCardProps {
  logo: string;
  platform: string;
  title: string;
  desc: string;
}

export default function CertificateCard({ logo, platform, title, desc }: CertificateCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const spotlight = spotlightRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 3D Tilt calculation
    const rotateX = -((y / rect.height) - 0.5) * 12;
    const rotateY = ((x / rect.width) - 0.5) * 12;
    setTransformStyle(`rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(10px)`);

    // Spotlight calculation
    if (spotlight) {
      spotlight.style.background = `radial-gradient(circle 180px at ${x}px ${y}px, rgba(249, 115, 22, 0.08), transparent 80%)`;
      spotlight.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "";
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <div 
      ref={cardRef}
      className={`${styles.credCard} gc tilt-card`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {/* Spotlight overlay */}
      <div ref={spotlightRef} className={styles.spotlight} />
      
      {/* Hover shine effect */}
      <div className={styles.credShine} />

      <div className={styles.credTop}>
        <div className={styles.credLogo}>{logo}</div>
        <span className={styles.credPlatformTag}>{platform}</span>
      </div>
      
      <h4 className={styles.credTitle}>{title}</h4>
      <p className={styles.credDesc}>{desc}</p>
    </div>
  );
}
