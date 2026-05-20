'use client';

import { useState } from 'react';
import Image from 'next/image';
import ScrollReveal from '@/app/components/ScrollReveal';

/* ── Avatar helper ──────────────────────────────────────────── */

type Teacher = { image: string | null; initials?: string; name: string; color: string };

function TeacherAvatar({
  teacher,
  size,
  className = '',
}: {
  teacher: Teacher;
  size: number;
  className?: string;
}) {
  if (teacher.image) {
    return (
      <Image
        src={teacher.image}
        alt={teacher.name}
        width={size}
        height={size}
        className={`w-full h-full object-cover object-top ${className}`}
        unoptimized
      />
    );
  }
  return (
    <div
      className={`w-full h-full flex items-center justify-center font-bold text-white ${className}`}
      style={{ background: `linear-gradient(135deg, ${teacher.color}cc, ${teacher.color}66)`, fontSize: size * 0.32 }}
    >
      {teacher.initials ?? teacher.name.slice(0, 2).toUpperCase()}
    </div>
  );
}

/* ── Data ───────────────────────────────────────────────────── */

const teachers = [
  {
    id: 'dumitrache',
    name: 'Anișoara Dumitrache',
    image: '/images/teachers/anisoara.jpg',
    role: 'Coordonator Program TICE',
    color: '#e94560',
  },
  {
    id: 'vasile',
    name: 'Silviu-Laurențiu Vasile',
    image: '/images/teachers/vasile.png',
    role: 'Lector Universitar',
    color: '#a855f7',
  },
  {
    id: 'visan',
    name: 'Andreea Vișan',
    image: '/images/teachers/andreaa-visan.jpg',
    role: 'Lector Universitar',
    color: '#60a5fa',
  },
  {
    id: 'almasan',
    name: 'Beatrice Almașan',
    image: '/images/teachers/almasan.jpg',
    role: 'Cadru Didactic',
    color: '#34d399',
  },
  {
    id: 'miulescu',
    name: 'Miruna-Luana Miulescu',
    image: null,
    initials: 'ML',
    role: 'Lector Universitar',
    color: '#f59e0b',
  },
];

const courses = [
  {
    title: 'Practică Supervizată',
    cohort: 'Master TICE 2025–2026',
    teacherId: 'almasan',
    year: 'An II',
    emoji: '🏛️',
  },
  {
    title: 'Practică de Specialitate',
    cohort: 'Master TICE 2025–2026 / An II',
    teacherId: 'vasile',
    year: 'An II',
    emoji: '🔧',
  },
  {
    title: 'Realitate Virtuală și Augmentată',
    cohort: 'Master TICE An II 2025',
    teacherId: 'dumitrache',
    year: 'An II',
    emoji: '🥽',
  },
  {
    title: 'Jocurile Digitale în Educație și Formare',
    cohort: 'TICE 2024–2026',
    teacherId: 'dumitrache',
    year: 'An I–II',
    emoji: '🎮',
  },
  {
    title: 'Disertație',
    cohort: 'Disertație Studenți Master 2026',
    teacherId: 'dumitrache',
    year: 'An II',
    emoji: '📝',
  },
  {
    title: 'Rețele de Calculatoare și Administrare',
    cohort: 'Master TICE 2025–2026 / An II',
    teacherId: 'vasile',
    year: 'An II',
    emoji: '🌐',
  },
  {
    title: 'Tehnologii Digitale în Educație',
    cohort: 'TICE II (2025–2026)',
    teacherId: 'visan',
    year: 'An II',
    emoji: '💻',
  },
  {
    title: 'PDRE — Proiectarea și Dezvoltarea Resurselor E-learning',
    cohort: 'TICE 2024–2025',
    teacherId: 'dumitrache',
    year: 'An I',
    emoji: '🎓',
  },
  {
    title: 'Didactici TICE',
    cohort: 'Master TICE An I 2024–2025',
    teacherId: 'dumitrache',
    year: 'An I',
    emoji: '📚',
  },
  {
    title: 'Sisteme LMS',
    cohort: 'TICE 2024–2025',
    teacherId: 'dumitrache',
    year: 'An I',
    emoji: '🖥️',
  },
  {
    title: 'Noile Media în Educație',
    cohort: 'IICE, MEOPE, TICE — An I 2024–2025',
    teacherId: 'miulescu',
    year: 'An I',
    emoji: '📱',
  },
];

/* ── Component ──────────────────────────────────────────────── */

