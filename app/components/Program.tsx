import ScrollReveal from '@/app/components/ScrollReveal';

const objectives = [
  {
    icon: '🎯',
    title: 'Obiective',
    desc: 'Formarea de competențe avansate în utilizarea TIC în procesul educațional și dezvoltarea capacității de a proiecta resurse digitale de înaltă calitate.',
  },
  {
    icon: '💡',
    title: 'Inovație Pedagogică',
    desc: 'Integrarea tehnologiilor emergente — e-learning, realitate virtuală, inteligență artificială — în scenarii pedagogice autentice.',
  },
  {
    icon: '🔬',
    title: 'Cercetare',
    desc: 'Investigarea și analiza critică a impactului tehnologiei asupra proceselor de predare-învățare-evaluare.',
  },
  {
    icon: '🤝',
    title: 'Colaborare',
    desc: 'Dezvoltarea abilităților de lucru în echipă și de utilizare a platformelor colaborative în contexte educaționale moderne.',
  },
];

const competencies = [
  { label: 'Proiectare instrucțională digitală', pct: 90 },
  { label: 'Platforme e-learning (Moodle, Google Classroom)', pct: 85 },
  { label: 'Creare de conținut multimedia', pct: 80 },
  { label: 'Evaluare formativă digitală', pct: 88 },
  { label: 'Managementul datelor educaționale', pct: 75 },
];

export default function Program() {
  return (
    <section id="program" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section heading */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">Secțiunea 2</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-4">
            Programul de Master{' '}
            <span className="gradient-text">TICE</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Tehnologia Informației și Comunicațiilor în Educație — o perspectivă din interior
          </p>
          <div className="section-divider mt-8" />
        </ScrollReveal>

        {/* Intro paragraph */}
        <ScrollReveal delay={100} className="mb-16">
          <div className="glass rounded-2xl p-8 glow-border max-w-3xl mx-auto text-center">
            <p className="text-white/80 text-lg leading-relaxed">
              Programul de Master <strong className="text-white">TICE</strong> reprezintă o oportunitate excepțională de
              evoluție profesională în domeniul educației digitale. Acesta îmbină teoria pedagogică modernă
              cu practica aplicată a tehnologiei, pregătind specialiști capabili să transforme mediul
              educațional prin inovație și creativitate.
            </p>
          </div>
        </ScrollReveal>

        {/* Objective cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {objectives.map((obj, i) => (
            <ScrollReveal key={obj.title} delay={i * 100}>
              <div className="glass glass-hover rounded-2xl p-6 h-full resource-card relative overflow-hidden">
                <div className="text-3xl mb-3">{obj.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{obj.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{obj.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Competencies */}
        <ScrollReveal>
          <h3 className="text-2xl font-bold text-center mb-8">
            Competențe <span className="gradient-text">Vizate</span>
          </h3>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto space-y-5">
          {competencies.map((comp, i) => (
            <ScrollReveal key={comp.label} delay={i * 80}>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/80">{comp.label}</span>
                  <span className="text-[#e94560] font-semibold">{comp.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="skill-bar-fill"
                    style={{ width: `${comp.pct}%` }}
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Impact quote */}
        <ScrollReveal delay={200} className="mt-16">
          <blockquote className="glass rounded-2xl p-8 border-l-4 border-[#e94560] max-w-3xl mx-auto">
            <p className="text-white/80 text-lg italic leading-relaxed">
              &ldquo;Programul TICE mi-a oferit nu doar cunoștințe tehnice, ci și o viziune nouă
              asupra rolului educatorului în era digitală — aceea de arhitect al experiențelor
              de învățare.&rdquo;
            </p>
            <footer className="mt-4 text-[#e94560] text-sm font-semibold">— Student TICE</footer>
          </blockquote>
        </ScrollReveal>

      </div>
    </section>
  );
}
