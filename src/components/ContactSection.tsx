import { useState, useEffect, type FormEvent } from 'react';
import { Headphones, Mail, PhoneCall, CheckCircle2, AlertCircle } from 'lucide-react';
import Reveal from './Reveal';

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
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
  message: '',
};

export default function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({
        ...prev,
        message: `Inquiry regarding: ${prefilledSubject}. Please contact me with consultation availability.`,
      }));
      setSubmitted(false);
    }
  }, [prefilledSubject]);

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
      nextErrors.message = 'Please briefly describe your pool or maintenance requirements.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative bg-white pt-28 pb-32 sm:pt-36 sm:pb-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Official Wavy Sky-Blue Section Backdrop */}
      <img
        src="/assets/aistudio/contact-bg_f528e599.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading & Subtitle */}
        <Reveal className="text-center max-w-xl mx-auto">
          <h2
            style={{ fontFamily: "'Poppins', ui-sans-serif, system-ui, sans-serif" }}
            className="text-3xl sm:text-4xl font-medium text-[#005A9C] tracking-tight text-balance"
          >
            Contact Our Friendly Team.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            Our dedicated team is ready to assist—share your requirements, and we&apos;ll provide expert guidance and reliable support.
          </p>
        </Reveal>

        {/* Split Contact Card */}
        <Reveal
          delay={0.1}
          className="mt-10 rounded-3xl overflow-hidden bg-white shadow-xl shadow-sky-950/10 border border-sky-100/80 grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left 5 Columns: Contact Information Panel */}
          <div className="lg:col-span-5 relative p-7 sm:p-9 text-white flex flex-col justify-between overflow-hidden bg-[#0652A3]">
            <img
              src="/assets/aistudio/contact-sidebg_70e1037d.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/20 to-amber-950/35"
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
                      +968 9764 3424(Oman)
                    </a>
                    <a
                      href="tel:+919778164809"
                      className="block text-xs sm:text-sm font-medium underline decoration-white/80 underline-offset-4 hover:decoration-white"
                    >
                      +91 977 816 4809(India)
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
                    <p className="text-xs text-white/90 mt-0.5">Pooltech international</p>
                    <address className="not-italic mt-1 text-xs leading-relaxed text-white font-medium underline decoration-white/75 underline-offset-4">
                      P.O.Box 3176
                      <br />
                      Postal Code 111 Seeb
                      <br />
                      Sultanate Of Oman
                    </address>
                  </div>
                  <div>
                    <p className="text-xs text-white/90">Pooltech international India</p>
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

          {/* Right 7 Columns: Lead Capture Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            {submitted ? (
              <div
                role="status"
                className="rounded-2xl bg-sky-50 border border-sky-200 p-7 text-center space-y-3"
              >
                <CheckCircle2 className="w-10 h-10 text-[#008CE6] mx-auto" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Inquiry Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{form.name}</span>. Our engineering team in Oman &amp; India will review your project note and reply to{' '}
                  <span className="font-semibold text-slate-900">{form.email}</span> shortly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-lg bg-[#008CE6] hover:bg-[#0076C4] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter Title"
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
                  <label htmlFor="contact-company" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Enter Company Name"
                    value={form.company}
                    onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#008CE6] focus:ring-2 focus:ring-[#008CE6]/30"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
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
                  <label htmlFor="contact-phone" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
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

                {/* Message */}
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Type here"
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

                {/* Actions Left-Aligned Matching Screenshot */}
                <div className="sm:col-span-2 flex flex-wrap items-center justify-start gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-7 py-2.5 rounded-lg bg-[#DFDFDF] hover:bg-[#D0D0D0] text-slate-800 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-2.5 rounded-lg bg-gradient-to-r from-[#007DF2] to-[#0099EB] hover:from-[#006AD6] hover:to-[#0087D4] text-white text-sm font-medium transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008CE6]"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
