import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { PROFILE_LINKS, PROJECTS, SELECTED_WORK } from '../data/portfolio';
import { ContactButton } from './Buttons';
import { ResilientImage } from './ResilientImage';

export type ActiveDrawer =
  | null
  | { type: 'contact'; preselectedTopic?: string }
  | { type: 'project'; projectIndex: number }
  | { type: 'work'; workIndex: number };

interface DrawersProps {
  activeDrawer: ActiveDrawer;
  onClose: () => void;
  onSwitchDrawer: (drawer: ActiveDrawer) => void;
}

export function Drawers({ activeDrawer, onClose, onSwitchDrawer }: DrawersProps) {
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

  const drawerLabel =
    activeDrawer?.type === 'contact'
      ? 'Contact Sarthak Suman Mishra'
      : activeDrawer?.type === 'work'
        ? 'Selected Work Details'
        : 'Project Case Study';

  const headerTag =
    activeDrawer?.type === 'contact'
      ? 'Direct Contact'
      : activeDrawer?.type === 'work'
        ? 'Selected Work'
        : 'Engineering Project';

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
            aria-label={drawerLabel}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 h-full w-full ${
              activeDrawer.type === 'contact' ? 'max-w-xl' : 'max-w-3xl'
            } bg-[#0C0C0C] border-l border-[#D7E2EA]/20 text-[#D7E2EA] overflow-y-auto overscroll-contain p-5 sm:p-8 md:p-10 flex flex-col`}
          >
            <div className="flex items-center justify-between pb-6 border-b border-[#D7E2EA]/15">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium">
                {headerTag}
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

            {activeDrawer.type === 'contact' ? (
              <ContactDrawerBody
                preselectedTopic={activeDrawer.preselectedTopic}
                onDone={onClose}
              />
            ) : null}

            {activeDrawer.type === 'project' ? (
              <ProjectPreviewDrawerBody
                projectIndex={activeDrawer.projectIndex}
                onDiscuss={(projectName) =>
                  onSwitchDrawer({
                    type: 'contact',
                    preselectedTopic: `Regarding ${projectName}`,
                  })
                }
              />
            ) : null}

            {activeDrawer.type === 'work' ? (
              <WorkPreviewDrawerBody
                workIndex={activeDrawer.workIndex}
                onDiscuss={(workName) =>
                  onSwitchDrawer({
                    type: 'contact',
                    preselectedTopic: `Regarding ${workName}`,
                  })
                }
              />
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function ContactDrawerBody({
  preselectedTopic,
  onDone,
}: {
  preselectedTopic?: string;
  onDone: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(preselectedTopic ? `${preselectedTopic}: ` : '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceId: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setMessage(`${preselectedTopic}\n\n`);
    }
  }, [preselectedTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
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
        body: JSON.stringify({ name, email, message }),
      });

      let data: { error?: string; referenceId?: string } = {};
      try {
        data = await res.json();
      } catch {
        // Non-JSON response fallback handled below
      }

      if (!res.ok || !data.referenceId) {
        throw new Error(data.error || 'Could not send message. Please try again.');
      }

      setReceipt({ referenceId: data.referenceId });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send message.');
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
            Message Sent · {receipt.referenceId}
          </span>
          <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mt-1">
            Thank You, {name}
          </h3>
          <p className="mt-3 text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
            Your message has been sent ({receipt.referenceId}). For urgent follow-ups, you can also
            reach me directly via{' '}
            <a
              href={`mailto:${PROFILE_LINKS.email}`}
              className="text-[#D7E2EA] underline underline-offset-4"
            >
              {PROFILE_LINKS.email}
            </a>
            .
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
      <div>
        <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
          Let&rsquo;s Connect
        </h3>
        <p className="mt-2 text-sm font-light text-[#D7E2EA]/70 leading-relaxed">
          Open to software engineering internships, AI/ML collaborations, and full-stack product
          opportunities.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-xs text-[#D7E2EA]/85 hover:text-white border border-[#D7E2EA]/25 rounded-full px-3.5 py-1.5 cursor-pointer"
          >
            {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedEmail ? 'Email Copied' : PROFILE_LINKS.email}</span>
          </button>

          <a
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#D7E2EA]/85 hover:text-white border border-[#D7E2EA]/25 rounded-full px-3.5 py-1.5"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#D7E2EA]/85 hover:text-white border border-[#D7E2EA]/25 rounded-full px-3.5 py-1.5"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#121215] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1.5"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share what you're building or how we can collaborate..."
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
            label={submitting ? 'Sending...' : 'Send Message'}
            className="w-full flex items-center justify-center gap-2"
          />
        </div>
      </form>
    </div>
  );
}

function ProjectPreviewDrawerBody({
  projectIndex,
  onDiscuss,
}: {
  projectIndex: number;
  onDiscuss: (projectName: string) => void;
}) {
  const project = PROJECTS[projectIndex] ?? PROJECTS[0];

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
        <h3 className="hero-heading text-2xl sm:text-4xl font-black uppercase tracking-tight mt-1">
          {project.name}
        </h3>
        <p className="mt-3 text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed">
          {project.summary}
        </p>
      </div>

      {project.metrics && project.metrics.length > 0 ? (
        <div className="grid grid-cols-2 gap-4">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121215] p-4">
              <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                {metric.label}
              </span>
              <span className="block text-2xl sm:text-3xl font-black tabular-nums text-[#D7E2EA] mt-1">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}

      <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121215] p-5">
        <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2.5">
          Technologies
        </span>
        <p className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA]/85 leading-relaxed">
          {project.technologies.join(' · ')}
        </p>
      </div>

      <div className="border-y border-[#D7E2EA]/15 py-5">
        <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-3">
          Verified Implementation
        </span>
        <ul className="space-y-2 text-sm text-[#D7E2EA]/85 leading-relaxed font-light">
          {project.implementation.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="text-[#BBCCD7] shrink-0" aria-hidden="true">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {project.githubUrl || project.demoUrl ? (
        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#D7E2EA]/30 px-6 py-2.5 text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors inline-flex items-center gap-1.5"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : null}
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#D7E2EA]/30 px-6 py-2.5 text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors inline-flex items-center gap-1.5"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="pt-1">
        <ContactButton
          label="Discuss This Project"
          onClick={() => onDiscuss(project.name)}
          className="w-full text-center"
        />
      </div>
    </div>
  );
}

function WorkPreviewDrawerBody({
  workIndex,
  onDiscuss,
}: {
  workIndex: number;
  onDiscuss: (workName: string) => void;
}) {
  const work = SELECTED_WORK[workIndex] ?? SELECTED_WORK[0];
  const [selectedShotIndex, setSelectedShotIndex] = useState(0);

  useEffect(() => {
    setSelectedShotIndex(0);
  }, [workIndex]);

  const activeShot = work.screenshots[selectedShotIndex] ?? work.screenshots[0];

  return (
    <div className="py-6 flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          <span className="tabular-nums">{work.number}</span>
          <span aria-hidden="true">·</span>
          <span>{work.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{work.year}</span>
        </div>
        <h3 className="hero-heading text-2xl sm:text-4xl font-black uppercase tracking-tight mt-1">
          {work.name}
        </h3>
        <p className="mt-3 text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed">
          {work.description}
        </p>
      </div>

      <div className="rounded-3xl overflow-hidden border border-[#D7E2EA]/20 bg-[#121215]">
        <div className="w-full aspect-[21/9] min-h-[145px] sm:min-h-[260px] bg-[#0C0C0C] overflow-hidden">
          <ResilientImage
            src={activeShot.src}
            alt={activeShot.alt}
            fallbackTitle={activeShot.caption}
            className="w-full h-full object-cover object-top"
            containerClassName="w-full h-full"
          />
        </div>
        <div className="px-5 py-4 border-t border-[#D7E2EA]/10 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-widest text-[#D7E2EA]/55">
            <span>{activeShot.label}</span>
            {work.screenshots.length > 1 ? (
              <span className="tabular-nums">
                {selectedShotIndex + 1} / {work.screenshots.length}
              </span>
            ) : null}
          </div>
          <p className="text-sm sm:text-base font-semibold uppercase tracking-wide text-[#D7E2EA]">
            {activeShot.caption}
          </p>
          <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/70 leading-relaxed">
            {activeShot.detail}
          </p>
        </div>
      </div>

      {work.screenshots.length > 1 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {work.screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setSelectedShotIndex(idx)}
              className={`rounded-2xl border-2 overflow-hidden text-left transition-all cursor-pointer bg-[#121215] ${
                selectedShotIndex === idx
                  ? 'border-[#D7E2EA] opacity-100'
                  : 'border-[#D7E2EA]/15 opacity-65 hover:opacity-95'
              }`}
            >
              <div className="w-full aspect-[21/9] bg-[#0C0C0C] overflow-hidden">
                <ResilientImage
                  src={shot.src}
                  alt={shot.alt}
                  fallbackTitle={shot.label}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                  containerClassName="w-full h-full"
                />
              </div>
              <span className="block px-3 py-2 text-[11px] uppercase tracking-wider text-[#D7E2EA] font-medium truncate">
                {shot.label}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121215] p-5">
        <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
          Technology Stack
        </span>
        <p className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA]/85 leading-relaxed">
          {work.technologies.join(' · ')}
        </p>
      </div>

      {work.highlights.length > 0 ? (
        <div className="border-y border-[#D7E2EA]/15 py-5">
          <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-3">
            Workflow &amp; Architecture
          </span>
          <ul className="space-y-2 text-sm text-[#D7E2EA]/85 leading-relaxed font-light">
            {work.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5">
                <span className="text-[#BBCCD7] shrink-0" aria-hidden="true">
                  —
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {work.liveUrl || work.githubUrl ? (
        <div className="flex flex-wrap items-center gap-3">
          {work.liveUrl ? (
            <a
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#D7E2EA]/30 px-6 py-2.5 text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors inline-flex items-center gap-1.5"
            >
              <span>Open Live Site</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : null}
          {work.githubUrl ? (
            <a
              href={work.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#D7E2EA]/30 px-6 py-2.5 text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors inline-flex items-center gap-1.5"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="pt-1">
        <ContactButton
          label="Discuss Similar Work"
          onClick={() => onDiscuss(work.name)}
          className="w-full text-center"
        />
      </div>
    </div>
  );
}
