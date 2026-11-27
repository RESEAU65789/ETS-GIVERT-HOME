import { ArrowRight } from 'lucide-react';
import { ACTIVITY_DOMAINS, SERVICES_LIST } from '../data/siteData';

export function ActivitiesAndServices() {
  return (
    <>
      {/* Nos domaines d'activité */}
      <section id="activites" className="bg-white border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0B1F3B] tracking-wide mb-2">
              Nos domaines d’activité
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight headline-balance">
              Trois secteurs complémentaires portés par des équipes dédiées
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACTIVITY_DOMAINS.map((item) => (
              <div
                key={item.number}
                className="p-7 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
                    <span className="font-display text-2xl font-extrabold text-[#0B1F3B] tabular-nums">
                      {item.number}.
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {item.structureName}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F3B]">
                    {item.domain}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <a
                  href={`#${item.structureId}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3B] hover:underline"
                >
                  <span>Accéder à {item.structureName}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos services */}
      <section id="services" className="bg-[#F8FAFC] border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#0B1F3B] tracking-wide mb-2">
                Nos services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight headline-balance">
                Des prestations concrètes et un accompagnement direct
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Chaque structure répond directement aux demandes des particuliers, des commerces et des partenaires professionnels.
              </p>
            </div>

            <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 divide-y divide-slate-200">
              {SERVICES_LIST.map((service) => (
                <div
                  key={service.number}
                  className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
                >
                  <span className="font-display text-xl font-extrabold text-[#0B1F3B] tabular-nums shrink-0 sm:w-10">
                    {service.number}.
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#0B1F3B]">
                        {service.title}
                      </h3>
                      <span className="text-xs font-medium text-slate-500">
                        {service.structure}
                      </span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
