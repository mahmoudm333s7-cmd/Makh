import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, Linkedin, Github, Globe, FolderOpen } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { sec } from '../utils/motion';

const getSocialIcon = (platform = '') => {
  if (/linkedin/i.test(platform)) return <Linkedin size={17} aria-hidden="true" />;
  if (/github/i.test(platform)) return <Github size={17} aria-hidden="true" />;
  if (/repo/i.test(platform)) return <FolderOpen size={17} aria-hidden="true" />;
  return <Globe size={17} aria-hidden="true" />;
};

const ContactSection = ({ data, lang }) => {
  const [formStatus, setFormStatus] = useState('idle');
  const [nextSubmissionAt, setNextSubmissionAt] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.contact.academicEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: leave mailto link clickable.
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Date.now() < nextSubmissionAt) {
      setFormStatus('cooldown');
      return;
    }

    setFormStatus('submitting');
    const formData = new FormData(e.target);

    if (formData.get('_gotcha')) {
      setFormStatus('success');
      e.target.reset();
      return;
    }

    try {
      const response = await fetch('https://formspree.io/f/xojyrkvd', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormStatus('success');
        setNextSubmissionAt(Date.now() + 60_000);
        e.target.reset();
        window.setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <motion.section
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={sec}
      className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full"
    >
      <div className="glass-panel p-6 sm:p-8 md:p-11 border-teal-theme relative overflow-hidden">
        <div className="absolute -top-24 -end-24 w-48 h-48 bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />

        <SectionHeader title={data.contact.title} accent="teal" lang={lang} />

        {/* Email with one-click copy */}
        <div className="flex flex-wrap items-center gap-3 mb-5 relative z-10">
          <a
            href={`mailto:${data.contact.academicEmail}`}
            className="inline-flex items-center gap-2 min-h-10 accent-sky hover:accent-teal-text transition-colors font-mono text-xs sm:text-sm break-all"
          >
            <Mail size={16} className="accent-sky shrink-0" aria-hidden="true" />
            <span>{data.contact.academicEmail}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
            className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full pill-teal pill-teal-interactive text-xs font-bold transition-colors"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>
              {copied
                ? (lang === 'ar' ? 'تم النسخ' : 'Copied')
                : (lang === 'ar' ? 'نسخ' : 'Copy')}
            </span>
          </button>
        </div>

        {/* Social Links */}
        <div className="flex justify-start flex-wrap gap-3 mb-8 relative z-10">
          {data.contact.social.map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-11 pill-sky pill-sky-interactive px-4 rounded-full text-sm transition-all"
            >
              {getSocialIcon(s.platform)}
              <span>{s.platform}</span>
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <form className="space-y-5 relative z-10 print-hidden" onSubmit={handleSubmit} aria-busy={formStatus === 'submitting'}>
          {formStatus === 'submitting' && (
            <div role="status" aria-live="polite" className="alert-info px-4 py-3 rounded-lg text-center text-sm font-bold">
              {data.contact.form.sendingMsg}
            </div>
          )}
          {formStatus === 'success' && (
            <div role="status" aria-live="polite" className="alert-success px-4 py-3 rounded-lg text-center text-sm font-bold">
              {data.contact.form.successMsg}
            </div>
          )}
          {formStatus === 'error' && (
            <div role="alert" className="alert-error px-4 py-3 rounded-lg text-center text-sm font-bold">
              {data.contact.form.errorMsg}
            </div>
          )}
          {formStatus === 'cooldown' && (
            <div role="status" aria-live="polite" className="alert-info px-4 py-3 rounded-lg text-center text-sm font-bold">
              {lang === 'ar' ? 'يرجى الانتظار دقيقة قبل إرسال رسالة أخرى.' : 'Please wait one minute before sending another message.'}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium ink-secondary mb-2">
                {data.contact.form.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                maxLength={100}
                autoComplete="name"
                className="w-full surface-input rounded-lg px-4 py-3 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium ink-secondary mb-2">
                {data.contact.form.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                maxLength={254}
                autoComplete="email"
                className="w-full surface-input rounded-lg px-4 py-3 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium ink-secondary mb-2">
              {data.contact.form.msgLabel}
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              maxLength={4000}
              className="w-full surface-input rounded-lg px-4 py-3 transition-colors"
            />
          </div>

          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form-honeypot" />

          <button
            type="submit"
            disabled={formStatus === 'submitting'}
            className="w-auto px-8 py-3.5 btn-primary-teal font-bold rounded-full transition-all inline-flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            <Send className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
            <span>{data.contact.form.submit}</span>
          </button>
        </form>
      </div>
    </motion.section>
  );
};

export default ContactSection;
