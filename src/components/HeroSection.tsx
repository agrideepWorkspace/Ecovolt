import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { ECOVOLT_IMAGES } from '../data/ecovoltData';

interface HeroSectionProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onStartJourney: () => void;
  loggedInUser: string | null;
  onLogout: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Creators', href: '#creators' },
  { label: 'Products', href: '#products' },
  { label: 'Contact', href: '#contact' },
];

export function EcovoltLogo({ className = 'w-6 h-6', dark = false }: { className?: string; dark?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke={dark ? '#0F172A' : '#FFFFFF'}
        strokeWidth="2.2"
      />
      <path
        d="M11 20.5C11 14.5 15.5 10.5 21.5 10.5C21.5 16.5 17 20.5 11 20.5Z"
        stroke={dark ? '#2E8B47' : '#FFFFFF'}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 19.5L18.5 13.5"
        stroke={dark ? '#2E8B47' : '#FFFFFF'}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HeroSection({
  onOpenAuth,
  onStartJourney,
  loggedInUser,
  onLogout,
}: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative w-full min-h-[680px] sm:min-h-[760px] lg:min-h-[820px] flex flex-col justify-between overflow-hidden bg-[#226BB4]"
    >
      {/* Background generated solar house photograph */}
      <img
        src={ECOVOLT_IMAGES.heroHouse}
        alt="Modern white home with terracotta roof tiles powered by sleek monocrystalline solar panels"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-bottom select-none"
      />

      {/* Seamless cerulean sky top gradient so white nav & headline stay high-contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[62%] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, #1E63AD 0%, #2673BF 38%, rgba(38, 115, 191, 0.72) 68%, rgba(38, 115, 191, 0) 100%)',
        }}
      />

      {/* Subtle top header */}
      <header className="relative z-20 w-full max-w-[1280px] mx-auto px-6 sm:px-10 pt-5 pb-3 flex items-center justify-between gap-8">
        {/* Brand Zone */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-md"
        >
          <EcovoltLogo className="w-6 h-6 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-[17px] font-semibold tracking-tight">Ecovolt</span>
        </a>

        {/* Navigation Zone */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[13px] font-medium text-white/90 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 py-1 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Zone */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {loggedInUser ? (
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-medium text-white/90 whitespace-nowrap">
                {loggedInUser}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="px-4 py-1.5 rounded-full border border-white/60 text-[12px] font-medium text-white hover:bg-white hover:text-[#17518E] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-4 py-1.5 rounded-full border border-white/65 text-[12px] font-medium text-white hover:bg-white/15 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="px-4 py-1.5 rounded-full border border-white/80 bg-white/10 text-[12px] font-medium text-white hover:bg-white hover:text-[#17518E] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/15 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden relative z-30 mx-6 mt-1 p-5 rounded-2xl bg-[#144B85]/95 backdrop-blur-md border border-white/20 shadow-xl">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-white/95 hover:text-white py-1.5 border-b border-white/10 last:border-none"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-white/15 flex items-center gap-3">
            {loggedInUser ? (
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2 rounded-full border border-white/70 text-xs font-medium text-white hover:bg-white hover:text-[#144B85] transition-colors cursor-pointer"
              >
                Sign Out ({loggedInUser})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('login');
                  }}
                  className="flex-1 py-2 rounded-full border border-white/65 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="flex-1 py-2 rounded-full bg-white text-xs font-semibold text-[#144B85] hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hero Headline & Primary CTA positioned in the upper sky */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-8 sm:pt-12 pb-[270px] sm:pb-[340px] lg:pb-[390px] text-center">
        <h1
          aria-label="Powering a Cleaner Future With Solar Energy"
          className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-semibold leading-[1.12] tracking-tight text-white [text-wrap:balance] drop-shadow-[0_2px_14px_rgba(12,48,92,0.22)]"
        >
          <span>P</span>
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center align-middle mx-[1px] -translate-y-[3px]"
          >
            <svg
              viewBox="0 0 28 28"
              className="w-[24px] h-[24px] sm:w-[32px] sm:h-[32px] lg:w-[36px] lg:h-[36px] text-white"
              fill="currentColor"
            >
              <path d="M14 1.5L16.9 11.1L26.5 14L16.9 16.9L14 26.5L11.1 16.9L1.5 14L11.1 11.1L14 1.5Z" />
            </svg>
          </span>
          <span>wering a Cleaner Future</span>
          <br />
          <span>With Solar Energy</span>
        </h1>

        <p className="mt-4 max-w-md mx-auto text-[14px] sm:text-[15px] leading-relaxed text-white/90">
          Reliable, affordable, and sustainable solar solutions for homes and businesses.
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onStartJourney}
            className="group inline-flex items-center gap-3.5 bg-white text-slate-900 pl-5 pr-2 py-2 rounded-full text-[13px] font-semibold shadow-[0_10px_30px_rgba(10,36,70,0.22)] hover:shadow-[0_14px_34px_rgba(10,36,70,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span>Start Your Solar Journey</span>
            <span className="w-7 h-7 rounded-full bg-[#111827] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom edge transition hairline */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full h-3 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"
      />
    </section>
  );
}
