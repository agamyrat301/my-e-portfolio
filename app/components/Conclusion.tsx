import ScrollReveal from '@/app/components/ScrollReveal';

const recommendations = [
  {
    icon: '🔗',
    title: 'Fiți curioși și conectați',
    desc: 'Urmăriți tendințele în educația digitală: MOOCs, microlearning, AI în educație. Lumea TIC se schimbă rapid.',
  },
  {
    icon: '🛠️',
    title: 'Practicați constant',
    desc: 'Creați resurse chiar și atunci când nu sunteți obligați. Portofoliul practic valorează mai mult decât orice certificat.',
  },
  {
    icon: '🤝',
    title: 'Colaborați și împărtășiți',
    desc: 'Comunitățile de practică online (profesori, designeri instrucționali) sunt surse neprețuite de inspirație și feedback.',
  },
  {
    icon: '📖',
    title: 'Integrați teoria cu practica',
    desc: 'Nu tratați cursurile teoretic — aplicați imediat fiecare concept în sala de clasă și reflectați asupra rezultatelor.',
  },
];

export default function Conclusion() {
  return (
    <section id="conclusion" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">Secțiunea 5</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-4">
            <span className="gradient-text">Încheiere</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Gânduri finale, sfaturi și o privire spre viitor
          </p>
          <div className="section-divider mt-8" />
        </ScrollReveal>

        {/* Closing paragraph */}
        <ScrollReveal className="mb-16">
          <div className="glass rounded-2xl p-10 max-w-3xl mx-auto text-center glow-border">
            <div className="text-5xl mb-6">🎓</div>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              Parcursul meu în cadrul programului de Master TICE a reprezentat mult mai mult decât
              o acumulare de cunoștințe tehnice. A fost o transformare a modului în care privesc
              educația — nu ca pe o transmitere de informații, ci ca pe o <strong className="text-white">
              experiență proiectată cu intenție</strong>, susținută de tehnologie și centrată pe elev.
            </p>
            <p className="text-white/70 text-base leading-relaxed">
              Fiecare resursă creată, fiecare proiect realizat m-a adus mai aproape de înțelegerea
              că tehnologia nu înlocuiește educatorul — îl <em className="text-[#e94560]">amplifică</em>.
              Plec din acest program cu o trusă robustă de instrumente, o rețea valoroasă de colegi
              și, cel mai important, cu dorința de a continua să învăț și să inovez.
            </p>
          </div>
        </ScrollReveal>

        {/* Recommendations */}
        <ScrollReveal>
          <h3 className="text-2xl font-bold text-center mb-8">
            Sfaturi pentru <span className="gradient-text">Viitorii Studenți</span>
          </h3>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {recommendations.map((rec, i) => (
            <ScrollReveal key={rec.title} delay={i * 80}>
              <div className="glass glass-hover rounded-2xl p-6 resource-card relative overflow-hidden h-full">
                <div className="text-3xl mb-3">{rec.icon}</div>
                <h4 className="text-lg font-semibold text-white mb-2">{rec.title}</h4>
                <p className="text-white/65 text-sm leading-relaxed">{rec.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Final quote */}
        <ScrollReveal delay={200}>
          <div
            className="relative rounded-2xl p-10 text-center overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(233,69,96,0.15), rgba(168,85,247,0.15))',
              border: '1px solid rgba(233,69,96,0.3)',
            }}
          >
            <div className="absolute inset-0 bg-animated opacity-10" />
            <div className="relative z-10">
              <p className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
                &ldquo;Educația nu este pregătirea pentru viață —
                educația este viața <span className="gradient-text-warm">în sine</span>.&rdquo;
              </p>
              <p className="text-white/50 text-sm">— John Dewey</p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