export default function Courses() {
  const [activeTeacher, setActiveTeacher] = useState<string | null>(null);

  const filtered = activeTeacher
    ? courses.filter(c => c.teacherId === activeTeacher)
    : courses;

  const teacherOf = (id: string) => teachers.find(t => t.id === id)!;

  const courseCount = (id: string) => courses.filter(c => c.teacherId === id).length;

  return (
    <section id="courses" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">Secțiunea Extra</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-4">
            Profesori &{' '}
            <span className="gradient-text">Cursuri</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Echipa academică și disciplinele parcurse pe durata celor 2 ani de master
          </p>
          <div className="section-divider mt-8" />
        </ScrollReveal>

        {/* ── Teacher cards ──────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 mb-16">
          {teachers.map((teacher, i) => {
            const count   = courseCount(teacher.id);
            const isActive = activeTeacher === teacher.id;

            return (
              <ScrollReveal key={teacher.id} delay={i * 80}>
                <button
                  onClick={() => setActiveTeacher(isActive ? null : teacher.id)}
                  className={`w-full teacher-card group relative flex flex-col items-center text-center p-5 rounded-2xl glass glass-hover transition-all duration-300 cursor-pointer ${
                    isActive ? 'ring-2 scale-105' : ''
                  }`}
                  style={isActive ? { '--ring-color': teacher.color, ringColor: teacher.color, borderColor: `${teacher.color}60` } as React.CSSProperties : {}}
                >
                  {/* Active ring glow */}
                  {isActive && (
                    <div
                      className="absolute inset-0 rounded-2xl opacity-20 pointer-events-none"
                      style={{ background: `radial-gradient(circle at center, ${teacher.color}, transparent 70%)` }}
                    />
                  )}

                  {/* Photo */}
                  <div
                    className="relative mb-4 rounded-full p-0.5 transition-all duration-300"
                    style={{
                      background: isActive
                        ? `linear-gradient(135deg, ${teacher.color}, #a855f7)`
                        : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-white/10">
                      <TeacherAvatar
                        teacher={teacher}
                        size={64}
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    {/* Course count badge */}
                    <div
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg"
                      style={{ background: teacher.color }}
                    >
                      {count}
                    </div>
                  </div>

                  {/* Name */}
                  <p className="text-white font-semibold text-xs leading-tight mb-1">
                    {teacher.name}
                  </p>
                  <p className="text-white/40 text-xs leading-tight">
                    {teacher.role}
                  </p>

                  {/* Hover indicator */}
                  <div
                    className="mt-3 text-xs font-medium px-3 py-1 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
                    style={{ background: `${teacher.color}22`, color: teacher.color }}
                  >
                    {isActive ? 'Resetează' : 'Filtrează'}
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {/* ── Active teacher banner ──────────────────────────── */}
        {activeTeacher && (() => {
          const t = teacherOf(activeTeacher);
          return (
            <div
              className="mb-8 rounded-2xl px-6 py-4 flex items-center justify-between gap-4 transition-all duration-300"
              style={{ background: `${t.color}15`, border: `1px solid ${t.color}40` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: t.color }}
                />
                <p className="text-white/80 text-sm">
                  Afișând <strong className="text-white">{filtered.length} cursuri</strong> predate de{' '}
                  <strong style={{ color: t.color }}>{t.name}</strong>
                </p>
              </div>
              <button
                onClick={() => setActiveTeacher(null)}
                className="text-white/40 hover:text-white text-xs transition-colors"
              >
                ✕ Resetează
              </button>
            </div>
          );
        })()}

        {/* ── Course cards grid ──────────────────────────────── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course, i) => {
            const teacher = teacherOf(course.teacherId);
            return (
              <ScrollReveal key={course.title} delay={(i % 3) * 60}>
                <div className="glass glass-hover rounded-2xl p-5 h-full flex flex-col resource-card relative overflow-hidden group border border-white/10">

                  {/* Top accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                    style={{ background: `linear-gradient(90deg, ${teacher.color}, #a855f7)` }}
                  />

                  {/* Emoji + year badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: `${teacher.color}18` }}
                    >
                      {course.emoji}
                    </div>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: `${teacher.color}18`, color: teacher.color }}
                    >
                      {course.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-white font-semibold text-sm leading-snug mb-2 flex-1">
                    {course.title}
                  </h4>

                  {/* Cohort */}
                  <p className="text-white/40 text-xs mb-4 leading-relaxed">
                    {course.cohort}
                  </p>

                  {/* Teacher row */}
                  <div className="flex items-center gap-2.5 pt-3 border-t border-white/10">
                    <div
                      className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0"
                      style={{ outline: `1.5px solid ${teacher.color}60` }}
                    >
                      <TeacherAvatar teacher={teacher} size={28} />
                    </div>
                    <div>
                      <p className="text-white/70 text-xs font-medium leading-none">
                        {teacher.name}
                      </p>
                      <p className="text-white/30 text-xs mt-0.5">{teacher.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Stats row */}
        <ScrollReveal delay={100} className="mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: '2', label: 'Ani de Studiu', emoji: '📅' },
              { value: '11', label: 'Cursuri Parcurse', emoji: '📚' },
              { value: '5', label: 'Profesori', emoji: '👩‍🏫' },
              { value: '60', label: 'Credite ECTS', emoji: '🏅' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-5 text-center glow-border"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="text-2xl mb-1">{stat.emoji}</div>
                <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-white/50 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
