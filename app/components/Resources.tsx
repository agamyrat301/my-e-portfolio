import ScrollReveal from '@/app/components/ScrollReveal';

const resources = [
  {
    num: '01',
    emoji: '🧬',
    tag: 'Biologie · Clasa a VII-a',
    title: 'Lecție Digitală Interactivă — Ecosisteme',
    discipline: 'Biologie',
    class: 'Clasa a VII-a',
    competencies: [
      'Identificarea componentelor unui ecosistem',
      'Înțelegerea relațiilor trofice',
      'Utilizarea instrumentelor digitale de documentare',
    ],
    desc: `Resursa a fost dezvoltată în cadrul disciplinei "Design Instrucțional Digital" și reprezintă o lecție interactivă construită cu H5P, integrată pe o platformă Moodle. Conținutul vizează unitatea de competență "Ecosisteme și biodiversitate" și include elemente multimedia: animații, videoclipuri integrate, imagini adnotate și un quiz formativ de 10 itemi.

Resursa stimulează gândirea critică prin activități de tip "drag-and-drop" în care elevii construiesc lanțuri trofice și completează hărți conceptuale. Lecția este accesibilă pe dispozitive mobile și respectă principiile designului universal al învățării (UDL).

Evaluarea formativă integrată oferă feedback imediat și permite profesorului să monitorizeze progresul individual al elevilor prin rapoartele generate automat de Moodle. Resursa a fost testată pilot cu un grup de 25 de elevi, înregistrând un scor mediu de satisfacție de 4.6/5.`,
    color: '#e94560',
  },
  {
    num: '02',
    emoji: '🎮',
    tag: 'Matematică · Clasa a IX-a',
    title: 'Platformă de Evaluare Gamificată — Funcții',
    discipline: 'Matematică',
    class: 'Clasa a IX-a',
    competencies: [
      'Recunoașterea și clasificarea funcțiilor',
      'Aplicarea noțiunilor de algebră în contexte reale',
      'Autoevaluarea competențelor matematice',
    ],
    desc: `Această resursă a fost elaborată în cadrul disciplinei "Tehnologii de Evaluare Digitală" și propune un set de 5 jocuri educaționale interactive create cu Wordwall, Quizlet și Kahoot, destinate consolidării capitolului "Funcții — noțiuni introductive".

Designul gamificat stimulează motivația intrinsecă a elevilor prin tabele de scor, insigne digitale și provocări cronometrate. Fiecare activitate este calibrată la un nivel diferit de dificultate (Bloom's taxonomy), asigurând diferențierea curriculară.

Profesorii pot accesa rapoarte detaliate despre performanța fiecărui elev și pot ajusta activitățile în timp real. Resursa a fost utilizată ca instrument de recapitulare pre-test, reducând anxietatea matematică și crescând rata de promovare cu 18% față de metoda tradițională.`,
    color: '#a855f7',
  },
  {
    num: '03',
    emoji: '🗺️',
    tag: 'Geografie · Clasa a VIII-a',
    title: 'Proiect Colaborativ Online — Europa Fizică',
    discipline: 'Geografie',
    class: 'Clasa a VIII-a',
    competencies: [
      'Colaborare și lucru în echipă în mediu digital',
      'Cercetare și sinteză a informațiilor geografice',
      'Prezentarea rezultatelor în format digital',
    ],
    desc: `Proiectul a fost dezvoltat în cadrul cursului "Colaborare și co-creare în mediu digital" și presupune crearea unui wiki colaborativ cu Google Sites, în care grupuri de câte 4 elevi documentează relief, climă, hidrografie și vegetația diferitelor regiuni ale Europei.

Fiecare echipă are roluri clar definite (cercetător, editor, designer, prezentator) și contribuie la un produs digital comun, reflectând pedagogia proiectelor (Project-Based Learning). Resursa include o grilă de evaluare rubric transparentă, accesibilă elevilor de la începutul proiectului.

Rezultatul final este un site web structurat, cu hărți interactive Scribble Maps, galerii foto și infografice realizate în Canva. Proiectul a fost prezentat în cadrul unei "expoziții digitale" virtuale, deschisă părinților și altor clase.`,
    color: '#60a5fa',
  },
  {
    num: '04',
    emoji: '💻',
    tag: 'Informatică · Clasa a X-a',
    title: 'Tutorial Video Educațional — Programare Python',
    discipline: 'Informatică',
    class: 'Clasa a X-a',
    competencies: [
      'Scriere și depanarea codului Python',
      'Gândire algoritmică și rezolvare de probleme',
      'Utilizarea mediilor integrate de dezvoltare (IDE)',
    ],
    desc: `Resursa constă într-o serie de 8 tutoriale video screencasted (OBS Studio + DaVinci Resolve) de câte 10-15 minute, acoperind conceptele de bază ale programării Python: variabile, structuri condiționale, bucle și funcții.

Tutorialele includ comentarii în timp real, exerciții pas-cu-pas și "provocări" la sfârșitul fiecărui episod, încurajând practica independentă. Seria este structurată pe un canal YouTube dedicat clasei, accesibil oricând pentru revizuire asincronă.

Fiecare tutorial este însoțit de un document Google cu codul-sursă comentat, disponibil în Google Classroom. Resursa urmează principiul "I do — We do — You do" (instruction, guided practice, independent practice) și a fost evaluată ca extrem de utilă de 94% din elevii care au completat chestionarul de feedback post-vizionare.`,
    color: '#34d399',
  },
];

