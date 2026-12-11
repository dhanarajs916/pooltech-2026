import { useState, useEffect, type FormEvent } from 'react';
import {
  Headphones,
  Mail,
  PhoneCall,
  MapPin,
  Clock,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { SERVICE_PILLARS } from '../data/pooltechData';
import { submitPoolInquiry } from '../services/contactSubmit';
import FormSuccessModal, { type SuccessModalInfo } from './FormSuccessModal';
import Reveal from './Reveal';

interface ContactPageProps {
  prefilledSubject?: string;
  prefilledService?: string;
  scrollToForm?: boolean;
  selectionKey?: number;
  onNavigateHome: () => void;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  region: 'Oman' | 'India';
  service: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  region: 'Oman',
  service: '',
  message: '',
  website: '',
};

const VALID_SERVICE_VALUES = new Set<string>([
  '',
  ...SERVICE_PILLARS.map((item) => item.title),
  'Pool Equipment & Materials Supply',
]);

function resolveServiceOption(service?: string): string {
  if (!service) return '';
  if (VALID_SERVICE_VALUES.has(service)) return service;
  const lower = service.toLowerCase();
  if (lower.includes('equipment') || lower.includes('material')) {
    return 'Pool Equipment & Materials Supply';
  }
  const matched = SERVICE_PILLARS.find((item) =>
    lower.includes(item.title.toLowerCase())
  );
  return matched ? matched.title : '';
}

export default function ContactPage({
  prefilledSubject,
  prefilledService,
  scrollToForm,
  selectionKey,
  onNavigateHome,
}: ContactPageProps) {
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_FORM,
    service: resolveServiceOption(prefilledService ?? prefilledSubject),
    message: prefilledSubject
      ? `Inquiry regarding: ${prefilledSubject}. Please contact me with consultation availability.`
      : '',
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<SuccessModalInfo | null>(null);

  useEffect(() => {
    const resolvedService = resolveServiceOption(prefilledService ?? prefilledSubject);
    if (prefilledSubject || prefilledService !== undefined) {
      setForm((prev) => ({
        ...prev,
        service: resolvedService,
        message: prefilledSubject
          ? `Inquiry regarding: ${prefilledSubject}. Please contact me with consultation availability.`
          : prev.message,
      }));
      setSuccessInfo(null);
      setSubmitError(null);
    }

    if (scrollToForm) {
      const frame = window.requestAnimationFrame(() => {
        const formEl = document.getElementById('contact-form');
        if (formEl) {
          formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [prefilledSubject, prefilledService, scrollToForm, selectionKey]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number with at least 7 digits.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please briefly describe your pool or equipment requirements.';
    }
    return nextErrors;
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
      formType: 'Contact Page Inquiry',
      name: form.name,
      phone: form.phone,
      email: form.email,
      company: form.company,
      region: form.region,
      service: form.service || 'General Consultation',
      message: form.message,
      website: form.website,
    });

    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(
        result.error || 'Could not send your inquiry. Please try again or call us.'
      );
      return;
    }

    const submittedName = form.name.trim();
    const submittedRegion = form.region;
    const submittedEmail = form.email.trim();
    setForm(INITIAL_FORM);
    setSuccessInfo({
      title: 'Inquiry Sent Successfully!',
      message: `Thank you, ${submittedName}. Our ${submittedRegion} engineering team has received your inquiry and will reply to ${submittedEmail} shortly.`,
      refId: result.refId,
    });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
  };

  return (
    <div className="bg-white text-slate-800">
      {/* Compact Poolside Hero Banner */}
      <section
        id="contact-hero"
        className="relative min-h-[410px] sm:min-h-[470px] flex flex-col justify-end pt-28 pb-20 sm:pb-24 overflow-hidden bg-sky-950"
      >
        <img
          src="./assets/aistudio/IMG-20261208-WA0547_e168654d.webp"
          alt="Illuminated courtyard swimming pool with waterfall feature wall engineered by PoolTech International"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/85 via-sky-950/55 to-sky-950/80 pointer-events-none"
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-sky-200/90">
              <button
                type="button"
                onClick={onNavigateHome}
                className="hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-sm"
              >
                Home
              </button>
              <span aria-hidden="true" className="text-white/50">/</span>
              <span className="text-white">Contact Us</span>
            </nav>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight max-w-3xl text-balance">
              Contact Our Friendly Team
            </h1>
            <p className="mt-4 text-sm sm:text-base text-sky-50/90 leading-relaxed max-w-2xl">
              Reach out to our Oman or India engineering teams for structural &amp; MEP drawings, turnkey pool construction, pool equipment pricing, or scheduled maintenance support.
            </p>
          </Reveal>
        </div>

        {/* Bottom Scalloped White Wave Edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-10 sm:h-14 pointer-events-none leading-none overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32C180 4 360 54 560 28C760 2 940 50 1140 24C1280 8 1370 28 1440 18V72H0V32Z"
              fill="#FFFFFF"
              fillOpacity="0.45"
            />
            <path
              d="M0 44C210 14 400 62 620 34C830 8 1020 56 1220 32C1330 18 1390 36 1440 28V72H0V44Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* Main Split Contact Card */}
      <section
        id="contact-form"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 scroll-mt-24"
      >
        <Reveal className="text-center max-w-xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
            Get In Touch
          </p>
          <h2 className="mt-2 heading-who-we-are text-3xl sm:text-4xl tracking-tight text-balance inline-block">
            Start Your Pool Inquiry
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            Share your site location, project stage, or equipment requirements and our specialists will get back to you promptly.
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-10 rounded-3xl overflow-hidden bg-white shadow-xl shadow-sky-950/10 border border-sky-100/80 grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left 5 Columns: Contact Information Panel */}
          <div className="lg:col-span-5 relative p-7 sm:p-9 text-white flex flex-col justify-between overflow-hidden bg-[#04284D]">
            <img
              src="./assets/aistudio/IMG-20261208-WA0547_e168654d.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-slate-950/52 via-slate-950/38 to-[#04284D]/60"
            />

            <div className="relative z-10 space-y-6">
              <h3 className="font-sans text-lg font-medium tracking-tight text-white">
                Contact Information
              </h3>

              {/* Call Us */}
              <div className="flex items-start gap-3.5">
                <Headphones className="w-5 h-5 text-white/95 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-medium text-white">Call Us</p>
                  <p className="text-xs text-white/85 mt-0.5">Mon - Fri 8 am to 5 pm</p>
                  <div className="mt-2 space-y-1 tabular-nums">
                    <a
                      href="tel:+96897643424"
                      className="block text-xs sm:text-sm font-medium underline decoration-white/80 underline-offset-4 hover:decoration-white"
                    >
                      +968 9764 3424 (Oman)
                    </a>
                    <a
                      href="tel:+919778164809"
                      className="block text-xs sm:text-sm font-medium underline decoration-white/80 underline-offset-4 hover:decoration-white"
                    >
                      +91 977 816 4809 (India)
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Us */}
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-white/95 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-medium text-white">Email Us</p>
                  <p className="text-xs text-white/85 mt-0.5">We are here to help.</p>
                  <a
                    href="mailto:service@pooltechoman.com"
                    className="mt-1.5 inline-block text-xs sm:text-sm font-medium underline decoration-white/80 underline-offset-4 hover:decoration-white"
                  >
                    service@pooltechoman.com
                  </a>
                </div>
              </div>

              {/* Visit Us */}
              <div className="flex items-start gap-3.5">
                <PhoneCall className="w-5 h-5 text-white/95 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm space-y-3">
                  <div>
                    <p className="font-medium text-white">Visit Us</p>
                    <p className="text-xs text-white/90 mt-0.5">Pooltech International</p>
                    <address className="not-italic mt-1 text-xs leading-relaxed text-white font-medium underline decoration-white/75 underline-offset-4">
                      P.O.Box 3176
                      <br />
                      Postal Code 111 Seeb
                      <br />
                      Sultanate Of Oman
                    </address>
                  </div>
                  <div>
                    <p className="text-xs text-white/90">Pooltech International India</p>
                    <address className="not-italic mt-1 text-xs leading-relaxed text-white font-medium underline decoration-white/75 underline-offset-4">
                      Swimsolve Pooltech International LLP
                      <br />
                      CC 54/2593-5 Bose Nagar,
                      <br />
                      Kadavanthra Kerala - 682020
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Validated Inquiry Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                {/* Name */}
                <div>
                  <label htmlFor="cp-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Name
                  </label>
                  <input
                    id="cp-name"
                    type="text"
                    placeholder="Enter Your Name"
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

                {/* Company */}
                <div>
                  <label htmlFor="cp-company" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Company
                  </label>
                  <input
                    id="cp-company"
                    type="text"
                    placeholder="Enter Company Name (Optional)"
                    value={form.company}
                    onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#008CE6] focus:ring-2 focus:ring-[#008CE6]/30"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="cp-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Email
                  </label>
                  <input
                    id="cp-email"
                    type="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#008CE6]/30 ${
                      errors.email ? 'border-red-500' : 'border-slate-200 focus:border-[#008CE6]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="cp-phone" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="cp-phone"
                    type="tel"
                    placeholder="Enter Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#008CE6]/30 ${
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

                {/* Preferred Office / Region */}
                <div>
                  <label htmlFor="cp-region" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Preferred Office
                  </label>
                  <select
                    id="cp-region"
                    value={form.region}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        region: e.target.value as 'Oman' | 'India',
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008CE6] focus:ring-2 focus:ring-[#008CE6]/30"
                  >
                    <option value="Oman">Oman (Muscat / Seeb / Ruwi)</option>
                    <option value="India">India (Kochi / Kerala &amp; Nationwide)</option>
                  </select>
                </div>

                {/* Service Topic */}
                <div>
                  <label htmlFor="cp-service" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="cp-service"
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#008CE6] focus:ring-2 focus:ring-[#008CE6]/30"
                  >
                    <option value="">General Consultation</option>
                    {SERVICE_PILLARS.map((item) => (
                      <option key={item.number} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Pool Equipment & Materials Supply">
                      Pool Equipment &amp; Materials Supply
                    </option>
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label htmlFor="cp-message" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="cp-message"
                    rows={4}
                    placeholder="Tell us about your site location, pool dimensions, or equipment needs"
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#008CE6]/30 resize-y ${
                      errors.message ? 'border-red-500' : 'border-slate-200 focus:border-[#008CE6]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="sm:col-span-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Actions */}
                <div className="sm:col-span-2 flex flex-wrap items-center justify-start gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={submitting}
                    className="px-7 py-2.5 rounded-lg bg-[#DFDFDF] hover:bg-[#D0D0D0] disabled:opacity-60 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] disabled:opacity-65 disabled:cursor-not-allowed text-white text-sm font-medium transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>{submitting ? 'Sending...' : 'Submit'}</span>
                  </button>
                </div>
              </form>
          </div>
        </Reveal>
      </section>

      {/* Regional Offices & Working Hours Band Flowing Seamlessly into Footer */}
      <section className="relative bg-gradient-to-b from-white via-[#EAF6FF] to-[#D6EEFF] pt-6 pb-28 sm:pt-8 sm:pb-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center max-w-xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#008CE6]">
              Direct Offices
            </p>
            <h2 className="mt-2 heading-who-we-are text-2xl sm:text-3xl tracking-tight text-balance inline-block">
              Visit or Call Our Regional Teams
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/60 shadow-md shadow-sky-950/5">
                <div className="h-full rounded-[15px] bg-white/95 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <img
                        src="./assets/aistudio/oman_1_b6f21816.webp"
                        alt="Oman"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          Oman Headquarters
                        </h3>
                        <p className="text-xs font-medium text-[#008CE6]">
                          PoolTech International
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 text-sm text-slate-700">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#008CE6] shrink-0 mt-1" aria-hidden="true" />
                        <span>
                          Ruwi (next to ONTC Bus Stand) &bull; P.O. Box 3176, Postal Code 111 Seeb, Sultanate of Oman
                        </span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                        <span>Monday – Friday, 8:00 AM – 5:00 PM</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-sky-100 flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums">
                    <a
                      href="tel:+96897643424"
                      className="text-[#008CE6] hover:text-[#005A9C] transition-colors"
                    >
                      +968 9764 3424
                    </a>
                    <span aria-hidden="true" className="text-sky-200">|</span>
                    <a
                      href="mailto:service@pooltechoman.com"
                      className="text-slate-700 hover:text-[#008CE6] transition-colors font-medium"
                    >
                      service@pooltechoman.com
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl p-[1.2px] bg-gradient-to-br from-[#38A9F0]/75 via-[#8FD3FA]/35 to-white/60 shadow-md shadow-sky-950/5">
                <div className="h-full rounded-[15px] bg-white/95 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <img
                        src="./assets/aistudio/flag_1_6ce00f70.webp"
                        alt="India"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover shrink-0 shadow-sm"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          India Office
                        </h3>
                        <p className="text-xs font-medium text-[#008CE6]">
                          Swimsolve PoolTech International LLP
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 text-sm text-slate-700">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#008CE6] shrink-0 mt-1" aria-hidden="true" />
                        <span>
                          CC 54/2593-5 Bose Nagar, Kadavanthra, Kochi, Kerala - 682020
                        </span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#008CE6] shrink-0" aria-hidden="true" />
                        <span>Monday – Saturday, 9:00 AM – 6:00 PM</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-sky-100 flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums">
                    <a
                      href="tel:+919778164809"
                      className="text-[#008CE6] hover:text-[#005A9C] transition-colors"
                    >
                      +91 977 816 4809
                    </a>
                    <span aria-hidden="true" className="text-sky-200">|</span>
                    <a
                      href="mailto:service@pooltechoman.com"
                      className="text-slate-700 hover:text-[#008CE6] transition-colors font-medium"
                    >
                      service@pooltechoman.com
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FormSuccessModal
        info={successInfo}
        onClose={() => setSuccessInfo(null)}
      />
    </div>
  );
}
