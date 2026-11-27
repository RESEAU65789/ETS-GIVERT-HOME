import { ArrowRight } from 'lucide-react';
import { ETS_GIVERS_INFO, type StructureId } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onSelectStructureContact: (structureId: StructureId) => void;
}

const TRIPTYCH_PANELS = [
  {
    id: 'givers-auto-service' as const,
    name: 'GIVERS AUTO SERVICE',
    activityHint: 'Voitures & Services auto',
    imageSrc: '/src/assets/images/givers_auto_luxury_1795783342694.jpg',
    imageAlt: 'GIVERS AUTO SERVICE — Voitures et services automobiles',
    // Sur PC : recentrage sur le devant et la calandre de la voiture bien au milieu de la zone
    desktopImgClass: 'w-[518.656px] h-[550px] object-cover object-[68%_60%] scale-[1.08]',
    // Sur mobile : cadre 4:3 centré sur le devant du véhicule
    mobileFrameClass: 'aspect-[4/3] bg-[#08172E]',
    mobileImgClass: 'w-full h-full object-cover object-[58%_58%]',
  },
  {
    id: 'green-land' as const,
    name: 'GREEN LAND',
    activityHint: 'Plantations & Agriculture',
    imageSrc: '/src/assets/images/green_land_agriculture_1795783341504.jpg',
    imageAlt: 'GREEN LAND — Plantations et production agricole',
    desktopImgClass: 'w-full h-full object-cover object-[50%_70%]',
    mobileFrameClass: 'aspect-[4/3] bg-[#08172E]',
    mobileImgClass: 'w-full h-full object-cover object-[50%_68%]',
  },
  {
    id: 'givers-chicken' as const,
    name: 'GIVERS CHICKEN',
    activityHint: 'Poulets & Élevage avicole',
    imageSrc: '/src/assets/images/givers_chicken_cameroon_1795785542791.jpg',
    imageAlt: 'GIVERS CHICKEN — Poulets et élevage avicole',
    desktopImgClass: 'w-full h-full object-cover object-[50%_72%]',
    mobileFrameClass: 'aspect-[4/3] bg-[#08172E]',
    mobileImgClass: 'w-full h-full object-cover object-[50%_72%]',
  },
];

export function Hero({ onSelectStructureContact }: HeroProps) {
  return (
    <section
      id="accueil"
      className="relative bg-[#0B1F3B] text-white overflow-hidden border-b border-[#14325E]"
    >
      {/* VERSION ORDINATEUR & TABLETTE (md+) : Grand bandeau panoramique original en triptyque pleine hauteur */}
      <div className="hidden md:flex relative md:min-h-[510px] lg:min-h-[535px] flex-col justify-between">
        {/* Arrière-plan triptyque : 3 univers côte à côte dans toute la hauteur du bandeau */}
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-3 divide-x divide-white/25"
        >
          {TRIPTYCH_PANELS.map((panel) => (
            <div key={panel.id} className="relative w-full h-full overflow-hidden bg-[#08172E]">
              <SafeImage
                src={panel.imageSrc}
                alt={panel.imageAlt}
                className={panel.desktopImgClass}
              />
            </div>
          ))}
        </div>

        {/* Traitement bleu foncé progressif ETS GIVERS : forte lisibilité en haut, sujets dégagés au centre/bas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#07152B]/92 via-[#0B1F3B]/50 via-42% to-[#0B1F3B]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07152B]/85 to-transparent"
        />

        {/* Texte de bienvenue et courte présentation centrés au-dessus du triptyque */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 pt-9 pb-7 lg:pt-11 lg:pb-8 text-center">
          <p className="text-xs lg:text-sm font-semibold text-slate-200 tracking-wide mb-2">
            Bienvenue chez ETS GIVERS
          </p>

          <h1 className="font-display text-3xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-[1.12] headline-balance max-w-3xl mx-auto">
            {ETS_GIVERS_INFO.headline}
          </h1>

          <p className="mt-3 text-sm lg:text-base text-slate-100 leading-relaxed max-w-2xl mx-auto">
            {ETS_GIVERS_INFO.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#structures"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#0B1F3B] bg-white hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3B] focus-visible:ring-white"
            >
              <span>Découvrir nos structures</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onSelectStructureContact('ets-givers')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3B]/80 hover:bg-[#0B1F3B] border border-white/35 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3B] focus-visible:ring-white"
            >
              Nous contacter
            </button>
          </div>
        </div>

        {/* Repères discrets des 3 structures alignés en bas du même cadre */}
        <div className="relative z-10 mt-auto border-t border-white/25 bg-[#07152B]/80 backdrop-blur-xs">
          <div className="grid grid-cols-3 divide-x divide-white/25">
            {TRIPTYCH_PANELS.map((panel) => (
              <a
                key={panel.id}
                href={`#${panel.id}`}
                className="group px-5 lg:px-6 py-3 flex items-center justify-between gap-3 hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
              >
                <div className="min-w-0">
                  <p className="font-display text-xs lg:text-sm font-bold tracking-wide text-white truncate">
                    {panel.name}
                  </p>
                  <p className="text-xs text-slate-200 truncate">{panel.activityHint}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-200 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* VERSION TÉLÉPHONE ANDROID (< md) : Affichage indépendant sur fond bleu marine avec réglages propres à chaque image */}
      <div className="md:hidden bg-[#0B1F3B]">
        <div className="relative overflow-hidden px-4 pt-6 pb-5 bg-[#0B1F3B] text-center">
          <img
            src={ETS_GIVERS_INFO.heroImageSrc}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07152B]/85 via-[#0B1F3B]/75 to-[#0B1F3B]"
          />

          <p className="relative z-10 text-[11px] font-semibold text-slate-200 tracking-wide mb-1.5">
            Bienvenue chez ETS GIVERS
          </p>

          <h1 className="relative z-10 font-display text-[1.45rem] leading-[1.15] font-extrabold text-white tracking-tight headline-balance">
            {ETS_GIVERS_INFO.headline}
          </h1>

          <p className="relative z-10 mt-2 text-[13px] text-slate-200 leading-snug">
            {ETS_GIVERS_INFO.subheadline}
          </p>

          <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="#structures"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#0B1F3B] bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Découvrir nos structures</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onSelectStructureContact('ets-givers')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Nous contacter
            </button>
          </div>
        </div>

        {/* Trois zones côte à côte intégrées au bandeau bleu marine avec dimensions et cadrages indépendants pour mobile */}
        <div className="border-t border-white/20 grid grid-cols-3 divide-x divide-white/20 bg-[#07152B]">
          {TRIPTYCH_PANELS.map((panel) => (
            <a
              key={panel.id}
              href={`#${panel.id}`}
              className="group flex flex-col bg-[#07152B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
            >
              <div className={`relative w-full overflow-hidden ${panel.mobileFrameClass}`}>
                <SafeImage
                  src={panel.imageSrc}
                  alt={panel.imageAlt}
                  className={panel.mobileImgClass}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#0B1F3B]/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#07152B]/70 to-transparent"
                />
              </div>

              <div className="px-1.5 py-2 text-center border-t border-white/15 flex-1 flex items-center justify-center">
                <p className="font-display text-[10px] leading-tight font-bold text-white tracking-tight">
                  {panel.name}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
