import { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiCopy, FiCheck, FiArrowUpRight, FiSend } from 'react-icons/fi';
import SectionHeader from './ui/SectionHeader';
import { sound } from '../utils/audio';
import { personalInfo } from '../data/projects';
import { fadeUpVariants, VIEWPORT_ONCE, tactileProps, TIMING } from '../utils/motion';

export default function Contact() {
  const reduced = useReducedMotion();
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Software Engineering / Full-Time',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    sound.playSuccess();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    sound.playClick();
    setSubmitting(true);
    setSubmissionStatus(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            user_name: formData.name,
            user_email: formData.email,
            subject: formData.topic,
            message: formData.message,
          },
          publicKey
        );
        sound.playSuccess();
        setSubmissionStatus('success');
        setFormData({ name: '', email: '', topic: 'Software Engineering / Full-Time', message: '' });
      } catch (err) {
        console.error('EmailJS submission error:', err);
        setSubmissionStatus('error');
      } finally {
        setSubmitting(false);
      }
    } else {
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.topic} - ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}`
      );
      sound.playSuccess();
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      setSubmitting(false);
      setSubmissionStatus('opened_client');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24 border-t border-[var(--fg-line)]"
    >
      <SectionHeader
        tag="// 06. Direct Communication"
        title="Initiate a Conversation"
        accentWord="Conversation"
        headingId="contact-heading"
        subtitle="Available for software engineering internships, full-time roles, and collaborative systems engineering."
      />

      {/* Cinematic Closing Composition */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
        <motion.div
          variants={fadeUpVariants(reduced, 16)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="lg:col-span-5 flex flex-col justify-between gap-8 py-2"
        >
          <div className="space-y-6">
            <p className="font-sans font-light text-lg sm:text-xl text-[var(--fg)] leading-relaxed">
              Building something that demands deterministic rigor, clean architecture, or thoughtful systems tooling? Let’s talk.
            </p>

            <div className="space-y-2 pt-4 border-t border-[var(--fg-line)]">
              <span className="font-mono text-[10px] text-[var(--accent-cyan)] uppercase tracking-wider block">
                Direct Inbox
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-mono text-sm sm:text-base text-[var(--fg)] hover:text-[var(--accent-cyan)] transition-colors"
                >
                  {personalInfo.email}
                </a>
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  {...tactileProps(reduced)}
                  className="px-3 py-1 rounded-full border border-[var(--fg-line)] bg-[rgba(14,23,34,0.48)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--accent-cyan)] transition-colors flex items-center gap-1.5"
                  aria-label="Copy email address"
                >
                  {copied ? <FiCheck className="text-[var(--status-active)]" size={12} /> : <FiCopy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </motion.button>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--fg-line)] space-y-1.5">
              <span className="font-mono text-[10px] text-[var(--fg-dim)] uppercase tracking-wider block">
                Location &amp; Availability
              </span>
              <p className="font-sans font-light text-sm text-[var(--fg-muted)] leading-relaxed">
                Based in <span className="text-[var(--fg)] font-normal">Pune, India</span> (IST / UTC+5:30). {personalInfo.availability}.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--fg-line)] flex items-center gap-5 font-mono text-xs text-[var(--fg-muted)]">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="hover:text-[var(--accent-cyan)] transition-colors inline-flex items-center gap-1"
            >
              GitHub <FiArrowUpRight size={12} />
            </a>
            <span className="text-[var(--fg-dim)]">·</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="hover:text-[var(--accent-cyan)] transition-colors inline-flex items-center gap-1"
            >
              LinkedIn <FiArrowUpRight size={12} />
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpVariants(reduced, 16, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="lg:col-span-7"
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="h-full rounded-2xl glass-dark p-6 sm:p-8 space-y-5"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="font-mono text-xs text-[var(--fg-dim)] block">
                  Name / Organization <span className="text-[var(--accent-cyan)]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Maya Chen, Engineering Lead"
                  className="w-full rounded-xl border border-[var(--fg-line)] bg-[rgba(8,13,20,0.58)] px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[var(--fg)] outline-none focus:border-[var(--accent-cyan)] transition-colors placeholder:text-[var(--fg-dim)]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="font-mono text-xs text-[var(--fg-dim)] block">
                  Email Address <span className="text-[var(--accent-cyan)]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. maya@company.com"
                  className="w-full rounded-xl border border-[var(--fg-line)] bg-[rgba(8,13,20,0.58)] px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[var(--fg)] outline-none focus:border-[var(--accent-cyan)] transition-colors placeholder:text-[var(--fg-dim)]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="font-mono text-xs text-[var(--fg-dim)] block">
                Inquiry Focus
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                className="w-full rounded-xl border border-[var(--fg-line)] bg-[rgba(8,13,20,0.78)] px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[var(--fg)] outline-none focus:border-[var(--accent-cyan)] transition-colors"
              >
                <option value="Software Engineering / Full-Time">Software Engineering Internship / Role</option>
                <option value="Full-Stack / Cloud Architecture">Full-Stack / Cloud Architecture Build</option>
                <option value="Systems / Compilers / Tooling">Systems, Compilers &amp; Developer Tooling</option>
                <option value="Other Engineering Topic">Other Technical Inquiry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="font-mono text-xs text-[var(--fg-dim)] block">
                Message &amp; Context <span className="text-[var(--accent-cyan)]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Briefly describe the role, technical requirements, or system you are building..."
                className="w-full rounded-xl border border-[var(--fg-line)] bg-[rgba(8,13,20,0.58)] px-3.5 py-2.5 font-sans text-xs sm:text-sm text-[var(--fg)] outline-none focus:border-[var(--accent-cyan)] transition-colors placeholder:text-[var(--fg-dim)] leading-relaxed"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <motion.button
                type="submit"
                disabled={submitting}
                {...tactileProps(reduced)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--fg)] px-6 py-2.5 font-sans text-xs font-medium text-[var(--bg)] hover:bg-white shadow-[var(--shadow-sm)] transition-colors disabled:opacity-50"
              >
                {submitting ? (
                  <span>Dispatching...</span>
                ) : (
                  <>
                    <FiSend size={13} />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>

              <span className="font-mono text-[11px] text-[var(--fg-dim)]">
                Dispatches directly to {personalInfo.email}
              </span>
            </div>

            <AnimatePresence>
              {submissionStatus === 'success' && (
                <motion.div
                  role="status"
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0.01 : TIMING.micro }}
                  className="p-3 rounded-xl bg-[var(--status-active-bg)] border border-[var(--status-active)]/30 font-mono text-xs text-[var(--status-active)]"
                >
                  Message sent successfully. I will get back to you shortly.
                </motion.div>
              )}

              {submissionStatus === 'opened_client' && (
                <motion.div
                  role="status"
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0.01 : TIMING.micro }}
                  className="p-3 rounded-xl bg-[var(--status-active-bg)] border border-[var(--status-active)]/30 font-mono text-xs text-[var(--status-active)]"
                >
                  Mail client opened with your formatted message.
                </motion.div>
              )}

              {submissionStatus === 'error' && (
                <motion.div
                  role="alert"
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0.01 : TIMING.micro }}
                  className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 font-mono text-xs text-red-300"
                >
                  Service delivery timed out. Please send an email directly to{' '}
                  <a href={`mailto:${personalInfo.email}`} className="underline">
                    {personalInfo.email}
                  </a>
                  .
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
