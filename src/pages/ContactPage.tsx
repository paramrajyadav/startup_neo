import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, Loader2 } from 'lucide-react';
import { CONTACT_FAQS, OFFICES, type SolutionId } from '../data/solutionsData';
import { submitContactToSheets } from '../utils/sheetsSubmit';

const SOLUTION_OPTIONS = [
  'Voice Dubbing & Localization',
  'Call Center — Agent Training',
  'Call Center — Voice & SOP Assessment',
  'Autonomous Sales Agents',
  'Document Processing Tools',
];

function getDefaultInterests(preselected?: SolutionId): string[] {
  if (!preselected) return ['Voice Dubbing & Localization'];
  if (preselected === 'call-center') {
    return [
      'Call Center — Agent Training',
      'Call Center — Voice & SOP Assessment',
    ];
  }
  if (preselected === 'dubbing') return ['Voice Dubbing & Localization'];
  if (preselected === 'sales-agent') return ['Autonomous Sales Agents'];
  return ['Document Processing Tools'];
}

interface ContactPageProps {
  preselected?: SolutionId;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  interests: string[];
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  interests?: string;
}

export function ContactPage({ preselected }: ContactPageProps) {
  const defaultInterest = getDefaultInterests(preselected);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    phone: '',
    interests: defaultInterest,
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (preselected) {
      setForm((prev) => ({
        ...prev,
        interests: getDefaultInterests(preselected),
      }));
    }
    setSubmitError(null);
    setSubmitted(null);
  }, [preselected]);

  const toggleInterest = (label: string) => {
    setForm((prev) => {
      const exists = prev.interests.includes(label);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== label)
          : [...prev.interests, label],
      };
    });
    if (errors.interests) {
      setErrors((prev) => ({ ...prev, interests: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      next.email = 'Please enter your work email.';
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.company.trim()) next.company = 'Please enter your company name.';
    if (form.interests.length === 0) {
      next.interests = 'Select at least one solution area.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const result = await submitContactToSheets(form);
    setIsSubmitting(false);

    if (!result.ok || !result.savedToSheets) {
      setSubmitError(
        result.error ??
          'Unable to submit your request right now. Please try again.'
      );
      return;
    }

    setSubmitted({ ...form });
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      company: '',
      phone: '',
      interests: defaultInterest,
      message: '',
      website: '',
    });
    setErrors({});
    setSubmitError(null);
    setSubmitted(null);
  };

  return (
    <div className="bg-[#FAFAFA]">
      <section className="pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16 border-b border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-medium text-[#1D4ED8] mb-3">Contact</p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-[#0F1419] leading-[1.08] text-[clamp(1.9rem,4vw,3.5rem)] max-w-3xl">
            Schedule a discovery call with our engineering team
          </h1>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-base lg:text-[17px] leading-[1.65] text-[#475467] max-w-2xl">
            Tell us about your call volume, language requirements, or document
            backlog. We respond within one business day with proposed times and
            a sandbox scoping checklist.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Form card */}
          <div className="lg:col-span-7 bg-white border border-[#E4E7EC] rounded-xl p-5 sm:p-7 lg:p-10">
            {submitted ? (
              <div className="py-8">
                <CheckCircle2
                  className="w-8 h-8 text-[#1D4ED8] mb-4"
                  aria-hidden="true"
                />
                <h2 className="font-display text-2xl font-bold text-[#0F1419]">
                  Consultation request received
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#475467] max-w-lg">
                  Thank you, {submitted.name}. A solutions engineer will reach
                  out to{' '}
                  <span className="font-medium text-[#0F1419]">
                    {submitted.email}
                  </span>{' '}
                  within one business day with calendar options for{' '}
                  {submitted.company}.
                </p>

                <dl className="mt-8 pt-6 border-t border-[#E4E7EC] space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#667085]">Selected solutions</dt>
                    <dd className="text-[#0F1419] font-medium sm:text-right">
                      {submitted.interests.join(', ')}
                    </dd>
                  </div>
                  {submitted.phone.trim() && (
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-[#667085]">Phone</dt>
                      <dd className="text-[#0F1419] font-mono text-xs sm:text-right">
                        {submitted.phone}
                      </dd>
                    </div>
                  )}
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 px-5 py-2.5 text-sm font-medium text-[#0F1419] bg-[#F2F4F7] hover:bg-[#E4E7EC] rounded-lg transition-colors cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Hidden honeypot field for spam protection */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#0F1419] mb-1.5"
                    >
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Alex Morgan"
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm text-[#0F1419] bg-white border rounded-lg ${
                        errors.name ? 'border-red-600' : 'border-[#D0D5DD]'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#0F1419] mb-1.5"
                    >
                      Work email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="alex@company.com"
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm text-[#0F1419] bg-white border rounded-lg ${
                        errors.email ? 'border-red-600' : 'border-[#D0D5DD]'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-[#0F1419] mb-1.5"
                    >
                      Company *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      aria-required="true"
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'contact-company-error' : undefined}
                      value={form.company}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, company: e.target.value }));
                        if (errors.company) {
                          setErrors((prev) => ({ ...prev, company: undefined }));
                        }
                      }}
                      placeholder="Northstar Freight"
                      className={`w-full px-3.5 py-2.5 text-base sm:text-sm text-[#0F1419] bg-white border rounded-lg ${
                        errors.company ? 'border-red-600' : 'border-[#D0D5DD]'
                      }`}
                    />
                    {errors.company && (
                      <p id="contact-company-error" className="mt-1.5 text-xs text-red-700">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#0F1419] mb-1.5"
                    >
                      Phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+1 (415) 555-0194"
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm text-[#0F1419] bg-white border border-[#D0D5DD] rounded-lg"
                    />
                  </div>
                </div>

                <fieldset
                  aria-describedby={errors.interests ? 'contact-interests-error' : undefined}
                >
                  <legend className="text-sm font-medium text-[#0F1419] mb-2.5">
                    Solutions of interest *
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SOLUTION_OPTIONS.map((option) => {
                      const checked = form.interests.includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-2.5 px-3.5 py-3 sm:py-2.5 min-h-[44px] text-sm border rounded-lg cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.04] text-[#0F1419]'
                              : 'border-[#E4E7EC] text-[#475467] hover:border-[#D0D5DD]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleInterest(option)}
                            className="w-4 h-4 accent-[#1D4ED8] rounded"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.interests && (
                    <p id="contact-interests-error" className="mt-1.5 text-xs text-red-700">
                      {errors.interests}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0F1419] mb-1.5"
                  >
                    Workflow details (optional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share approximate monthly volume, target languages, or existing CRM/ERP tools."
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm text-[#0F1419] bg-white border border-[#D0D5DD] rounded-lg resize-y"
                  />
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#667085]">
                    Response SLA: within one business day.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 text-sm font-medium text-white rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isSubmitting
                        ? 'bg-[#1D4ED8]/70 cursor-not-allowed'
                        : 'bg-[#1D4ED8] hover:bg-[#1E40AF] cursor-pointer'
                    }`}
                  >
                    {isSubmitting && (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    )}
                    {isSubmitting ? 'Submitting…' : 'Request Discovery Call'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Direct channels + FAQ */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-7">
              <h2 className="font-display text-lg font-semibold text-[#0F1419] mb-4">
                Direct inquiries
              </h2>
              <div className="space-y-3 text-sm text-[#475467]">
                <div>
                  <p className="text-xs text-[#667085]">General & Sales</p>
                  <a
                    href="mailto:hello@illimite.com"
                    className="text-[#0F1419] font-medium hover:text-[#1D4ED8] transition-colors"
                  >
                    hello@illimite.com
                  </a>
                </div>
                <div>
                  <p className="text-xs text-[#667085]">Phone</p>
                  <a
                    href="tel:+919289445629"
                    className="text-[#0F1419] font-medium font-mono tabular-nums hover:text-[#1D4ED8] transition-colors"
                  >
                    +91 92894 45629
                  </a>
                </div>
                <div>
                  <p className="text-xs text-[#667085]">Security & Compliance</p>
                  <a
                    href="mailto:security@illimite.com"
                    className="text-[#0F1419] font-medium hover:text-[#1D4ED8] transition-colors"
                  >
                    security@illimite.com
                  </a>
                </div>
                <div className="pt-3 border-t border-[#E4E7EC] space-y-2">
                  {OFFICES.map((office) => (
                    <div key={office.city} className="text-xs">
                      <span className="font-medium text-[#0F1419]">
                        {office.city}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#667085]">{office.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E4E7EC] rounded-xl p-7">
              <h2 className="font-display text-lg font-semibold text-[#0F1419] mb-4">
                Common questions
              </h2>
              <div className="divide-y divide-[#E4E7EC]">
                {CONTACT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[#667085] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
