import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Aperture, Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import './CinematicReveal.css';

gsap.registerPlugin(ScrollTrigger);

const defaultGalleryMoments = [
  {
    id: 1,
    tag: "ROYAL WEDDING",
    title: "Forever Begins at Sacred Dusk",
    focal: "85mm • f/1.4 • ISO 100",
    desc: "Vows whispered beneath temple archways as the golden hour blesses every vow.",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=90",
    thumb: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 2,
    tag: "CINEMATIC HALDI",
    title: "Golden Petals & Joyous Tears",
    focal: "50mm • f/1.2 • ISO 200",
    desc: "Unbridled laughter and flying marigold showers captured in slow-motion warmth.",
    url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=90",
    thumb: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 3,
    tag: "PRE-WEDDING DAWN",
    title: "Whispers Across The Mist",
    focal: "35mm • f/1.8 • ISO 160",
    desc: "Quiet intimacy framed by serene waters, morning reflections, and timeless poetry.",
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=90",
    thumb: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 4,
    tag: "GRAND CELEBRATION",
    title: "The Euphoria of Royal Baraat",
    focal: "24mm • f/2.0 • ISO 400",
    desc: "High energy, celebratory drums, and kaleidoscopic colors frozen at peak motion.",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=90",
    thumb: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 5,
    tag: "STARLIT RECEPTION",
    title: "First Dance Under Chandeliers",
    focal: "105mm • f/2.8 • ISO 800",
    desc: "Chandelier glints, velvet suits, and the quiet universe of two lovers dancing alone.",
    url: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1600&q=90",
    thumb: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 6,
    tag: "SOUL PORTRAIT",
    title: "Elegance in The Mirror",
    focal: "85mm • f/1.4 • ISO 100",
    desc: "The bridal veil catching soft natural window light in profound stillness.",
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=90",
    thumb: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=300&q=80"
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
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  // Auto-play
  useEffect(() => {
    if (isPaused || isAnimating) return;
    const timer = setInterval(() => {
      changeSlide((activeIndex + 1) % galleryMoments.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused, isAnimating]);

  const changeSlide = (nextIndex) => {
    if (nextIndex === activeIndex || isAnimating) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false)
    });

    // Fade out current content
    tl.to(contentRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.4,
      ease: 'power2.in'
    }, 0);

    // Image transition (blur + scale)
    tl.to(imageRef.current, {
      opacity: 0,
      scale: 1.08,
      filter: 'blur(8px)',
      duration: 0.55,
      ease: 'power2.inOut',
      onComplete: () => {
        setActiveIndex(nextIndex);
      }
    }, 0.1);

    // Fade new image in
    tl.fromTo(imageRef.current,
      { opacity: 0, scale: 1.12, filter: 'blur(10px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' },
      0.55
    );

    // Reveal new text
    tl.fromTo(contentRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      0.7
    );
  };

  // Entrance animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cinematic-main-frame',
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const active = galleryMoments[activeIndex];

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
          <span>SELECTED FRAMES</span>
        </div>
        <h2 className="reveal-main-heading">
          Moments That <span>Stay</span>
        </h2>
        <p className="reveal-sub-heading">
          A quiet collection of frames that carry emotion beyond the day itself.
        </p>
      </div>

      {/* MAIN CINEMATIC FRAME */}
      <div className="cinematic-main-frame">
        <div className="main-image-wrapper">
          <img
            ref={imageRef}
            key={active.id}
            src={active.url}
            alt={active.title}
            className="main-cinematic-image"
          />
          
          {/* Soft vignette over image */}
          <div className="image-vignette" />
          
          {/* Film grain */}
          <div className="film-grain-overlay" />

          {/* Navigation arrows */}
          <button 
            className="cine-nav-btn cine-nav-left"
            onClick={() => changeSlide((activeIndex - 1 + galleryMoments.length) % galleryMoments.length)}
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            className="cine-nav-btn cine-nav-right"
            onClick={() => changeSlide((activeIndex + 1) % galleryMoments.length)}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Content Overlay */}
        <div className="cinematic-content" ref={contentRef}>
          <div className="content-top">
            <span className="content-tag">{active.tag}</span>
            <span className="content-focal">{active.focal}</span>
          </div>
          
          <h3 className="content-title">{active.title}</h3>
          <p className="content-desc">{active.desc}</p>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="cinematic-bottom-bar">
        <div className="bottom-left">
          <button
            className="pause-btn"
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
            <span>{isPaused ? 'Play' : 'Pause'}</span>
          </button>
          
          <span className="slide-counter">
            {String(activeIndex + 1).padStart(2, '0')} — {String(galleryMoments.length).padStart(2, '0')}
          </span>
        </div>

        {/* Progress line */}
        <div className="progress-line">
          <div 
            className="progress-line-fill"
            style={{ width: `${((activeIndex + 1) / galleryMoments.length) * 100}%` }}
          />
        </div>

        {/* Thumbnails */}
        <div className="thumb-strip">
          {galleryMoments.map((item, idx) => (
            <button
              key={item.id}
              className={`thumb-item ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => changeSlide(idx)}
            >
              <img src={item.thumb} alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}