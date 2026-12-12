import React, { useState } from 'react';
import { CornerMarks, SectionKicker } from './ArchitecturalPrimitives';

const ContactPage: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    'first-name': '',
    'last-name': '',
    company: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const encode = (data: Record<string, string>) => {
    return Object.keys(data)
      .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
      .join('&');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...formData }),
    })
      .then(() => setFormStatus('success'))
      .catch((error) => {
        console.error(error);
        setFormStatus('error');
      });
  };

  const socialChannels = [
    { icon: 'ph-facebook-logo', label: 'Facebook', url: 'https://facebook.com' },
    { icon: 'ph-twitter-logo', label: 'Twitter', url: 'https://twitter.com' },
    { icon: 'ph-linkedin-logo', label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: 'ph-instagram-logo', label: 'Instagram', url: 'https://instagram.com' },
  ];

  return (
    <>
      {/* Editorial Light Header */}
      <header className="bg-white dark:bg-[#121212] pt-28 lg:pt-36 pb-12 lg:pb-16 transition-colors duration-200 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <SectionKicker label="Get in Touch" tone="light" className="mb-5" />
              <h1 className="font-display font-normal text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.035em] text-[#111111] dark:text-white">
                Contact Us
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="font-mono text-xs leading-[1.85] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                Whether you&apos;re looking to source premium gold or have questions about our mining operations, our team is here to assist you 24/7.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Dark Atmospheric Contact Grid matching ELIOS Form Section */}
      <section className="relative bg-[#0D0D0D] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Molten Gold Background"
            className="w-full h-full object-cover opacity-30"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx8dbWM9ByCGQgvH2OcD5N8TVH7vy0jvZVK2Nlt-hTaIwkC2Fm0Xn21tY804XM7Ub2NhgX4deiT07p78liXjBVhZIud0EEK4erelApnjt1vgQeKIgAUllI-jnc62RPmD_WvZ5LZvGbddJ2TJNwR1oHKtqRQm6Ji9VE7GuyuCjC1GAL3Un-7EGqXE0XVDb94gCbvoKkIXW5yHD33Nb9Rg3kj64XQQ32RSVrPW6UHarHlHDyVnFyD3jhBmt2N5aRsBgoCkx2dUhjVZNO"
            fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/95 via-[#0D0D0D]/80 to-[#0D0D0D]/85" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-white mb-4">
                  Let&apos;s Start a Conversation
                </h2>
                <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-white/65">
                  Pearl Gold Hub is dedicated to providing transparent and efficient gold trading services. Reach out to us through any of the channels below.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-5 flex items-start gap-4">
                  <span className="w-10 h-10 bg-[#161616] border border-white/10 flex items-center justify-center shrink-0 text-[#D5BE47]">
                    <i className="ph-fill ph-map-pin text-lg"></i>
                  </span>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                      Headquarters
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.04em] text-white leading-relaxed">
                      Plot 45, Mining District, <br />
                      Kampala, Uganda
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <span className="w-10 h-10 bg-[#161616] border border-white/10 flex items-center justify-center shrink-0 text-[#D5BE47]">
                    <i className="ph-fill ph-phone-call text-lg"></i>
                  </span>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                      Phone Support · Mon-Fri from 8am to 6pm
                    </h3>
                    <a
                      className="font-mono text-sm text-white hover:text-[#D5BE47] transition-colors tabular-nums"
                      href="tel:+256772653789"
                    >
                      +256 772 653 789
                    </a>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <span className="w-10 h-10 bg-[#161616] border border-white/10 flex items-center justify-center shrink-0 text-[#D5BE47]">
                    <i className="ph-fill ph-envelope-simple text-lg"></i>
                  </span>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                      Email Us · We reply within 24 hours
                    </h3>
                    <a
                      className="font-mono text-sm text-white hover:text-[#D5BE47] transition-colors break-all"
                      href="mailto:info@pearlgoldhub.com"
                    >
                      info@pearlgoldhub.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-3">
                  Follow Us
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {socialChannels.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 bg-[#161616] border border-white/15 flex items-center justify-center text-white hover:bg-[#D5BE47] hover:border-[#D5BE47] hover:text-[#111111] transition-colors"
                    >
                      <i className={`ph-fill ${social.icon} text-lg`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Glassmorphic Form Column */}
            <div className="lg:col-span-7 relative bg-white/[0.08] backdrop-blur-md border border-white/15 p-7 sm:p-10 lg:p-12">
              <CornerMarks tone="dark" />
              <h3 className="font-mono text-base sm:text-lg font-medium uppercase tracking-[0.12em] text-white mb-9">
                Send a Message
              </h3>

              {formStatus === 'success' ? (
                <div className="py-12 text-center">
                  <div className="w-14 h-14 bg-[#D5BE47] text-[#111111] flex items-center justify-center mx-auto mb-6">
                    <i className="ph-bold ph-check text-2xl"></i>
                  </div>
                  <h4 className="font-display text-3xl font-normal text-white mb-3">
                    Message Sent!
                  </h4>
                  <p className="font-mono text-xs uppercase tracking-[0.05em] text-white/75 mb-8 max-w-md mx-auto leading-relaxed">
                    Thank you for contacting Pearl Gold Hub. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormStatus('idle');
                      setFormData({
                        'first-name': '',
                        'last-name': '',
                        company: '',
                        email: '',
                        phone: '',
                        subject: 'General Inquiry',
                        message: '',
                      });
                    }}
                    className="inline-flex items-center gap-2.5 bg-[#D5BE47] hover:bg-[#E2CC58] text-[#111111] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#111111]"></span>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-6"
                  onSubmit={handleSubmit}
                  name="contact"
                  method="post"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                >
                  <input type="hidden" name="form-name" value="contact" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="first-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        First Name <span className="text-[#D5BE47]">*</span>
                      </label>
                      <input
                        id="first-name"
                        name="first-name"
                        value={formData['first-name']}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                        placeholder="Enter your first name"
                        type="text"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="last-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Last Name <span className="text-[#D5BE47]">*</span>
                      </label>
                      <input
                        id="last-name"
                        name="last-name"
                        value={formData['last-name']}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                        placeholder="Enter your last name"
                        type="text"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                      placeholder="Your company or organization (Optional)"
                      type="text"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Email Address <span className="text-[#D5BE47]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                        placeholder="name@example.com"
                        type="email"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                        placeholder="+1 (555) 000-0000"
                        type="tel"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white focus:ring-0 focus:border-[#D5BE47] transition-colors cursor-pointer [&>option]:bg-[#161616] [&>option]:text-white"
                    >
                      <option>General Inquiry</option>
                      <option>Gold Purchasing</option>
                      <option>Mining Services</option>
                      <option>Partnership Proposal</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                    >
                      Your Message <span className="text-[#D5BE47]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors resize-none"
                      placeholder="How can we help you?"
                      rows={4}
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      disabled={formStatus === 'sending'}
                      className={`w-full py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2.5 transition-colors cursor-pointer ${
                        formStatus === 'sending'
                          ? 'bg-white/20 text-white/60 cursor-not-allowed'
                          : 'bg-[#0D0D0D] hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/15 hover:border-[#D5BE47]'
                      }`}
                      type="submit"
                    >
                      <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                      {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>

                  {formStatus === 'error' && (
                    <p className="font-mono text-xs text-red-400 text-center">
                      Something went wrong. Please try again later.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Map Section */}
      <section className="w-full h-[460px] bg-[#141414] relative border-t border-white/10">
        <div className="absolute inset-0 filter grayscale contrast-125">
          <iframe
            allowFullScreen
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255281.30296452248!2d32.4283897451381!3d0.31302868449962375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb79c3b0151f%3A0x67396f483c66f7f0!2sKampala%2C%20Uganda!5e0!3m2!1sen!2sus!4v1709928374823!5m2!1sen!2sus"
            style={{ border: 0 }}
            width="100%"
            title="Pearl Gold Hub Location"
          ></iframe>
        </div>

        <div className="absolute bottom-6 left-5 right-5 sm:right-auto sm:left-8 bg-[#0D0D0D] text-white p-6 border border-white/15 max-w-sm z-10">
          <CornerMarks tone="dark" offset="tight" />
          <SectionKicker label="Kampala HQ" tone="dark" className="mb-2" />
          <h4 className="font-display text-xl font-normal text-white mb-2">
            Visit Pearl Gold Hub
          </h4>
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-white/65 mb-5">
            Located in the heart of the business district.
          </p>
          <a
            className="inline-flex items-center gap-2.5 bg-[#D5BE47] hover:bg-[#E2CC58] text-[#111111] px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors"
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
          >
            <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#111111]"></span>
            Get Directions
          </a>
        </div>
      </section>
    </>
  );
};

export default ContactPage;