import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  AlertCircle,
  PhoneCall,
  Loader2,
} from 'lucide-react';
import { submitPoolInquiry } from '../services/contactSubmit';
import FormSuccessModal, { type SuccessModalInfo } from './FormSuccessModal';
import Reveal from './Reveal';

interface ContactSectionProps {
  onOpenContactPage: () => void;
}

const REQUEST_TOPICS = [
  { id: 'New Pool Construction', label: 'New Pool Build' },
  { id: 'Structural & MEP Drawings', label: 'Drawings & MEP' },
  { id: 'Pool Equipment & Materials', label: 'Equipment Supply' },
  { id: 'Maintenance & After-Sales', label: 'Maintenance & Care' },
] as const;

type RequestTopic = (typeof REQUEST_TOPICS)[number]['id'];
type RegionKey = 'Oman' | 'India';

interface QuickFormState {
  topic: RequestTopic;
  region: RegionKey;
  name: string;
  phone: string;
  siteNote: string;
  website: string;
}

interface QuickFormErrors {
  name?: string;
  phone?: string;
}

const INITIAL_STATE: QuickFormState = {
  topic: 'New Pool Construction',
  region: 'Oman',
  name: '',
  phone: '',
  siteNote: '',
  website: '',
};

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Requirement Review',
    detail: 'Your selected service is routed directly to our Oman or India engineering desk.',
  },
  {
    number: '02.',
    title: 'Direct Engineer Callback',
    detail: 'We call at your preferred time to discuss layout, filtration, or equipment needs.',
  },
  {
    number: '03.',
    title: 'Site Visit & Estimate',
    detail: 'Receive actionable drawings guidance, dealer pricing, or schedule a site visit.',
  },
] as const;

