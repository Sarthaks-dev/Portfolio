import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Film, Loader2, X } from 'lucide-react';
import { PRICING_TIERS, PROJECTS, SERVICES } from '../data/portfolio';
import { ContactButton } from './Buttons';
import { ResilientImage } from './ResilientImage';

export type ActiveDrawer =
  | null
  | { type: 'pricing' }
  | { type: 'contact'; preselectedService?: string }
  | { type: 'project'; projectIndex: number };

interface DrawersProps {
  activeDrawer: ActiveDrawer;
  onClose: () => void;
  onSwitchDrawer: (drawer: ActiveDrawer) => void;
  onAnimateProjectFrame: (imageUrl: string, projectTitle: string) => void;
}

export function Drawers({
  activeDrawer,
  onClose,
  onSwitchDrawer,
  onAnimateProjectFrame,
}: DrawersProps) {
  useEffect(() => {
    if (!activeDrawer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDrawer, onClose]);

  return (
    <AnimatePresence>
      {activeDrawer ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={
              activeDrawer.type === 'pricing'
                ? 'Pricing & Engagement Tiers'
                : activeDrawer.type === 'contact'
                  ? 'Contact Sarthak'
                  : 'Project Preview'
            }
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 h-full w-full ${
              activeDrawer.type === 'project' ? 'max-w-3xl' : 'max-w-xl'
            } bg-[#0C0C0C] border-l border-[#D7E2EA]/20 text-[#D7E2EA] overflow-y-auto p-6 sm:p-8 md:p-10 flex flex-col`}
          >
            <div className="flex items-center justify-between pb-6 border-b border-[#D7E2EA]/15">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium">
                {activeDrawer.type === 'pricing'
                  ? 'Engagement Scopes'
                  : activeDrawer.type === 'contact'
                    ? 'Start a Project'
                    : 'Project Case Study'}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="w-11 h-11 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeDrawer.type === 'pricing' ? (
              <PricingDrawerBody
                onSelectTier={(tierName) =>
                  onSwitchDrawer({ type: 'contact', preselectedService: tierName })
                }
              />
            ) : null}

            {activeDrawer.type === 'contact' ? (
              <ContactDrawerBody
                preselectedService={activeDrawer.preselectedService}
                onDone={onClose}
              />
            ) : null}

            {activeDrawer.type === 'project' ? (
              <ProjectPreviewDrawerBody
                projectIndex={activeDrawer.projectIndex}
                onInquire={(projectName) =>
                  onSwitchDrawer({
                    type: 'contact',
                    preselectedService: `Similar to ${projectName}`,
                  })
                }
                onAnimateFrame={onAnimateProjectFrame}
              />
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function PricingDrawerBody({ onSelectTier }: { onSelectTier: (tierName: string) => void }) {
  return (
    <div className="py-6 flex flex-col gap-6">
      <div>
        <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
          Transparent Pricing
        </h3>
        <p className="mt-2 text-sm sm:text-base font-light text-[#D7E2EA]/70 leading-relaxed">
          Fixed-scope engagements tailored for founders, creative teams, and product launches.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.number}
            className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121215] p-5 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <span className="text-xs text-[#D7E2EA]/50 font-medium tabular-nums">
                  {tier.number} · {tier.timeline}
                </span>
                <h4 className="text-xl font-semibold uppercase tracking-wide text-[#D7E2EA] mt-0.5">
                  {tier.name}
                </h4>
              </div>
              <span className="text-2xl sm:text-3xl font-black tabular-nums text-[#D7E2EA]">
                {tier.price}
              </span>
            </div>

            <p className="text-sm font-light text-[#D7E2EA]/70 leading-relaxed">{tier.summary}</p>

            <ul className="flex flex-col gap-2 text-xs sm:text-sm text-[#D7E2EA]/85 border-t border-[#D7E2EA]/10 pt-3.5">
              {tier.includes.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#BBCCD7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onSelectTier(tier.name)}
              className="mt-1 w-full rounded-full border border-[#D7E2EA] py-2.5 px-5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Book This Scope</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactDrawerBody({
  preselectedService,
  onDone,
}: {
  preselectedService?: string;
  onDone: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].name);
  const [budget, setBudget] = useState('$3,000 – $6,000');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceId: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sarthakmshr12@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, service, budget, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send inquiry.');
      }

      setReceipt({ referenceId: data.referenceId });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="py-12 flex flex-col items-start gap-6">
        <div className="w-12 h-12 rounded-full bg-[#D7E2EA] text-[#0C0C0C] flex items-center justify-center">
          <Check className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
            Inquiry Received · {receipt.referenceId}
          </span>
          <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mt-1">
            Brief Locked In
          </h3>
          <p className="mt-3 text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
            Thanks, {name}. Sarthak will review your {service} scope and follow up at {email}{' '}
            within 24 hours.
          </p>
        </div>
        <button
          type="button"
          onClick={onDone}
          className="rounded-full border border-[#D7E2EA] px-7 py-3 text-xs uppercase tracking-widest font-medium hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors cursor-pointer"
        >
          Back to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="py-6 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
            Let&rsquo;s Build
          </h3>
          <p className="mt-1.5 text-sm font-light text-[#D7E2EA]/70">
            Share your timeline and vision for 3D, motion, or web design.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 text-xs text-[#D7E2EA]/75 hover:text-white border border-[#D7E2EA]/20 rounded-full px-3.5 py-1.5 cursor-pointer self-start shrink-0"
        >
          {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedEmail ? 'Email Copied' : 'sarthakmshr12@gmail.com'}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@studio.co"
            className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-service"
              className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
            >
              Scope / Service
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] focus:border-[#D7E2EA] focus:outline-none"
            >
              {SERVICES.map((s) => (
                <option key={s.number} value={s.name}>
                  {s.name}
                </option>
              ))}
              {PRICING_TIERS.map((t) => (
                <option key={t.number} value={t.name}>
                  {t.name} ({t.price})
                </option>
              ))}
              {preselectedService &&
              !SERVICES.some((s) => s.name === preselectedService) &&
              !PRICING_TIERS.some((t) => t.name === preselectedService) ? (
                <option value={preselectedService}>{preselectedService}</option>
              ) : null}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-budget"
              className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
            >
              Estimated Budget
            </label>
            <select
              id="contact-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] focus:border-[#D7E2EA] focus:outline-none"
            >
              <option value="$1,500 – $3,000">$1,500 – $3,000</option>
              <option value="$3,000 – $6,000">$3,000 – $6,000</option>
              <option value="$6,000 – $12,000+">$6,000 – $12,000+</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-brief"
            className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
          >
            Project Brief
          </label>
          <textarea
            id="contact-brief"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about the product, desired 3D style, deliverables, and launch window..."
            className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none resize-none"
          />
        </div>

        {error ? (
          <p role="alert" className="text-xs text-rose-400">
            {error}
          </p>
        ) : null}

        <div className="pt-2">
          <ContactButton
            type="submit"
            disabled={submitting}
            label={submitting ? 'Sending...' : 'Send Project Brief'}
            className="w-full flex items-center justify-center gap-2"
          />
        </div>
      </form>
    </div>
  );
}

function ProjectPreviewDrawerBody({
  projectIndex,
  onInquire,
  onAnimateFrame,
}: {
  projectIndex: number;
  onInquire: (projectName: string) => void;
  onAnimateFrame: (imageUrl: string, projectTitle: string) => void;
}) {
  const project = PROJECTS[projectIndex] ?? PROJECTS[0];
  const allFrames = [project.col2Image, project.col1Images[0], project.col1Images[1]];
  const [selectedFrame, setSelectedFrame] = useState(0);
  const [loadingMotionHandoff, setLoadingMotionHandoff] = useState(false);

  useEffect(() => {
    setSelectedFrame(0);
  }, [projectIndex]);

  const activeImageUrl = allFrames[selectedFrame] ?? project.col2Image;

  const handleAnimateCurrentFrame = async () => {
    setLoadingMotionHandoff(true);
    try {
      await onAnimateFrame(activeImageUrl, project.name);
    } finally {
      setLoadingMotionHandoff(false);
    }
  };

  return (
    <div className="py-6 flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          <span className="tabular-nums">{project.number}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{project.year}</span>
        </div>
        <h3 className="hero-heading text-3xl sm:text-5xl font-black uppercase tracking-tight mt-1">
          {project.name}
        </h3>
        <p className="mt-3 text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
          {project.summary}
        </p>
      </div>

      <div className="rounded-3xl overflow-hidden border border-[#D7E2EA]/20 bg-[#121215]">
        <ResilientImage
          src={activeImageUrl}
          alt={`${project.name} render frame ${selectedFrame + 1}`}
          fallbackTitle={project.name}
          className="w-full h-[280px] sm:h-[380px] object-cover"
          containerClassName="w-full h-[280px] sm:h-[380px]"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {allFrames.map((frameUrl, idx) => (
          <button
            key={frameUrl}
            type="button"
            onClick={() => setSelectedFrame(idx)}
            className={`rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
              selectedFrame === idx
                ? 'border-[#D7E2EA] opacity-100'
                : 'border-transparent opacity-55 hover:opacity-85'
            }`}
          >
            <ResilientImage
              src={frameUrl}
              alt={`${project.name} thumbnail ${idx + 1}`}
              className="w-full h-20 sm:h-24 object-cover"
              containerClassName="w-full h-20 sm:h-24"
            />
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#D7E2EA]/15 py-5">
        <div>
          <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
            Deliverables
          </span>
          <ul className="flex flex-col gap-1.5 text-sm text-[#D7E2EA]/85">
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
            Pipeline & Stack
          </span>
          <p className="text-sm text-[#D7E2EA]/85">{project.tools.join(' · ')}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="button"
          onClick={handleAnimateCurrentFrame}
          disabled={loadingMotionHandoff}
          className="flex-1 rounded-full border border-[#D7E2EA]/40 py-3.5 px-6 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loadingMotionHandoff ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Film className="w-4 h-4" />
          )}
          <span>Animate Frame in AI Studio</span>
        </button>

        <ContactButton
          label="Commission Similar"
          onClick={() => onInquire(project.name)}
          className="flex-1 text-center"
        />
      </div>
    </div>
  );
}
