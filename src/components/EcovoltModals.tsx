import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, CheckCircle2, Sun, X } from 'lucide-react';
import type { SolarProduct } from '../data/ecovoltData';

function ModalShell({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function AuthModal({
  open,
  initialMode,
  onClose,
  onAuthenticated,
}: {
  open: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onAuthenticated: (displayName: string) => void;
}) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
  }, [initialMode, open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const resolvedName =
      mode === 'signup' ? name.trim() : email.trim().split('@')[0] || 'Solar Member';
    onAuthenticated(resolvedName);
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={mode === 'login' ? 'Sign in to Ecovolt' : 'Create your Ecovolt account'}
    >
      <div className="flex p-1 rounded-xl bg-slate-100 mb-5">
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError(null);
          }}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('signup');
            setError(null);
          }}
          className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            mode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {mode === 'signup' && (
          <div>
            <label htmlFor="auth-name" className="block text-xs font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <input
              id="auth-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jordan Rivera"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#2E8B47]"
            />
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="block text-xs font-medium text-slate-700 mb-1">
            Email Address
          </label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#2E8B47]"
          />
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-xs font-medium text-slate-700 mb-1">
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#2E8B47]"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>
      </form>
    </ModalShell>
  );
}

export function SolarJourneyModal({
  open,
  onClose,
  onApplyEstimate,
}: {
  open: boolean;
  onClose: () => void;
  onApplyEstimate: (summaryNote: string) => void;
}) {
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [monthlyBill, setMonthlyBill] = useState(210);

  const recommendedKw = Math.max(4.4, Number(((monthlyBill / 32) * 1.15).toFixed(1)));
  const panelCount = Math.ceil((recommendedKw * 1000) / 550);
  const annualSavings = Math.round(monthlyBill * 12 * 0.84);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Solar System Sizing Estimator"
    >
      <div className="space-y-5">
        <div>
          <span className="block text-xs font-medium text-slate-600 mb-2">Property Type</span>
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
            {(['Residential', 'Commercial'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setPropertyType(type)}
                className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  propertyType === type
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <label htmlFor="bill-range" className="font-medium text-slate-600">
              Average Monthly Electricity Bill
            </label>
            <span className="font-display font-bold text-slate-900 text-sm tabular-nums">
              ${monthlyBill}/mo
            </span>
          </div>
          <input
            id="bill-range"
            type="range"
            min={80}
            max={900}
            step={10}
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(Number(e.target.value))}
            className="w-full accent-[#2E8B47] cursor-pointer"
          />
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-[11px] text-slate-500">Recommended Array</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              {recommendedKw} kW
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">550W Panels</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
              {panelCount} units
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Est. Annual Savings</p>
            <p className="mt-1 font-display text-lg font-bold text-[#2E8B47] tabular-nums">
              ${annualSavings.toLocaleString()}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onApplyEstimate(
              `${propertyType} solar quote request: $${monthlyBill}/mo electric bill (~${recommendedKw}kW system, ${panelCount} × 550W panels).`
            );
            onClose();
          }}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#2E8B47] hover:bg-[#236E37] text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <span>Apply Estimate to Request Form</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </ModalShell>
  );
}

export function ProductDetailModal({
  product,
  onClose,
  onRequestQuote,
}: {
  product: SolarProduct | null;
  onClose: () => void;
  onRequestQuote: (productName: string) => void;
}) {
  return (
    <ModalShell
      open={Boolean(product)}
      onClose={onClose}
      title={product?.shortName ?? 'Product Details'}
    >
      {product && (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-3">
            <span>Conversion Efficiency: <strong className="text-slate-900 tabular-nums">{product.efficiency}</strong></span>
            <span className="font-semibold text-[#2E8B47]">{product.priceEstimate}</span>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">{product.description}</p>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              Engineering Highlights
            </h4>
            <ul className="space-y-2">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Sun className="w-4 h-4 text-[#2E8B47] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            {product.specs.map((spec) => (
              <div key={spec.label} className="p-3 rounded-xl bg-slate-50">
                <p className="text-[11px] text-slate-500">{spec.label}</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-900 tabular-nums">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onRequestQuote(`Inquiry about ${product.shortName} (${product.priceEstimate}).`);
              onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-slate-900 hover:bg-slate-800 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <span>Request Quote for This System</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </ModalShell>
  );
}

export function CommunityModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Homeowner');
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setJoined(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={() => {
        setJoined(false);
        setError(null);
        onClose();
      }}
      title="Join the Green Energy Movement"
    >
      {joined ? (
        <div className="py-4 text-center">
          <CheckCircle2 className="w-10 h-10 text-[#2E8B47] mx-auto" />
          <p className="mt-3 text-sm font-semibold text-slate-900">
            Welcome to the Ecovolt Community
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            We sent our monthly clean energy brief and creator program kit to {email}.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            Connect with 30,000+ solar homeowners, clean energy creators, and sustainability engineers sharing live system performance and installation stories.
          </p>
          <div>
            <label htmlFor="community-role" className="block text-xs font-medium text-slate-700 mb-1">
              I am joining as a
            </label>
            <select
              id="community-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#2E8B47]"
            >
              <option value="Homeowner">Solar Homeowner</option>
              <option value="Creator">Clean Energy Creator</option>
              <option value="Installer">Certified Installer Partner</option>
            </select>
          </div>
          <div>
            <label htmlFor="community-email" className="block text-xs font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              id="community-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#2E8B47]"
            />
          </div>
          {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-[#2E8B47] hover:bg-[#236E37] text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            Join Community
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function LegalModal({
  doc,
  onClose,
}: {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={Boolean(doc)}
      onClose={onClose}
      title={doc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
    >
      {doc === 'privacy' ? (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Ecovolt collects only the contact details and energy usage estimates you voluntarily
            provide when requesting a solar assessment or creating a portal account.
          </p>
          <p>
            We never sell homeowner data to third-party brokers. System telemetry is encrypted in
            transit and used strictly for warranty monitoring and grid performance optimization.
          </p>
        </div>
      ) : (
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            All Ecovolt 550W panel arrays and smart storage systems include a 25-year linear power
            output warranty subject to certified installation and standard grid compliance.
          </p>
          <p>
            Online sizing estimates are preliminary; final system engineering and utility
            interconnection schedules are confirmed after an on-site structural roof inspection.
          </p>
        </div>
      )}
    </ModalShell>
  );
}