export default function Resources() {
  return (
    <section id="resources" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-[#e94560] text-sm font-semibold uppercase tracking-widest">Secțiunea 4</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-4">
            Resurse <span className="gradient-text">Dezvoltate</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Patru resurse educaționale digitale create pe parcursul programului de master
          </p>
          <div className="section-divider mt-8" />
        </ScrollReveal>

        {/* Resource cards */}
        <div className="space-y-8">
          {resources.map((res, i) => (
            <ScrollReveal key={res.num} delay={i % 2 === 0 ? 0 : 100} direction={i % 2 === 0 ? 'left' : 'right'}>
              <div className="glass glass-hover rounded-2xl overflow-hidden resource-card relative border border-white/10">

                {/* Top accent */}
                <div
                  className="h-1 w-full"
                  style={{ background: `linear-gradient(90deg, ${res.color}, #a855f7)` }}
                />

                <div className="p-8">
                  <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left: thumbnail placeholder */}
                    <div
                      className="flex-shrink-0 w-full lg:w-48 h-36 lg:h-auto rounded-xl flex flex-col items-center justify-center text-5xl font-bold"
                      style={{
                        background: `linear-gradient(135deg, ${res.color}22, ${res.color}44)`,
                        border: `1px solid ${res.color}33`,
                      }}
                    >
                      <span className="text-5xl">{res.emoji}</span>
                      <span className="text-sm font-bold mt-2" style={{ color: res.color }}>
                        Resursa {res.num}
                      </span>
                    </div>

                    {/* Right: content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <span
                            className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                            style={{ background: `${res.color}22`, color: res.color }}
                          >
                            {res.tag}
                          </span>
                          <h3 className="text-xl font-bold text-white mt-3">{res.title}</h3>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-white/65 text-sm leading-relaxed mb-6 whitespace-pre-line">
                        {res.desc}
                      </p>

                      {/* Implementation */}
                      <div className="glass rounded-xl p-5 border border-white/10">
                        <p className="text-xs uppercase tracking-widest text-white/40 mb-4">
                          Sugestii de Implementare
                        </p>
                        <div className="grid sm:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-white/40 text-xs mb-1">Clasă</p>
                            <p className="text-white font-medium">{res.class}</p>
                          </div>
                          <div>
                            <p className="text-white/40 text-xs mb-1">Disciplină</p>
                            <p className="text-white font-medium">{res.discipline}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-white/40 text-xs mb-2">Competențe vizate</p>
                          <ul className="space-y-1">
                            {res.competencies.map((c, ci) => (
                              <li key={ci} className="flex items-start gap-2 text-sm text-white/70">
                                <span style={{ color: res.color }} className="mt-0.5 flex-shrink-0">✓</span>
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
