import ScrollReveal from '@/app/components/ScrollReveal';

const before = [
  { icon: '🌱', text: 'Dorința de a înțelege cum transformă tehnologia educația tradițională' },
  { icon: '📚', text: 'Cunoștințe teoretice limitate despre e-learning și instrucție digitală' },
  { icon: '🎯', text: 'Scopul de a deveni un cadru didactic modern, conectat la realitățile digitale' },
  { icon: '💭', text: 'Incertitudine privind instrumentele concrete de integrare a TIC în clasă' },
];

const after = [
  { icon: '🚀', text: 'Abilitatea de a proiecta și dezvolta resurse educaționale digitale complete' },
  { icon: '🧠', text: 'Perspectivă critică și informată asupra pedagogiei bazate pe tehnologie' },
  { icon: '🛠️', text: 'Competențe practice cu Moodle, H5P, Canva, kahoot și alte platforme' },
  { icon: '📊', text: 'Capacitatea de a evalua digital și de a analiza datele educaționale' },
];

const timeline = [
  { year: 'Sem. I',   title: 'Fundamente TIC',       desc: 'Introducere în arhitecturi e-learning, standarde SCORM, LMS.' },
  { year: 'Sem. II',  title: 'Design Instrucțional',  desc: 'Proiectarea de conținut digital, multimedia și evaluare formativă.' },
  { year: 'Sem. III', title: 'Cercetare Educațională', desc: 'Metode de cercetare, analiză de date, redactarea lucrării.' },
  { year: 'Sem. IV',  title: 'Practică & Disertație',  desc: 'Implementare în context real, raport de practică, disertație.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">Secțiunea 3</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-4">
            Despre <span className="gradient-text">Mine</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            De la așteptări la competențe — un parcurs al transformării profesionale
          </p>
          <div className="section-divider mt-8" />
        </ScrollReveal>

        {/* Before / After cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">

          {/* Before */}
          <ScrollReveal direction="left">
            <div className="glass rounded-2xl p-8 h-full border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl">🌅</div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wider">La început</p>
                  <h3 className="text-xl font-bold text-white">Așteptări Inițiale</h3>
                </div>
              </div>
              <ul className="space-y-4">
                {before.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <p className="text-white/70 text-sm leading-relaxed">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* After */}
          <ScrollReveal direction="right">
            <div className="glass rounded-2xl p-8 h-full glow-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e94560] to-[#a855f7] flex items-center justify-center text-xl">🌟</div>
                <div>
                  <p className="text-xs text-[#e94560] uppercase tracking-wider">La final</p>
                  <h3 className="text-xl font-bold text-white">Competențe Dobândite</h3>
                </div>
              </div>
              <ul className="space-y-4">
                {after.map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <p className="text-white/80 text-sm leading-relaxed">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <ScrollReveal className="mb-4">
          <h3 className="text-2xl font-bold text-center">
            Parcursul <span className="gradient-text">Programului</span>
          </h3>
        </ScrollReveal>

        <div className="relative mt-12">
          {/* vertical line */}
          <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-px bg-gradient-to-b from-[#e94560] via-[#a855f7] to-transparent hidden md:block" />

          <div className="space-y-8">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <ScrollReveal key={item.year} delay={i * 100} direction={isLeft ? 'left' : 'right'}>
                  <div className={`flex items-center gap-4 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Card */}
                    <div className={`flex-1 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="glass glass-hover rounded-2xl p-6 resource-card relative overflow-hidden">
                        <span className="text-xs font-bold text-[#e94560] uppercase tracking-wider">{item.year}</span>
                        <h4 className="text-lg font-semibold text-white mt-1 mb-2">{item.title}</h4>
                        <p className="text-white/65 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="hidden md:flex flex-col items-center relative z-10">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#e94560] to-[#a855f7] ring-4 ring-[#0d0d1a]" />
                    </div>

                    {/* Spacer */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
