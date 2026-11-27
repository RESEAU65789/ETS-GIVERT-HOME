import { Building2 } from 'lucide-react';
import { ETS_GIVERS_INFO } from '../data/siteData';

export function AboutSection() {
  return (
    <section id="a-propos" className="relative overflow-hidden bg-[#F8FAFC] border-b border-slate-200 py-16 lg:py-24">
      <img
        src={ETS_GIVERS_INFO.heroImageSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.10]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC]/75 to-[#F8FAFC]"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: ETS GIVERS identity & logo slot */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0B1F3B] tracking-wide mb-3">
              À propos de ETS GIVERS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight headline-balance">
              Une maison mère fédératrice, sobre et structurée
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              {ETS_GIVERS_INFO.aboutIntro}
            </p>

            {/* Dedicated logo frame ready for the official ETS GIVERS logo when provided */}
            <div className="mt-8 p-6 rounded-xl bg-white border border-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-[#0B1F3B] text-white flex items-center justify-center shrink-0 overflow-hidden">
                  {ETS_GIVERS_INFO.officialLogoUrl ? (
                    <img
                      src={ETS_GIVERS_INFO.officialLogoUrl}
                      alt="Logo officiel ETS GIVERS"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-1.5 bg-white"
                    />
                  ) : (
                    <Building2 className="w-7 h-7 text-white" />
                  )}
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#0B1F3B]">
                    {ETS_GIVERS_INFO.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    Identité principale · Blanc & Bleu foncé
                  </p>
                </div>
              </div>
              <p className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                {ETS_GIVERS_INFO.editableSpaceNote}
              </p>
            </div>
          </div>

          {/* Right column: 3 numbered corporate pillars */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200">
              {ETS_GIVERS_INFO.aboutPillars.map((pillar) => (
                <div key={pillar.number} className="p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="font-display text-2xl font-extrabold text-[#0B1F3B] tabular-nums shrink-0 sm:w-12">
                    {pillar.number}.
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
