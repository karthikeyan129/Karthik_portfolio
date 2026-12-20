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

const Contact = () => {
  const form = useRef();
  const [statusMessage, setStatusMessage] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_am8j33r',
      'template_j34qukh',
      form.current,
      '-x1tNkY6bAExX9pVE'
    ).then(
      () => {
        setStatusMessage('✅ Thanks! Your message has been sent.');
        form.current.reset();
      },
      () => {
        setStatusMessage('❌ Something went wrong. Please try again.');
      }
    );
  };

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
                <a href="https://github.com/karthikeyan129" target="_blank" rel="noreferrer">
                  <FaGithub size={28} className="hover:text-neon transition" />
                </a>
                <a href="https://www.linkedin.com/in/karthi-keyan007" target="_blank" rel="noreferrer">
                  <FaLinkedin size={28} className="hover:text-neon transition" />
                </a>
                <a href="https://www.instagram.com/cxndy.boi" target="_blank" rel="noreferrer">
                  <FaInstagram size={28} className="hover:text-neon transition" />
                </a>
                <a href="mailto:karthikeyansrikar2@gmail.com">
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
              className="flex flex-col gap-4 glass-card p-6 md:p-8 border border-white/5"
            >
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
                className="p-4 bg-dark/50 border border-gray-700/50 rounded-md text-white focus:outline-none focus:border-neon"
              />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="p-4 bg-dark/50 border border-gray-700/50 rounded-md text-white focus:outline-none focus:border-neon"
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Enter your message"
                required
                className="p-4 bg-dark/50 border border-gray-700/50 rounded-md text-white resize-none focus:outline-none focus:border-neon"
              ></textarea>

              <input type="hidden" name="time" value={new Date().toLocaleString()} />

              <button className="btn-primary w-full font-bold tracking-wider flex items-center justify-center gap-2">
                SEND MESSAGE
                <FaExternalLinkAlt size={12} />
              </button>

              {statusMessage && (
                <p className="text-sm font-medium text-neon text-center">
                  {statusMessage}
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