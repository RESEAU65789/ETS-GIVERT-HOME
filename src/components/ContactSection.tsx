import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SHARED_PHONES, STRUCTURES, type StructureId } from '../data/siteData';

interface ContactSectionProps {
  selectedStructure: StructureId;
  prefilledSubject?: string;
  onChangeStructure: (id: StructureId) => void;
}

const STRUCTURE_OPTIONS: { id: StructureId; label: string; email?: string; note?: string }[] = [
  {
    id: 'ets-givers',
    label: 'ETS GIVERS (Établissement principal)',
  },
  ...STRUCTURES.map((s) => ({
    id: s.id as StructureId,
    label: s.name,
    email: s.email,
    note: s.emailNote,
  })),
];

export function ContactSection({
  selectedStructure,
  prefilledSubject = '',
  onChangeStructure,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setSubmitted(false);
    }
  }, [prefilledSubject, selectedStructure]);

  const activeOption =
    STRUCTURE_OPTIONS.find((opt) => opt.id === selectedStructure) || STRUCTURE_OPTIONS[0];

  const targetEmail = activeOption.email || 'giverschicken@gmail.com';

  const buildComposedText = () => {
    const lines = [
      `Structure concernée : ${activeOption.label}`,
      fullName.trim() ? `Nom : ${fullName.trim()}` : '',
      contactInfo.trim() ? `Coordonnées : ${contactInfo.trim()}` : '',
      subject.trim() ? `Objet : ${subject.trim()}` : '',
      message.trim() ? `Message : ${message.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contactInfo.trim() || !message.trim()) {
      setErrorMsg('Veuillez renseigner votre nom, vos coordonnées (téléphone ou e-mail) et votre message.');
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const whatsappDirectUrl = (waNumber: string) => {
    const text = buildComposedText() || `Bonjour ${activeOption.label}, je souhaite obtenir des renseignements.`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  };

  const mailtoDirectUrl = (emailAddr: string) => {
    const mailSubject = subject.trim() || `Demande de renseignements — ${activeOption.label}`;
    const mailBody = buildComposedText() || `Bonjour ${activeOption.label},\n\nJe souhaite obtenir des informations complémentaires.`;
    return `mailto:${emailAddr}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  return (
    <section id="contact" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0B1F3B] tracking-wide mb-2">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight headline-balance">
            Joindre ETS GIVERS et ses structures directement
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Choisissez la structure concernée et contactez nos équipes par téléphone, WhatsApp ou messagerie électronique.
          </p>
        </div>

        {/* Interactive Structure Selector */}
        <div className="mt-8">
          <p className="text-xs font-semibold text-slate-500 mb-3">
            Structure sélectionnée pour votre prise de contact
          </p>
          <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-xl w-full sm:w-fit">
            {STRUCTURE_OPTIONS.map((opt) => {
              const isActive = opt.id === selectedStructure;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onChangeStructure(opt.id);
                    setSubmitted(false);
                  }}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0B1F3B] text-white'
                      : 'text-slate-700 hover:text-[#0B1F3B] hover:bg-white'
                  }`}
                >
                  {opt.id === 'ets-givers' ? 'ETS GIVERS' : opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: Direct phones, WhatsApp, and emails */}
          <div className="lg:col-span-5 space-y-6">
            {/* Shared Phone Numbers */}
            <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <h3 className="font-display text-lg font-bold text-[#0B1F3B]">
                Téléphone & WhatsApp
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Lignes communes disponibles pour ETS GIVERS et l’ensemble de ses structures.
              </p>

              <div className="mt-5 space-y-4">
                {SHARED_PHONES.map((phone) => (
                  <div
                    key={phone.tel}
                    className="p-4 rounded-lg bg-white border border-slate-200 flex flex-col gap-3"
                  >
                    <p className="font-display text-base font-bold text-[#0B1F3B] tabular-nums">
                      {phone.display}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`tel:${phone.tel}`}
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3B] hover:bg-[#14325E] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Appeler</span>
                      </a>
                      <a
                        href={whatsappDirectUrl(phone.whatsapp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#166534] bg-[#DCFCE7] hover:bg-[#BBF7D0] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Contacter sur WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Structure Emails */}
            <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <h3 className="font-display text-lg font-bold text-[#0B1F3B]">
                Adresses e-mail par structure
              </h3>
              <div className="mt-4 divide-y divide-slate-200">
                {STRUCTURES.map((structure) => {
                  const isHighlighted = structure.id === selectedStructure;
                  return (
                    <div
                      key={structure.id}
                      className={`py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        isHighlighted ? 'font-semibold' : ''
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#0B1F3B]">
                          {structure.name}
                        </p>
                        <p className="text-xs text-slate-600">
                          {structure.email}
                          {structure.emailNote ? ` · ${structure.emailNote}` : ''}
                        </p>
                      </div>
                      <a
                        href={mailtoDirectUrl(structure.email)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0B1F3B] bg-white border border-slate-300 hover:border-[#0B1F3B] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Envoyer un e-mail</span>
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: Inquiry / Reservation form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-xl bg-[#F8FAFC] border border-slate-200"
            >
              <div className="pb-5 border-b border-slate-200">
                <h3 className="font-display text-xl font-bold text-[#0B1F3B]">
                  Envoyer une demande à {activeOption.label}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Préparez votre message pour un envoi direct par e-mail ou WhatsApp.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block text-sm font-semibold text-[#0B1F3B] mb-1.5"
                  >
                    Nom complet
                  </label>
                  <input
                    id="contact-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1F3B] focus:ring-1 focus:ring-[#0B1F3B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-sm font-semibold text-[#0B1F3B] mb-1.5"
                  >
                    Téléphone ou E-mail
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="+237 ... ou nom@exemple.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1F3B] focus:ring-1 focus:ring-[#0B1F3B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-[#0B1F3B] mb-1.5"
                  >
                    Objet de la demande
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Ex. Commande de produits, renseignements ou réservation de véhicule"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1F3B] focus:ring-1 focus:ring-[#0B1F3B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0B1F3B] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez votre besoin (quantités, produits souhaités, dates de location, etc.)"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1F3B] focus:ring-1 focus:ring-[#0B1F3B]"
                  />
                </div>
              </div>

              {errorMsg && (
                <p role="alert" className="mt-4 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                  {errorMsg}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-5 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold">
                        Votre demande est prête à être transmise à {activeOption.label}.
                      </p>
                      <p className="mt-1 text-xs text-emerald-800">
                        Finalisez l’envoi directement via votre canal préféré ci-dessous :
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={whatsappDirectUrl(SHARED_PHONES[0].whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Transmettre sur WhatsApp</span>
                        </a>
                        {activeOption.email && (
                          <a
                            href={mailtoDirectUrl(activeOption.email)}
                            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0B1F3B] bg-white border border-slate-300 hover:border-[#0B1F3B] rounded-lg transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Ouvrir dans ma boîte e-mail ({activeOption.email})</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#14325E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B1F3B]"
                >
                  Préparer la demande
                </button>

                {activeOption.email ? (
                  <a
                    href={mailtoDirectUrl(targetEmail)}
                    className="text-xs sm:text-sm font-semibold text-[#0B1F3B] hover:underline"
                  >
                    Ou écrire directement à {activeOption.email}
                  </a>
                ) : (
                  <a
                    href={`tel:${SHARED_PHONES[0].tel}`}
                    className="text-xs sm:text-sm font-semibold text-[#0B1F3B] hover:underline"
                  >
                    Ou appeler le {SHARED_PHONES[0].display}
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
