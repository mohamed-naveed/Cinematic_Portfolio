"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from '../styles/VideoIntro.module.css';

export default function VideoIntro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLDivElement>(null);
  const lastNameRef = useRef<HTMLDivElement>(null);
  const tagListRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientVideoRef = useRef<HTMLVideoElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);

  // Sync video play/pause states
  useEffect(() => {
    if (isPlaying) {
      videoRef.current?.play().catch(e => console.log("Foreground video play issue:", e));
      ambientVideoRef.current?.play().catch(e => console.log("Ambient video play issue:", e));
    } else {
      videoRef.current?.pause();
      ambientVideoRef.current?.pause();
    }
  }, [isPlaying]);

  // Sync mute/unmute states
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
    if (ambientVideoRef.current) {
      ambientVideoRef.current.muted = true;
    }
  }, [isMuted]);

  // GSAP animations for the opening screen
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" }
      });

      // 1. Smooth fade-in of the entire landing container
      tl.fromTo(containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.8, ease: "power2.inOut" }
      );

      // 2. Staggered typography reveals on the left
      tl.fromTo(taglineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4 },
        "-=1.2"
      );

      tl.fromTo([firstNameRef.current, lastNameRef.current],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.6, stagger: 0.15 },
        "-=1.1"
      );

      tl.fromTo(tagListRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=0.9"
      );

      // 3. Subtle reveal of the scroll indicator and sound control
      tl.fromTo([scrollIndicatorRef.current, controlsRef.current],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 1.2 },
        "-=0.7"
      );
    });

    // Auto-hide sound wave hint
    const timer = setTimeout(() => {
      setShowSoundHint(false);
    }, 5500);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
    if (isMuted) {
      setShowSoundHint(false);
    }
  };

  const handleScreenClick = () => {
    if (isMuted) {
      setIsMuted(false);
      setShowSoundHint(false);
    }
  };

  const scrollToAbout = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const element = document.getElementById("about-section");
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      ref={containerRef}
      className={styles.hero}
      onClick={handleScreenClick}
      title={isMuted ? "Click anywhere to unmute" : undefined}
    >
      {/* Ambient Blurred Video Layer */}
      <div className={styles.ambientVideoContainer}>
        <video
          ref={ambientVideoRef}
          className={styles.ambientVideo}
          src="/Animated_video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      {/* Main Foreground Fullscreen Video */}
      <div className={styles.mainVideoContainer}>
        <video
          ref={videoRef}
          className={styles.mainVideo}
          src="/Animated_video.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
      </div>

      {/* Dark Cinematic Gradient Overlay */}
      <div className={styles.overlay} />

      {/* Centered Left-Aligned Typography exactly matching the reference image */}
      <div ref={contentRef} className={styles.heroContent}>
        <div ref={taglineRef} className={styles.tagline}>
          {"Hi, I'm"}
        </div>

        <div className={styles.nameContainer}>
          <h1 ref={firstNameRef} className={styles.firstName}>Mohamad</h1>
          <h1 ref={lastNameRef} className={styles.lastName}>Naveed H</h1>
        </div>

        <div ref={tagListRef} className={styles.tagList}>
          <span>SOFTWARE ENGINEER</span>
          <span className={styles.bulletSeparator}>•</span>
          <span>FULL-STACK DEVELOPER</span>
        </div>
      </div>

      {/* Subtle Media Controls Bottom-Right */}
      <div ref={controlsRef} className={styles.controls}>
        {/* Animated Sound Hint */}
        <div className={`${styles.soundHint} ${showSoundHint ? '' : styles.hidden}`}>
          <span className={styles.soundWaves}>
            <span className={styles.waveBar}></span>
            <span className={styles.waveBar}></span>
            <span className={styles.waveBar}></span>
            <span className={styles.waveBar}></span>
          </span>
          Tap for sound
        </div>

        <button onClick={toggleMute} className={styles.glassButton} aria-label={isMuted ? "Unmute" : "Mute"}>
          {isMuted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          )}
        </button>

        <button onClick={togglePlay} className={styles.glassButton} aria-label={isPlaying ? "Pause" : "Play"}>
          {isPlaying ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="6" y="4" width="4" height="16"></rect>
              <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          )}
        </button>
      </div>

      {/* Subtly Animated Scroll Indicator */}
      <div ref={scrollIndicatorRef} className={styles.scrollIndicator} onClick={scrollToAbout}>
        <span className={styles.scrollText}>SCROLL DOWN</span>
        <div className={styles.pulseLineContainer}>
          <div className={styles.pulseLine}></div>
        </div>
      </div>
    </section>
  );
}
