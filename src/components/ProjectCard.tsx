"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import styles from "../styles/ProjectCard.module.css";

interface ProjectCardProps {
  title: string;
  year: string;
  subtitle: string;
  bullets: string[];
  techTags: string[];
  imageSrc: string;
  githubUrl: string;
}

export default function ProjectCard({
  title,
  year,
  subtitle,
  bullets,
  techTags,
  imageSrc,
  githubUrl,
}: ProjectCardProps) {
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
    setTransformStyle(`rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(12px)`);

    // Spotlight calculation
    if (spotlight) {
      spotlight.style.background = `radial-gradient(circle 220px at ${x}px ${y}px, rgba(249, 115, 22, 0.08), transparent 80%)`;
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
      className={`${styles.projectCard} gc tilt-card`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {/* Animated Conic Gradient Border */}
      <div className={styles.borderAnim}>
        <div className={styles.borderAnimGradient} />
      </div>

      {/* Spotlight overlay */}
      <div ref={spotlightRef} className={styles.spotlight} />

      {/* Image Container */}
      <div className={styles.imageWrapper}>
        <Image
          src={imageSrc}
          alt={title}
          className={styles.projectImage}
          width={600}
          height={300}
          priority
        />
        <div className={styles.imageOverlay} />
      </div>

      {/* Card Content */}
      <div className={styles.cardContent}>
        <span className={styles.yearBadge}>{year}</span>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.subtitle}>{subtitle}</p>

        <ul className={styles.bullets}>
          {bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>

        {/* Footer with tech tags and GitHub */}
        <div className={styles.footer}>
          <div className={styles.techTags}>
            {techTags.map((tag, idx) => (
              <span key={idx}>{tag}</span>
            ))}
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubBtn}
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" className={styles.githubIcon}>
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
