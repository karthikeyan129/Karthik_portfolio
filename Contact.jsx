import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaExternalLinkAlt
} from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { getAppConfig, isEmailJsConfigured } from '../config';
import { validateContactForm } from '../lib/contactValidation';
import { logger } from '../lib/logger';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const formEl = form.current;
    if (!formEl) return;

    const formData = new FormData(formEl);
    const values = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      company: String(formData.get('company') || '').trim(),
      time: String(formData.get('time') || new Date().toLocaleString()),
    };

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields and try again.',
      });
      return;
    }

    // Honeypot field: humans never see or fill this. Silently drop bot submissions.
    if (values.company) {
      setStatus({ type: 'success', message: '✅ Thanks! Your message has been sent.' });
      formEl.reset();
      return;
    }

    const config = getAppConfig();
    if (!isEmailJsConfigured(config)) {
      logger.warn('contact-form-not-configured');
      setStatus({
        type: 'error',
        message: '❌ Contact form is temporarily unavailable. Please email me directly.',
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: 'idle', message: '' });

    try {
      await emailjs.send(
        config.emailjs.serviceId,
        config.emailjs.templateId,
        {
          name: values.name,
          email: values.email,
          message: values.message,
          time: values.time,
        },
        { publicKey: config.emailjs.publicKey },
      );
      setStatus({ type: 'success', message: '✅ Thanks! Your message has been sent.' });
      formEl.reset();
      logger.info('contact-form-submitted');
    } catch (error) {
      logger.error('contact-form-failed', { error });
      setStatus({ type: 'error', message: '❌ Something went wrong. Please try again.' });
    } finally {
      setIsSending(false);
    }
  };

  const fieldClass =
    'p-4 bg-dark/50 border border-gray-700/50 rounded-md text-white focus:outline-none focus:border-neon';

  return (
    <div
      name="contact"
      className="w-full min-h-screen bg-dark text-textPrimary py-20 overflow-y-auto"
    >
      <div className="flex flex-col p-4 justify-center max-w-screen-lg mx-auto">

        {/* Heading */}
        <div className="pb-8 text-center md:text-left">
          <h2 className="text-4xl font-bold font-display inline border-b-2 border-neon text-white">
            Contact
          </h2>
          <p className="py-6 text-textSecondary font-light">
            Submit the form below to get in touch with me
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start justify-center">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-1/2"
          >
            <div className="glass-card p-6 md:p-8 border border-white/5 relative overflow-hidden">
              <h3 className="text-3xl font-bold mb-4 text-white font-display">
                Let’s <span className="text-neon">Connect</span>
              </h3>

              <p className="text-textSecondary mb-6 font-light">
                I’m currently open to freelance projects and job opportunities.
                Whether you have a question or just want to say hi, I’ll try my best
                to get back to you!
              </p>

              <div className="flex flex-col gap-4 text-gray-300 mb-6 font-light">
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-neon" />
                  <span>karthikeyansrikar2@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-neon" />
                  <span>+91 6384821597</span>
                </div>
              </div>

              <div className="flex gap-6 justify-center md:justify-start">
                <a href="https://github.com/karthikeyan129" target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <FaGithub size={28} className="hover:text-neon transition" />
                </a>
                <a href="https://www.linkedin.com/in/karthi-keyan007" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <FaLinkedin size={28} className="hover:text-neon transition" />
                </a>
                <a href="https://www.instagram.com/cxndy.boi" target="_blank" rel="noreferrer" aria-label="Instagram profile">
                  <FaInstagram size={28} className="hover:text-neon transition" />
                </a>
                <a href="mailto:karthikeyansrikar2@gmail.com" aria-label="Send email">
                  <FaEnvelope size={28} className="hover:text-neon transition" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-1/2"
          >
            <form
              ref={form}
              onSubmit={sendEmail}
              noValidate
              className="flex flex-col gap-4 glass-card p-6 md:p-8 border border-white/5 relative"
              aria-label="Contact form"
            >
              {/* Honeypot for bots - hidden from humans and assistive tech */}
              <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  maxLength={80}
                  autoComplete="name"
                  aria-label="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={fieldClass}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  aria-label="Your email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={fieldClass}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Enter your message"
                  required
                  minLength={10}
                  maxLength={2000}
                  aria-label="Your message"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${fieldClass} resize-none`}
                ></textarea>
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <input type="hidden" name="time" value={new Date().toLocaleString()} />

              <button
                type="submit"
                disabled={isSending}
                className="btn-primary w-full font-bold tracking-wider flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSending ? 'SENDING...' : 'SEND MESSAGE'}
                <FaExternalLinkAlt size={12} />
              </button>

              {status.message && (
                <p
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`text-sm font-medium text-center ${
                    status.type === 'error' ? 'text-red-400' : 'text-neon'
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
