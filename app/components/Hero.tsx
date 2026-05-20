'use client';

import { useEffect, useState } from 'react';

const roles = [
  'Student la Masterul TICE',
  'Pasionat de Tehnologie Educațională',
  'Designer de Resurse Digitale',
  'Inovator în Educație',
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex]     = useState(0);
  const [charIndex, setCharIndex]     = useState(0);
  const [deleting, setDeleting]       = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed   = deleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCharIndex(c => c + 1);
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setCharIndex(0);
          setRoleIndex(i => (i + 1) % roles.length);
        } else {
          setCharIndex(c => c - 1);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, roleIndex]);

  const scrollDown = () => {
    document.getElementById('program')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center bg-animated overflow-hidden"
    >
      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 bg-[#e94560] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10 bg-[#a855f7] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-5 bg-blue-500 pointer-events-none" />

      {/* Stars */}
      <Stars />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* CC Badge */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-xs text-white/60 float">
          <span className="text-[#e94560]">⚖️</span>
          Licențiat sub CC BY-NC-SA 4.0
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 leading-tight">
          <span className="gradient-text">Agamyrat</span>
        </h1>

        {/* Typewriter role */}
        <p className="text-xl sm:text-2xl text-white/80 mb-4 h-9 font-light">
          <span>{displayText}</span>
          <span className="cursor-blink" />
        </p>

        {/* Contact links */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 mt-6">
          <a
            href="mailto:agajan301@gmail.com"
            className="glass glass-hover rounded-full px-5 py-2.5 text-sm text-white/80 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            agajan301@gmail.com
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover rounded-full px-5 py-2.5 text-sm text-white/80 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
            LinkedIn
          </a>
        </div>

        {/* CTA Button */}
        <button
          onClick={scrollDown}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e94560] to-[#a855f7] text-white font-semibold px-8 py-3.5 rounded-full pulse-glow hover:scale-105 transition-transform duration-200"
        >
          Explorează Portofoliul
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator text-white/40 hover:text-white/70 transition-colors"
        aria-label="Scroll down"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </section>
  );
}

function Stars() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    duration: `${3 + Math.random() * 4}s`,
    delay: `${Math.random() * 5}s`,
    size: Math.random() > 0.8 ? 3 : 2,
  }));

  return (
    <div className="stars">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            '--duration': s.duration,
            '--delay': s.delay,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
