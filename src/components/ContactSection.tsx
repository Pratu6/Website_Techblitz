import { useEffect, useState, type FormEvent } from 'react';
import { Briefcase, CheckCircle2, Info, Mail } from 'lucide-react';

interface ContactSectionProps {
  prefilledService: string;
  prefilledMessage: string;
}

const SERVICE_OPTIONS = [
  'Web & App Development',
  'Cloud & DevOps',
  'Data & AI',
  'Digital & Creative',
  'BPO Services',
  'Careers',
  'Other',
];

export function ContactSection({ prefilledService, prefilledMessage }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setService(prefilledService);
    }
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
    if (prefilledService || prefilledMessage) {
      setSubmitted(false);
      setErrorMsg(null);
    }
  }, [prefilledService, prefilledMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid business or personal email address.');
      return;
    }
    if (!service) {
      setErrorMsg('Please select a service or inquiry topic.');
      return;
    }
    if (trimmedMsg.length < 10) {
      setErrorMsg('Please provide at least a short summary of your request.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setService('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-sm font-medium text-[#ff0a5c] dark:text-[#ff5f8f]">Contact</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Let&apos;s build something durable.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Share your architecture goals, delivery timeline, or role inquiry. An engineering or
            delivery lead will respond within one business day.
          </p>

          <ul className="mt-8 space-y-3">
            <li>
              <a
                href="mailto:contact@techblitzsystems.com"
                className="glass-panel flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-900 dark:text-white transition-colors hover:border-[#ff0a5c]/60"
              >
                <Mail size={18} className="text-[#ff0a5c] shrink-0" aria-hidden="true" />
                <span>contact@techblitzsystems.com</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:sales@techblitzsystems.com"
                className="glass-panel flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-900 dark:text-white transition-colors hover:border-[#ff0a5c]/60"
              >
                <Briefcase size={18} className="text-[#ff0a5c] shrink-0" aria-hidden="true" />
                <span>sales@techblitzsystems.com</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:info@techblitzsystems.com"
                className="glass-panel flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-900 dark:text-white transition-colors hover:border-[#ff0a5c]/60"
              >
                <Info size={18} className="text-[#ff0a5c] shrink-0" aria-hidden="true" />
                <span>info@techblitzsystems.com</span>
              </a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-panel rounded-2xl p-7 sm:p-8 lg:col-span-3 space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              Full Name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Priya Sharma"
                className="glass-panel mt-2 w-full rounded-lg px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#ff0a5c] focus:outline-none"
              />
            </label>

            <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              Email Address
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@company.com"
                className="glass-panel mt-2 w-full rounded-lg px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#ff0a5c] focus:outline-none"
              />
            </label>
          </div>

          <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
            Service Interested In
            <select
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="glass-panel mt-2 w-full rounded-lg px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-[#ff0a5c] focus:outline-none"
            >
              <option value="" className="bg-white dark:bg-[#0b0e24]">
                Select a service
              </option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-white dark:bg-[#0b0e24]">
                  {opt}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
            Project Scope or Inquiry
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your architecture, timeline, or goals..."
              className="glass-panel mt-2 w-full rounded-lg px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#ff0a5c] focus:outline-none"
            />
          </label>

          {errorMsg && (
            <p role="alert" className="text-sm font-medium text-[#ff0a5c] dark:text-[#ff5f8f]">
              {errorMsg}
            </p>
          )}

          {submitted && (
            <div
              role="status"
              className="flex items-center justify-between gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
            >
              <span className="flex items-center gap-2 font-medium">
                <CheckCircle2 size={18} className="shrink-0" />
                Thank you. Your inquiry has been received and our team will reply within one business day.
              </span>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          <button
            type="submit"
            className="btn-accent w-full rounded-lg py-3.5 text-sm font-semibold cursor-pointer"
          >
            Submit Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