export default function ContactSection({ onOpenContactPage }: ContactSectionProps) {
  const [form, setForm] = useState<QuickFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<QuickFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<SuccessModalInfo | null>(null);

  const validate = (): QuickFormErrors => {
    const next: QuickFormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter your phone or WhatsApp number.';
    } else if (form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid number with at least 7 digits.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    const result = await submitPoolInquiry({
      formType: 'Home Quick Callback',
      name: form.name,
      phone: form.phone,
      region: form.region,
      service: form.topic,
      siteNote: form.siteNote,
      website: form.website,
    });

    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(
        result.error || 'Could not send your callback request. Please try again.'
      );
      return;
    }

    const submittedName = form.name.trim();
    const submittedRegion = form.region;
    const submittedPhone = form.phone.trim();
    setForm(INITIAL_STATE);
    setSuccessInfo({
      title: 'Callback Request Sent!',
      message: `Thank you, ${submittedName}. Our ${submittedRegion} engineering team has received your request and will call ${submittedPhone} shortly.`,
      refId: result.refId,
    });
  };

  return (
    <section
      id="contact"
      className="relative bg-white pt-28 pb-32 sm:pt-36 sm:pb-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Official Wavy Sky-Blue Section Backdrop */}
      <img
        src="./assets/aistudio/contact-bg_f528e599.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading & Subtitle */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2
            style={{ fontFamily: "'Poppins', ui-sans-serif, system-ui, sans-serif" }}
            className="text-3xl sm:text-4xl font-medium text-[#005A9C] tracking-tight text-balance"
          >
            Request a Quick Callback or Site Visit.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            Pick what you need and your region below—our Oman or India pool specialists will call you back with tailored guidance.
          </p>
        </Reveal>

        {/* Split Quick-Callback Card */}
        <Reveal
          delay={0.08}
          className="mt-10 rounded-3xl overflow-hidden bg-white shadow-xl shadow-sky-950/10 border border-sky-100/80 grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left 5 Columns: Process Overview + Bridge to Full Contact Page */}
          <div className="lg:col-span-5 relative p-7 sm:p-9 text-white flex flex-col justify-between overflow-hidden bg-[#0652A3]">
            <img
              src="./assets/aistudio/contact-sidebg_70e1037d.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/30 to-amber-950/45"
            />

            <div className="relative z-10">
              <p className="text-xs font-medium tracking-wide text-sky-200">
                Fast Engineer Response
              </p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white text-balance">
                How Your Callback Works
              </h3>

              <ol className="mt-7 space-y-5">
                {PROCESS_STEPS.map((step) => (
                  <li key={step.number} className="flex items-start gap-3">
                    <span className="font-display text-sm font-bold text-sky-300 tabular-nums shrink-0 mt-0.5">
                      {step.number}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{step.title}</p>
                      <p className="mt-1 text-xs text-sky-100/85 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-white/20 space-y-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-sky-100/90 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                  <a href="tel:+96897643424" className="hover:text-white underline underline-offset-4 decoration-white/50">
                    +968 9764 3424
                  </a>
                </span>
                <span aria-hidden="true" className="text-white/40">/</span>
                <a href="tel:+919778164809" className="hover:text-white underline underline-offset-4 decoration-white/50">
                  +91 977 816 4809
                </a>
              </div>

              <button
                type="button"
                onClick={onOpenContactPage}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 rounded-sm"
              >
                <span>Office addresses &amp; full inquiry form</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 7 Columns: Fast 15-Second Quick Quote / Callback Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                {/* Step 1: Service Selection */}
                <fieldset>
                  <legend className="block text-sm font-semibold text-slate-900 mb-2.5">
                    1. What do you need help with?
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    {REQUEST_TOPICS.map((item) => {
                      const active = form.topic === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, topic: item.id }))}
                          aria-pressed={active}
                          className={`px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6] ${
                            active
                              ? 'border-[#008CE6] bg-sky-50 text-[#005A9C] shadow-xs font-semibold'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/40'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Step 2: Region Selector */}
                <fieldset>
                  <legend className="block text-sm font-semibold text-slate-900 mb-2.5">
                    2. Project location
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, region: 'Oman' }))}
                      aria-pressed={form.region === 'Oman'}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6] ${
                        form.region === 'Oman'
                          ? 'border-[#008CE6] bg-sky-50 text-[#005A9C] shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/40'
                      }`}
                    >
                      <img
                        src="./assets/aistudio/oman_1_b6f21816.webp"
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold leading-tight">Oman</span>
                        <span className="block text-[11px] text-slate-500 truncate">Muscat &amp; Nationwide</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, region: 'India' }))}
                      aria-pressed={form.region === 'India'}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6] ${
                        form.region === 'India'
                          ? 'border-[#008CE6] bg-sky-50 text-[#005A9C] shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/40'
                      }`}
                    >
                      <img
                        src="./assets/aistudio/flag_1_6ce00f70.webp"
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold leading-tight">India</span>
                        <span className="block text-[11px] text-slate-500 truncate">Kerala &amp; Nationwide</span>
                      </span>
                    </button>
                  </div>
                </fieldset>

                {/* Step 3: Name, Phone & Optional Site Note */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quick-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="quick-name"
                      type="text"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#008CE6]/30 ${
                        errors.name ? 'border-red-500' : 'border-slate-200 focus:border-[#008CE6]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="quick-phone" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="quick-phone"
                      type="tel"
                      placeholder={form.region === 'Oman' ? '+968 9XXX XXXX' : '+91 98XXX XXXXX'}
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#008CE6]/30 ${
                        errors.phone ? 'border-red-500' : 'border-slate-200 focus:border-[#008CE6]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="quick-note" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      City &amp; Preferred Call Time <span className="font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      id="quick-note"
                      type="text"
                      placeholder={
                        form.region === 'Oman'
                          ? 'e.g., Muscat villa pool — Morning 10 AM'
                          : 'e.g., Kochi resort pool — Afternoon 3 PM'
                      }
                      value={form.siteNote}
                      onChange={(e) => setForm((prev) => ({ ...prev, siteNote: e.target.value }))}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#008CE6] focus:ring-2 focus:ring-[#008CE6]/30"
                    />
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Primary CTA + Secondary Full Contact Link */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] disabled:opacity-65 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>{submitting ? 'Sending Request...' : 'Request a Callback'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenContactPage}
                    className="text-xs sm:text-sm font-medium text-slate-600 hover:text-[#008CE6] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Send detailed project specs instead &rarr;
                  </button>
                </div>
              </form>
          </div>
        </Reveal>
      </div>

      <FormSuccessModal
        info={successInfo}
        onClose={() => setSuccessInfo(null)}
      />
    </section>
  );
}
