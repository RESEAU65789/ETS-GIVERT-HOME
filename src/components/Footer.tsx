import { SHARED_PHONES, STRUCTURES } from '../data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3B] text-white border-t border-[#14325E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/15">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight text-white">
              ETS GIVERS
            </p>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Établissement principal regroupant des structures spécialisées dans l’aviculture, l’agriculture et les services automobiles.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">Navigation</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#a-propos" className="hover:text-white transition-colors">
                  À propos de ETS GIVERS
                </a>
              </li>
              <li>
                <a href="#activites" className="hover:text-white transition-colors">
                  Nos domaines d’activité
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Nos services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">Nos structures</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {STRUCTURES.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-white transition-colors">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">Contacts directs</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300 tabular-nums">
              {SHARED_PHONES.map((phone) => (
                <li key={phone.tel}>
                  <a href={`tel:${phone.tel}`} className="hover:text-white transition-colors">
                    {phone.display}
                  </a>
                </li>
              ))}
              {STRUCTURES.map((s) => (
                <li key={s.email} className="pt-1">
                  <a href={`mailto:${s.email}`} className="hover:text-white transition-colors text-xs">
                    {s.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} ETS GIVERS. Tous droits réservés.</p>
          <p>ETS GIVERS · Givers Chicken · Green Land · Givers Auto Service</p>
        </div>
      </div>
    </footer>
  );
}
