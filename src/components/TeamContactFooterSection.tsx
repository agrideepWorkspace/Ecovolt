import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { ECOVOLT_IMAGES, TEAM_MEMBERS } from '../data/ecovoltData';

interface TeamContactFooterSectionProps {
  prefilledMessage?: string;
  onOpenCommunityModal: () => void;
  onOpenLegalModal: (doc: 'privacy' | 'terms') => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  region: string;
  message: string;
}

interface PartnerBrand {
  id: string;
  name: string;
  role: string;
}

const PARTNER_BRANDS: PartnerBrand[] = [
  { id: 'digitech', name: 'Digitech', role: 'AI Solar Irradiance & Roof Modeling' },
  { id: 'west', name: 'West Energy', role: 'Commercial Microgrid Infrastructure' },
  { id: 'co2', name: 'CO₂ Registry', role: 'Verified Carbon Offset Partner' },
  { id: 'stripe', name: 'stripe', role: 'Clean Energy Financing & Billing' },
  { id: 'solargrid', name: 'SolarGrid', role: 'Real-Time Net Metering Telemetry' },
  { id: 'esg', name: 'ESG', role: 'ISO & Sustainability Compliance Audit' },
];

export default function TeamContactFooterSection({
  prefilledMessage = '',
  onOpenCommunityModal,
  onOpenLegalModal,
}: TeamContactFooterSectionProps) {
  const [activePartner, setActivePartner] = useState<PartnerBrand | null>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    region: '',
    message: prefilledMessage,
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<{
    name: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledMessage) {
      setForm((prev) => ({ ...prev, message: prefilledMessage }));
      setSubmittedRequest(null);
    }
  }, [prefilledMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedRegion = form.region.trim();
    const trimmedMsg = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedRegion || !trimmedMsg) {
      setError('Please complete all fields so our solar engineers can prepare your quote.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRequest({ name: trimmedName, email: trimmedEmail });
      setForm({
        name: '',
        email: '',
        phone: '',
        region: '',
        message: '',
      });
    }, 380);
  };

  return (
    <footer className="w-full bg-white pt-20 sm:pt-24 pb-8 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        {/* Stacked Full-Width Sections: Expert Team -> Community Movement -> Contact Below */}
        <div className="space-y-20 sm:space-y-24">
          {/* SECTION 1: Expert Team (Full Width) */}
          <section aria-labelledby="team-heading">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2
                id="team-heading"
                className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.18] tracking-tight text-slate-900 [text-wrap:balance]"
              >
                Our <span className="text-[#2E8B47]">Expert Team</span> Delivering
                <br />
                Quality You Can Trust
              </h2>
              <p className="text-[13px] text-slate-500 max-w-xs leading-relaxed">
                Certified solar architects, grid engineers, and sustainability specialists behind every installation.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-7">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.id} className="group">
                  <div className="relative aspect-[4/4.3] rounded-xl overflow-hidden bg-[#E5E7EB]">
                    <img
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="
                      absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent
                      opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200
                    ">
                      <p className="text-[11px] font-medium text-white leading-tight">
                        {member.tenure}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-center text-[13.5px] font-semibold text-slate-900">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-center text-[11.5px] text-slate-500">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 2: Join Our Green Energy Movement */}
          <section id="creators" className="relative py-4 sm:py-6 border-y border-slate-100">
            <div className="relative max-w-[540px] mx-auto min-h-[220px] flex items-center justify-center py-8">
              {/* Top-Left Portrait Tile */}
              <button
                type="button"
                onClick={onOpenCommunityModal}
                aria-label="Meet Ecovolt solar creator community"
                className="hidden sm:block absolute left-2 top-4 w-13 h-13 rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <img
                  src={ECOVOLT_IMAGES.teamDulce}
                  alt="Community solar creator"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>

              {/* Top-Right Portrait Tile */}
              <button
                type="button"
                onClick={onOpenCommunityModal}
                aria-label="Meet Ecovolt solar ambassador"
                className="hidden sm:block absolute right-2 top-4 w-13 h-13 rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <img
                  src={ECOVOLT_IMAGES.teamPatryn}
                  alt="Community energy ambassador"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>

              {/* Middle-Left Dark YouTube Play Tile */}
              <button
                type="button"
                onClick={onOpenCommunityModal}
                aria-label="Watch Ecovolt solar homeowner stories"
                className="hidden sm:flex absolute left-0 top-[98px] w-14 h-10 rounded-lg bg-[#1F242D] text-white items-center justify-center shadow-sm hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
              </button>

              {/* Bottom-Left Portrait Tile */}
              <button
                type="button"
                onClick={onOpenCommunityModal}
                aria-label="Community member profile"
                className="hidden sm:block absolute left-16 bottom-3 w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <img
                  src={ECOVOLT_IMAGES.teamLennon}
                  alt="Residential solar owner"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>

              {/* Bottom-Center Portrait Tile */}
              <button
                type="button"
                onClick={onOpenCommunityModal}
                aria-label="Community member profile"
                className="hidden sm:block absolute left-[45%] bottom-0 w-11 h-12 rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <img
                  src={ECOVOLT_IMAGES.teamPatryn}
                  alt="Solar installer partner"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top grayscale-[20%]"
                />
              </button>

              {/* Bottom-Right Portrait Tile */}
              <button
                type="button"
                onClick={onOpenCommunityModal}
                aria-label="Community member profile"
                className="hidden sm:block absolute right-24 bottom-4 w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:-translate-y-0.5 transition-transform cursor-pointer"
              >
                <img
                  src={ECOVOLT_IMAGES.teamChance}
                  alt="Grid engineering member"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>

              {/* Middle-Right Dark Creator Badge Tile */}
              <button
                type="button"
                onClick={onOpenCommunityModal}
                aria-label="Join Ecovolt creator network"
                className="hidden sm:flex absolute right-4 bottom-10 w-12 h-11 rounded-lg bg-[#1F242D] text-white items-center justify-center shadow-sm hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                  <path d="M16.5 3.5C16.5 6.8 18.8 9 21.5 9.3V12.5C19.6 12.4 17.9 11.7 16.5 10.7V16C16.5 19.3 13.8 21.5 10.8 21.5C7.6 21.5 5 18.9 5 15.7C5 12.5 7.6 10 10.8 10C11.3 10 11.7 10.1 12.1 10.2V13.4C11.7 13.2 11.3 13.1 10.8 13.1C9.4 13.1 8.2 14.3 8.2 15.7C8.2 17.2 9.4 18.3 10.8 18.3C12.3 18.3 13.3 17.3 13.3 15.6V3.5H16.5Z" />
                </svg>
              </button>

              {/* Centered Copy + CTA */}
              <div className="relative z-10 text-center px-4 py-4">
                <h3 className="font-display text-[24px] sm:text-[28px] font-semibold leading-[1.2] tracking-tight text-slate-900">
                  Join Our <span className="text-[#2E8B47]">Green</span>
                  <br />
                  Energy Movement
                </h3>
                <button
                  type="button"
                  onClick={onOpenCommunityModal}
                  className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 hover:text-[#2E8B47] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E8B47] rounded"
                >
                  <span>Join our community</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 3: Contact Section Below + Compact Footer Nav & Mission */}
          <div id="contact" className="space-y-8">
            {/* Dark Solar Array Card with Frosted Glass Lead Form */}
            <div className="relative rounded-2xl overflow-hidden bg-[#10263B] shadow-[0_18px_50px_rgba(15,23,42,0.14)]">
              <img
                src={ECOVOLT_IMAGES.productShowcase}
                alt="High-efficiency solar panel array under evening sky"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[70%_68%] scale-105 select-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/75 to-slate-950/85"
              />

              <div className="relative z-10 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Lead Copy */}
                <div className="lg:col-span-5 text-white">
                  <p className="text-[12px] font-medium text-[#4ADE80] tracking-wide">
                    Get a Custom Solar Assessment
                  </p>
                  <h2 className="mt-2 font-display text-[26px] sm:text-[32px] font-semibold leading-[1.18] tracking-tight [text-wrap:balance]">
                    Ready to Power Your Property With Clean Energy?
                  </h2>
                  <p className="mt-3.5 text-[13.5px] leading-relaxed text-white/75">
                    Share your roof location and energy needs. Our engineering team prepares a tailored layout, savings forecast, and certified installation timeline.
                  </p>
                </div>

                {/* Right Frosted Form */}
                <div className="lg:col-span-7">
                  {submittedRequest ? (
                    <div className="py-10 text-center text-white rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-6">
                      <div className="w-12 h-12 rounded-full bg-[#2E8B47]/25 border border-[#4ADE80]/40 mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-[#4ADE80]" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold">
                        Solar Request Received
                      </h3>
                      <p className="mt-2 text-sm text-white/80 max-w-sm mx-auto leading-relaxed">
                        Thank you, <span className="font-medium text-white">{submittedRequest.name}</span>.
                        An Ecovolt engineer will send a custom rooftop proposal to{' '}
                        <span className="font-medium text-white">{submittedRequest.email}</span> within
                        one business day.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedRequest(null)}
                        className="mt-6 px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-xs font-medium text-white transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="contact-name" className="block text-[11px] font-medium text-white/80 mb-1">
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                            placeholder="Alex Morgan"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/25 text-[13px] text-white placeholder-white/50 focus:outline-none focus:border-white/75 focus:bg-white/20 transition-all"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="block text-[11px] font-medium text-white/80 mb-1">
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                            placeholder="alex@example.com"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/25 text-[13px] text-white placeholder-white/50 focus:outline-none focus:border-white/75 focus:bg-white/20 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="contact-phone" className="block text-[11px] font-medium text-white/80 mb-1">
                            Phone Number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                            placeholder="+1 (555) 234-8910"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/25 text-[13px] text-white placeholder-white/50 focus:outline-none focus:border-white/75 focus:bg-white/20 transition-all"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-region" className="block text-[11px] font-medium text-white/80 mb-1">
                            State / Region
                          </label>
                          <input
                            id="contact-region"
                            type="text"
                            value={form.region}
                            onChange={(e) => setForm((p) => ({ ...p, region: e.target.value }))}
                            placeholder="California, US"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/25 text-[13px] text-white placeholder-white/50 focus:outline-none focus:border-white/75 focus:bg-white/20 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="block text-[11px] font-medium text-white/80 mb-1">
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={form.message}
                          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                          placeholder="Tell us about your roof type, monthly electricity usage, or commercial project..."
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/25 text-[13px] text-white placeholder-white/50 focus:outline-none focus:border-white/75 focus:bg-white/20 transition-all resize-none"
                        />
                      </div>

                      {error && (
                        <p role="alert" className="text-[12px] text-amber-200 font-medium">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-2.5 rounded-full bg-white/20 hover:bg-white/30 active:bg-white/25 backdrop-blur-md border border-white/35 text-[13px] font-semibold text-white transition-all duration-200 cursor-pointer disabled:opacity-60"
                      >
                        {isSubmitting ? 'Sending Request...' : 'Send Request'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Mission & Legal */}
            <div className="space-y-6 pt-2">

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="max-w-[460px]">
                  <p className="text-[12px] leading-[1.6] text-slate-500">
                    We engineer reliable photovoltaic systems and intelligent battery storage that
                    lower energy bills, strengthen grid resilience, and help homes and businesses
                    transition effortlessly to clean solar power.
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[11px] text-slate-400">
                    <span>© 2026 Ecovolt Energy</span>
                    <button
                      type="button"
                      onClick={() => onOpenLegalModal('privacy')}
                      className="hover:text-slate-700 transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLegalModal('terms')}
                      className="hover:text-slate-700 transition-colors cursor-pointer"
                    >
                      Terms of Service
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="#creators"
                    aria-label="Ecovolt Facebook community"
                    className="w-7 h-7 rounded bg-slate-900 text-white flex items-center justify-center hover:bg-[#2E8B47] transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                      <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.17 2.1 15.94 2 14.64 2C11.93 2 10 3.66 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
                    </svg>
                  </a>
                  <a
                    href="#creators"
                    aria-label="Ecovolt Instagram community"
                    className="w-7 h-7 rounded bg-slate-900 text-white flex items-center justify-center hover:bg-[#2E8B47] transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Partner Logos Strip & Oversized Architectural Ecovolt Wordmark */}
        <div className="mt-16 pt-6 border-t border-slate-100 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Partner Logos */}
          <div className="pb-2">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 sm:gap-x-9">
              {/* Digitech */}
              <button
                type="button"
                onMouseEnter={() => setActivePartner(PARTNER_BRANDS[0])}
                onMouseLeave={() => setActivePartner(null)}
                onClick={() =>
                  setActivePartner((prev) =>
                    prev?.id === PARTNER_BRANDS[0].id ? null : PARTNER_BRANDS[0]
                  )
                }
                className="group inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded"
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1.5" fill="currentColor" />
                  <rect x="11" y="2.5" width="6.5" height="6.5" rx="3.25" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="2.5" y="11" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="11" y="11" width="6.5" height="6.5" rx="1.5" fill="currentColor" fillOpacity="0.45" />
                </svg>
                <span className="font-display text-[15px] font-bold italic tracking-tight">
                  Digitech
                </span>
              </button>

              {/* West */}
              <button
                type="button"
                onMouseEnter={() => setActivePartner(PARTNER_BRANDS[1])}
                onMouseLeave={() => setActivePartner(null)}
                onClick={() =>
                  setActivePartner((prev) =>
                    prev?.id === PARTNER_BRANDS[1].id ? null : PARTNER_BRANDS[1]
                  )
                }
                className="group inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded"
              >
                <svg viewBox="0 0 24 16" className="w-5 h-3.5 shrink-0" fill="currentColor" aria-hidden="true">
                  <circle cx="7" cy="8" r="5.5" />
                  <circle cx="15.5" cy="8" r="5.5" fillOpacity="0.45" />
                </svg>
                <span className="font-display text-[14px] font-bold tracking-tight">
                  West
                </span>
              </button>

              {/* CO2 */}
              <button
                type="button"
                onMouseEnter={() => setActivePartner(PARTNER_BRANDS[2])}
                onMouseLeave={() => setActivePartner(null)}
                onClick={() =>
                  setActivePartner((prev) =>
                    prev?.id === PARTNER_BRANDS[2].id ? null : PARTNER_BRANDS[2]
                  )
                }
                className="group inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded"
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M10 3a7 7 0 1 0 6.3 10" strokeLinecap="round" />
                  <path d="M13 3.5l3.5.5-.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-display text-[15px] font-bold tracking-tight">
                  CO<sub className="text-[10px] font-semibold">2</sub>
                </span>
              </button>

              {/* Stripe */}
              <button
                type="button"
                onMouseEnter={() => setActivePartner(PARTNER_BRANDS[3])}
                onMouseLeave={() => setActivePartner(null)}
                onClick={() =>
                  setActivePartner((prev) =>
                    prev?.id === PARTNER_BRANDS[3].id ? null : PARTNER_BRANDS[3]
                  )
                }
                className="group inline-flex items-center text-slate-500 hover:text-slate-900 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded"
              >
                <svg viewBox="0 0 62 24" className="h-[18px] w-auto fill-current" aria-label="stripe">
                  <text
                    x="0"
                    y="18.5"
                    fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                    fontWeight="800"
                    fontSize="19"
                    letterSpacing="-0.8"
                  >
                    stripe
                  </text>
                </svg>
              </button>

              {/* SolarGrid */}
              <button
                type="button"
                onMouseEnter={() => setActivePartner(PARTNER_BRANDS[4])}
                onMouseLeave={() => setActivePartner(null)}
                onClick={() =>
                  setActivePartner((prev) =>
                    prev?.id === PARTNER_BRANDS[4].id ? null : PARTNER_BRANDS[4]
                  )
                }
                className="group inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded"
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <circle cx="10" cy="10" r="7" />
                  <path d="M3 10h14M10 3a11 11 0 0 1 0 14M10 3a11 11 0 0 0 0 14" />
                </svg>
                <span className="font-display text-[13px] font-semibold tracking-tight">
                  SolarGrid
                </span>
              </button>

              {/* ESG */}
              <button
                type="button"
                onMouseEnter={() => setActivePartner(PARTNER_BRANDS[5])}
                onMouseLeave={() => setActivePartner(null)}
                onClick={() =>
                  setActivePartner((prev) =>
                    prev?.id === PARTNER_BRANDS[5].id ? null : PARTNER_BRANDS[5]
                  )
                }
                className="group inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded"
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 10.5L8 14.5L16 6.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="2.5" y="2.5" width="15" height="15" rx="3.5" />
                </svg>
                <span className="font-mono text-[12.5px] font-bold tracking-widest">
                  ESG
                </span>
              </button>
            </div>

            {/* Smooth Partner Context Readout */}
            <div className="mt-2.5 min-h-[18px]">
              <p
                className={`text-[11.5px] text-slate-500 transition-all duration-200 ${
                  activePartner ? 'opacity-100 translate-y-0' : 'opacity-65 translate-y-0'
                }`}
              >
                {activePartner ? (
                  <>
                    <span className="font-semibold text-slate-800">{activePartner.name}</span>
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    <span>{activePartner.role}</span>
                  </>
                ) : (
                  <span>Trusted infrastructure, climate verification, and grid telemetry partners</span>
                )}
              </p>
            </div>
          </div>

          {/* Architectural Brand Wordmark anchored at bottom right */}
          <div className="lg:text-right overflow-hidden">
            <span className="block font-display text-[68px] sm:text-[96px] lg:text-[118px] font-bold tracking-[-0.04em] leading-[0.82] text-[#E6E9EE] select-none">
              Ecovolt
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
