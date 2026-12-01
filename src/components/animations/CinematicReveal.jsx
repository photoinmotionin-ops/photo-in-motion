import React, { useState, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Aperture, X, Camera } from 'lucide-react';
import './CinematicReveal.css';

gsap.registerPlugin(ScrollTrigger);

const defaultGalleryMoments = [
  {
    id: 1,
    tag: "ROYAL WEDDING",
    title: "Forever Begins at Sacred Dusk",
    focal: "85mm • f/1.4 • ISO 100",
    desc: "Vows whispered beneath temple archways as the golden hour blesses every vow.",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90",
    thumb: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    tag: "CINEMATIC HALDI",
    title: "Golden Petals & Joyous Tears",
    focal: "50mm • f/1.2 • ISO 200",
    desc: "Unbridled laughter and flying marigold showers captured in slow-motion warmth.",
    url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=90",
    thumb: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    tag: "PRE-WEDDING DAWN",
    title: "Whispers Across The Mist",
    focal: "35mm • f/1.8 • ISO 160",
    desc: "Quiet intimacy framed by serene waters, morning reflections, and timeless poetry.",
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=90",
    thumb: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    tag: "GRAND CELEBRATION",
    title: "The Euphoria of Royal Baraat",
    focal: "24mm • f/2.0 • ISO 400",
    desc: "High energy, celebratory drums, and kaleidoscopic colors frozen at peak motion.",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=90",
    thumb: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    tag: "STARLIT RECEPTION",
    title: "First Dance Under Chandeliers",
    focal: "105mm • f/2.8 • ISO 800",
    desc: "Chandelier glints, velvet suits, and the quiet universe of two lovers dancing alone.",
    url: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1400&q=90",
    thumb: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    tag: "SOUL PORTRAIT",
    title: "Elegance in The Mirror",
    focal: "85mm • f/1.4 • ISO 100",
    desc: "The bridal veil catching soft natural window light in profound stillness.",
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=90",
    thumb: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=500&q=80"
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

  const [activeId, setActiveId] = useState(null);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const activeMoment = galleryMoments.find(m => m.id === activeId);

  // Entrance animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current,
        { 
          y: 80, 
          opacity: 0,
          rotateX: 12,
          scale: 0.92
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 1.1,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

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
          <span>CINEMATIC ARCHIVE</span>
        </div>
        <h2 className="reveal-main-heading">
          Frames in <span>Motion</span>
        </h2>
        <p className="reveal-sub-heading">
          Click any frame to expand it into a full cinematic view.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="cinematic-cards-grid">
        {galleryMoments.map((moment, index) => (
          <motion.div
            key={moment.id}
            ref={el => cardsRef.current[index] = el}
            className={`cinematic-card ${activeId === moment.id ? 'is-active' : ''} ${activeId && activeId !== moment.id ? 'is-dimmed' : ''}`}
            onClick={() => setActiveId(moment.id)}
            whileHover={activeId ? {} : { y: -12, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
          >
            <div className="card-inner">
              <img src={moment.thumb} alt={moment.title} />
              <div className="card-overlay">
                <span className="card-tag">{moment.tag}</span>
                <h4>{moment.title}</h4>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded View (Pop-up + Flip + Zoom) */}
      <AnimatePresence>
        {activeMoment && (
          <>
            {/* Backdrop */}
            <motion.div
              className="cinematic-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setActiveId(null)}
            />

            {/* Expanded Card */}
            <motion.div
              className="cinematic-expanded"
              initial={{ 
                opacity: 0, 
                scale: 0.7, 
                rotateY: 70,
                y: 60
              }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                rotateY: 0,
                y: 0
              }}
              exit={{ 
                opacity: 0, 
                scale: 0.75, 
                rotateY: -50,
                y: 40
              }}
              transition={{ 
                type: "spring", 
                stiffness: 180, 
                damping: 22,
                mass: 0.9
              }}
            >
              <button 
                className="expanded-close"
                onClick={() => setActiveId(null)}
              >
                <X size={20} />
              </button>

              <div className="expanded-image-wrap">
                <motion.img
                  src={activeMoment.url}
                  alt={activeMoment.title}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
                />
                <div className="expanded-vignette" />
              </div>

              <motion.div 
                className="expanded-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
              >
                <div className="expanded-meta">
                  <span className="expanded-tag">{activeMoment.tag}</span>
                  <span className="expanded-focal">
                    <Camera size={13} />
                    {activeMoment.focal}
                  </span>
                </div>
                <h3>{activeMoment.title}</h3>
                <p>{activeMoment.desc}</p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}