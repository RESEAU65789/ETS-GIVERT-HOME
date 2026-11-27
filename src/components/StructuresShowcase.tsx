import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import {
  AUTO_FLEET_CATEGORIES,
  SHARED_PHONES,
  STRUCTURES,
  type StructureId,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface StructuresShowcaseProps {
  onContactStructure: (structureId: StructureId, prefillSubject?: string) => void;
}

export function StructuresShowcase({ onContactStructure }: StructuresShowcaseProps) {
  const chicken = STRUCTURES.find((s) => s.id === 'givers-chicken')!;
  const greenLand = STRUCTURES.find((s) => s.id === 'green-land')!;
  const autoService = STRUCTURES.find((s) => s.id === 'givers-auto-service')!;

  return (
    <section id="structures" className="bg-white">
      {/* Section Header in ETS GIVERS White & Navy */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 lg:pt-24 lg:pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-sm font-semibold text-[#0B1F3B] tracking-wide mb-2">
              Nos structures
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight headline-balance">
              Trois entités autonomes, trois identités distinctes
            </h2>
          </div>

          {/* Interactive jump bar */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-lg self-start lg:self-auto">
            <a
              href="#givers-chicken"
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0B1F3B] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Givers Chicken
            </a>
            <a
              href="#green-land"
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0B1F3B] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Green Land
            </a>
            <a
              href="#givers-auto-service"
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0B1F3B] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Givers Auto Service
            </a>
          </div>
        </div>
      </div>

      {/* 1. GIVERS CHICKEN — Dedicated Yellow & Red Space */}
      <article
        id="givers-chicken"
        className="bg-[#FFFDF4] border-y border-amber-200/80 py-14 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left content column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-amber-200/80">
                  <div className="bg-white border border-amber-200 rounded-xl px-5 py-3 inline-flex items-center justify-center">
                    <SafeImage
                      src={chicken.logoSrc}
                      alt={chicken.logoAlt}
                      className="h-14 sm:h-16 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#B91C1C]">
                    {chicken.domainLabel}
                  </p>
                </div>

                <h3 className="mt-7 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight headline-balance">
                  {chicken.tagline}
                </h3>
                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  {chicken.description}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {chicken.highlights.map((item, idx) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-white border border-amber-200/90"
                    >
                      <p className="text-xs font-bold text-[#C81E1E] tabular-nums">
                        0{idx + 1}.
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${chicken.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#B91C1C] hover:underline"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{chicken.email}</span>
                  </a>
                  <p className="text-xs text-slate-500">{chicken.editableNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onContactStructure('givers-chicken')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-slate-950 bg-[#F5B400] hover:bg-[#E5A700] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C81E1E]"
                >
                  <span>Nous contacter</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right visual column */}
            <div className="lg:col-span-5">
              <div className="h-72 sm:h-96 lg:h-full min-h-[360px] rounded-xl overflow-hidden border border-amber-200 bg-amber-50">
                <SafeImage
                  src={chicken.heroImageSrc}
                  alt={chicken.heroImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 2. GREEN LAND — Dedicated Natural Green Space */}
      <article
        id="green-land"
        className="bg-[#F6FAF5] border-b border-[#2E6F24]/15 py-14 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left visual column (alternating rhythm) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="h-72 sm:h-96 lg:h-full min-h-[360px] rounded-xl overflow-hidden border border-[#2E6F24]/20 bg-[#EAF4E7]">
                <SafeImage
                  src={greenLand.heroImageSrc}
                  alt={greenLand.heroImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right content column */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-[#2E6F24]/15">
                  <div className="bg-white border border-[#2E6F24]/20 rounded-xl px-4 py-2.5 inline-flex items-center justify-center">
                    <SafeImage
                      src={greenLand.logoSrc}
                      alt={greenLand.logoAlt}
                      className="h-16 sm:h-20 w-auto object-contain"
                    />
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs sm:text-sm font-semibold text-[#1F511B]">
                      {greenLand.domainLabel}
                    </p>
                    {greenLand.nameNote && (
                      <p className="mt-1 text-xs text-slate-600">
                        {greenLand.nameNote}
                      </p>
                    )}
                  </div>
                </div>

                <h3 className="mt-7 font-display text-2xl sm:text-3xl font-bold text-[#143512] tracking-tight headline-balance">
                  {greenLand.tagline}
                </h3>
                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  {greenLand.description}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {greenLand.highlights.map((item, idx) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-white border border-[#2E6F24]/15"
                    >
                      <p className="text-xs font-bold text-[#2E6F24] tabular-nums">
                        0{idx + 1}.
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#143512]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#2E6F24]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${greenLand.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F511B] hover:underline"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{greenLand.email}</span>
                    {greenLand.emailNote && (
                      <span className="text-xs font-normal text-slate-500">
                        ({greenLand.emailNote})
                      </span>
                    )}
                  </a>
                  <p className="text-xs text-slate-500">{greenLand.editableNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onContactStructure('green-land')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2E6F24] hover:bg-[#23571B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2E6F24]"
                >
                  <span>Nous contacter</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 3. GIVERS AUTO SERVICE — Dedicated Orange & Black Space */}
      <article
        id="givers-auto-service"
        className="bg-[#101214] text-white py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top header & intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-zinc-800">
                  <div className="bg-white rounded-xl px-5 py-3 inline-flex items-center justify-center">
                    <SafeImage
                      src={autoService.logoSrc}
                      alt={autoService.logoAlt}
                      className="h-14 sm:h-16 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#F5820D]">
                    {autoService.domainLabel}
                  </p>
                </div>

                <h3 className="mt-7 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight headline-balance">
                  {autoService.tagline}
                </h3>
                <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                  {autoService.description}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {autoService.highlights.map((item, idx) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-[#181B1F] border border-zinc-800"
                    >
                      <p className="text-xs font-bold text-[#F5820D] tabular-nums">
                        0{idx + 1}.
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${autoService.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5820D] hover:underline"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{autoService.email}</span>
                  </a>
                  <p className="text-xs text-zinc-400">{autoService.editableNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onContactStructure('givers-auto-service')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#101214] bg-[#F5820D] hover:bg-[#E07205] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101214] focus-visible:ring-[#F5820D]"
                >
                  <span>Nous contacter</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right visual showcase (luxury vehicle + executive fleet) */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex-1 min-h-[260px] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
                <SafeImage
                  src={autoService.heroImageSrc}
                  alt={autoService.heroImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              {autoService.secondaryImageSrc && (
                <div className="h-56 sm:h-64 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
                  <SafeImage
                    src={autoService.secondaryImageSrc}
                    alt={autoService.secondaryImageAlt || 'Flotte GIVERS AUTO SERVICE'}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Dedicated Vehicle Presentation & Reservation strip inside Givers Auto Service */}
          <div className="mt-12 pt-10 border-t border-zinc-800">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h4 className="font-display text-xl font-bold text-white">
                  Présentation des véhicules & Services automobiles
                </h4>
                <p className="mt-1 text-sm text-zinc-400">
                  Consultez nos gammes disponibles et envoyez une demande de renseignements ou de réservation.
                </p>
              </div>
              <a
                href={`tel:${SHARED_PHONES[0].tel}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5820D] hover:underline whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span>Ligne directe : {SHARED_PHONES[0].display}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {AUTO_FLEET_CATEGORIES.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-xl bg-[#181B1F] border border-zinc-800 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-medium text-[#F5820D]">{item.usage}</p>
                    <h5 className="mt-2 font-display text-lg font-bold text-white">
                      {item.category}
                    </h5>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between gap-3">
                    <span className="text-xs text-zinc-400">{item.availabilityLabel}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onContactStructure(
                          'givers-auto-service',
                          `Demande de renseignements / réservation — ${item.category}`
                        )
                      }
                      className="text-xs font-semibold text-[#F5820D] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Réserver / Renseignements →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
