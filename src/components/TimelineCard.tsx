"use client";

import { useRef } from "react";
import styles from "../styles/TimelineCard.module.css";

interface TimelineCardProps {
  year: string;
  title: string;
  sub: string;
}

export default function TimelineCard({ year, title, sub }: TimelineCardProps) {
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const spotlight = spotlightRef.current;
    if (!card || !spotlight) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    spotlight.style.background = `radial-gradient(circle 220px at ${x}px ${y}px, rgba(249, 115, 22, 0.08), transparent 80%)`;
    spotlight.style.opacity = "1";
  };

  const handleMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "";
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <div className={styles.timelineItem}>
      <div className={styles.timelineDot} />
      <div 
        className={styles.timelineContent}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Spotlight overlay */}
        <div ref={spotlightRef} className={styles.spotlight} />
        
        <span className={styles.timelineDate}>{year}</span>
        <h3 className={styles.timelineTitle}>{title}</h3>
        <p className={styles.timelineSub}>{sub}</p>
      </div>
    </div>
  );
}
