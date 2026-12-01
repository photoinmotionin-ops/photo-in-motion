import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Aperture, 
  Camera, 
  Play, 
  Pause,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import './CinematicReveal.css';

gsap.registerPlugin(ScrollTrigger);

const defaultGalleryMoments = [
  {
    id: 1,
    tag: "ROYAL WEDDING",
    title: "Forever Begins at Sacred Dusk",
    focal: "85mm • f/1.4 • ISO 100",
    desc: "Vows whispered beneath temple archways as the golden hour blesses every vow.",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
    thumb: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    tag: "CINEMATIC HALDI",
    title: "Golden Petals & Joyous Tears",
    focal: "50mm • f/1.2 • ISO 200",
    desc: "Unbridled laughter and flying marigold showers captured in slow-motion warmth.",
    url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85",
    thumb: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    tag: "PRE-WEDDING DAWN",
    title: "Whispers Across The Mist",
    focal: "35mm • f/1.8 • ISO 160",
    desc: "Quiet intimacy framed by serene waters, morning reflections, and timeless poetry.",
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
    thumb: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    tag: "GRAND CELEBRATION",
    title: "The Euphoria of Royal Baraat",
    focal: "24mm • f/2.0 • ISO 400",
    desc: "High energy, celebratory drums, and kaleidoscopic colors frozen at peak motion.",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85",
    thumb: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    tag: "STARLIT RECEPTION",
    title: "First Dance Under Chandeliers",
    focal: "105mm • f/2.8 • ISO 800",
    desc: "Chandelier glints, velvet suits, and the quiet universe of two lovers dancing alone.",
    url: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1400&q=85",
    thumb: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    tag: "SOUL PORTRAIT",
    title: "Elegance in The Mirror",
    focal: "85mm • f/1.4 • ISO 100",
    desc: "The bridal veil catching soft natural window light in profound stillness.",
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=85",
    thumb: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=400&q=80"
  }
];

export default function CinematicReveal({ moments }) {
  const galleryMoments = (moments && Array.isArray(moments) && moments.length > 0)
    ? moments.map((m, i) => ({
        id: m.id || i + 1,
        tag: m.tag || '',
        title: m.title || '',
        focal: m.focal || '',
        desc: m.desc || '',
        url: m.url || m.img || m.image || '',
        thumb: m.thumb || m.url || m.img || m.image || ''
      }))
    : defaultGalleryMoments;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const detailsRef = useRef(null);

  // Auto advance
  useEffect(() => {
    if (isPaused || isTransitioning) return;
    const timer = setInterval(() => {
      goTo((activeIndex + 1) % galleryMoments.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused, isTransitioning, galleryMoments.length]);

  const goTo = (index) => {
    if (index === activeIndex || isTransitioning) return;
    setIsTransitioning(true);
    
    // Simple fade transition
    gsap.to('.active-slide-image', {
      opacity: 0,
      scale: 1.05,
      duration: 0.45,
      ease: 'power2.inOut',
      onComplete: () => {
        setActiveIndex(index);
        gsap.fromTo('.active-slide-image',
          { opacity: 0, scale: 1.08 },
          { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' }
        );
        setTimeout(() => setIsTransitioning(false), 200);
      }
    });
  };

  // Entrance animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(stageRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(detailsRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const active = galleryMoments[activeIndex] || galleryMoments[0];
  const prevIndex = (activeIndex - 1 + galleryMoments.length) % galleryMoments.length;
  const nextIndex = (activeIndex + 1) % galleryMoments.length;

  return (
    <section className="cinematic-reveal-container" ref={containerRef}>
      {/* Atmosphere */}
      <div className="cinematic-ambient-radial" />
      <div className="cinematic-film-noise" />
      <div className="cinematic-grid-vignette" />

      {/* Header */}
      <div className="reveal-header text-center">
        <div className="reveal-badge-pill">
          <Aperture className="w-3.5 h-3.5 text-gold" />
          <span>CINEMATIC MOMENTS</span>
        </div>
        <h2 className="reveal-main-heading">
          Frames That <span>Live Forever</span>
        </h2>
        <p className="reveal-sub-heading">
          A curated selection of our most evocative frames — each one a story in light and emotion.
        </p>
      </div>

      {/* MAIN STAGE */}
      <div 
        className="cinematic-stage-wrap new-coverflow"
        ref={stageRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Side Previews */}
        <div 
          className="side-preview side-preview-left"
          onClick={() => goTo(prevIndex)}
        >
          <img src={galleryMoments[prevIndex].thumb} alt="" />
          <div className="side-preview-overlay" />
        </div>

        <div 
          className="side-preview side-preview-right"
          onClick={() => goTo(nextIndex)}
        >
          <img src={galleryMoments[nextIndex].thumb} alt="" />
          <div className="side-preview-overlay" />
        </div>

        {/* Main Active Image */}
        <div className="main-slide-frame">
          <div className="main-slide-inner">
            <img
              key={active.id}
              src={active.url}
              alt={active.title}
              className="active-slide-image"
            />
            
            {/* Subtle film overlay */}
            <div className="film-grain-overlay" />
            
            {/* Corner accents */}
            <div className="frame-corner top-left" />
            <div className="frame-corner top-right" />
            <div className="frame-corner bottom-left" />
            <div className="frame-corner bottom-right" />
          </div>

          {/* Navigation Arrows */}
          <button 
            className="nav-arrow nav-arrow-left"
            onClick={() => goTo(prevIndex)}
            aria-label="Previous"
          >
            <ChevronLeft size={22} />
          </button>
          <button 
            className="nav-arrow nav-arrow-right"
            onClick={() => goTo(nextIndex)}
            aria-label="Next"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* META + CONTROLS */}
      <div className="reveal-meta-panel" ref={detailsRef}>
        <div className="meta-top-row">
          <div className="meta-category-row">
            <span className="meta-category-badge">{active.tag}</span>
            <span className="meta-focal">{active.focal}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            className="orbit-pause-toggle-btn"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-gold" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-gold" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        <h3 className="meta-story-title">{active.title}</h3>
        <p className="meta-story-description">{active.desc}</p>

        {/* Progress + Counter */}
        <div className="progress-and-counter">
          <div className="progress-track">
            <div 
              className="progress-fill"
              style={{ width: `${((activeIndex + 1) / galleryMoments.length) * 100}%` }}
            />
          </div>
          <span className="meta-index-ticker">
            {String(activeIndex + 1).padStart(2, '0')} / {String(galleryMoments.length).padStart(2, '0')}
          </span>
        </div>

        {/* Thumbnail Strip */}
        <div className="meta-thumbnails-strip">
          {galleryMoments.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => goTo(idx)}
              className={`thumb-nav-pill ${idx === activeIndex ? 'thumb-nav-active' : ''}`}
              title={item.title}
            >
              <img src={item.thumb} alt={item.tag} className="thumb-nav-img" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}