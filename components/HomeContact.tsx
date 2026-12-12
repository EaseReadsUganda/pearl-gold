import React, { useRef, useState } from 'react';
import { CornerMarks, Reveal, SectionKicker, useParallax } from './ArchitecturalPrimitives';

const HomeContact: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxY = useParallax(sectionRef, 24);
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

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0D0D0D] text-white py-20 lg:py-28 overflow-hidden border-t border-white/10"
    >
      {/* Full-bleed Atmospheric Background Photograph with Subtle Parallax & Measured Scrim */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_fBVxmSbwcZrvjplWkBg0H67846rO3LifniLmxJeS-yaxKxwef9Z0WLlzEUQ-xVjrF4FbSfPHpqlFMMZD6bWY4A6w2VZ4qF-GSUJIUSf5TIRgrd9vq9fC3tvw3xVDQ7wcBvPIdDwJrB9pz8sBM33NI5WxBus_p6sFKsPhRK82E4itoRhQmgwRaCAsAzcr6yVc4of367JZrwiMYZk8AXXfqt617phrH2i_3j2gUm3P4NobfpXnIBiDqRdDAF2Zp-xWgINqec5GmN_M"
          alt="Molten gold refining backdrop"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.08)` }}
          className="w-full h-full object-cover object-center opacity-45 will-change-transform"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/75 to-[#0D0D0D]/80" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Headline, Details & Direct Support CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <SectionKicker label="Contact Us" tone="dark" className="mb-4" />
              <h2 className="font-display font-normal text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.03em] text-white mb-6 text-balance">
                Get in touch <br /> with us.
              </h2>
              <p className="font-mono text-xs leading-[1.85] tracking-[0.04em] uppercase text-white/75 max-w-md">
                Whether you&apos;re looking to source premium gold or have questions about our mining operations, our team is here to assist you.
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-6 border-t border-white/15">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                    Phone
                  </span>
                  <a
                    href="tel:+256772653789"
                    className="font-mono text-sm text-white hover:text-[#D5BE47] transition-colors tabular-nums"
                  >
                    +256 772 653 789
                  </a>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                    Email
                  </span>
                  <a
                    href="mailto:info@pearlgoldhub.com"
                    className="font-mono text-sm text-white hover:text-[#D5BE47] transition-colors"
                  >
                    info@pearlgoldhub.com
                  </a>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                    Location
                  </span>
                  <p className="font-mono text-xs uppercase tracking-[0.04em] text-white/80">
                    Plot 45, Mining District, Kampala, Uganda
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55 mb-3">
                  Prefer to speak directly with our team?
                </p>
                <a
                  href="tel:+256772653789"
                  className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/20 hover:border-[#D5BE47] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                  Contact Support
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: ELIOS Translucent Glassmorphic Form Panel with Underline Inputs */}
          <div className="lg:col-span-7 relative bg-white/[0.08] backdrop-blur-md border border-white/15 p-7 sm:p-10 lg:p-12">
            <CornerMarks tone="dark" />

            {formStatus === 'success' ? (
              <div className="text-center py-16">
                <div className="w-14 h-14 bg-[#D5BE47] text-[#111111] flex items-center justify-center mx-auto mb-6">
                  <i className="ph-bold ph-check text-2xl"></i>
                </div>
                <h3 className="font-display text-3xl font-normal text-white mb-3">
                  Message Sent!
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-white/75 mb-8 max-w-md mx-auto leading-relaxed">
                  Thank you for contacting Pearl Gold Hub. We&apos;ll get back to you shortly.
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
              <>
                <h3 className="font-mono text-base sm:text-lg font-medium uppercase tracking-[0.12em] text-white text-center mb-9">
                  Send Us a Message
                </h3>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  name="contact"
                  method="post"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                >
                  <input type="hidden" name="form-name" value="contact" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="home-first-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        First Name
                      </label>
                      <input
                        id="home-first-name"
                        name="first-name"
                        value={formData['first-name']}
                        onChange={handleChange}
                        required
                        type="text"
                        placeholder="John"
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-last-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Last Name
                      </label>
                      <input
                        id="home-last-name"
                        name="last-name"
                        value={formData['last-name']}
                        onChange={handleChange}
                        required
                        type="text"
                        placeholder="Doe"
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="home-email"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="home-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-phone"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="home-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="home-company"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id="home-company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        type="text"
                        placeholder="Your company (Optional)"
                        className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-subject"
                        className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="home-subject"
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
                  </div>

                  <div>
                    <label
                      htmlFor="home-message"
                      className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="home-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={3}
                      placeholder="How can we help you?"
                      className="w-full bg-transparent border-0 border-b border-white/25 px-0 py-2.5 text-sm text-white placeholder-white/35 focus:ring-0 focus:border-[#D5BE47] transition-colors resize-none"
                    ></textarea>
                  </div>

                  {formStatus === 'error' && (
                    <p className="font-mono text-xs text-red-400">
                      Something went wrong. Please try again later.
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      disabled={formStatus === 'sending'}
                      type="submit"
                      className={`w-full py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2.5 transition-colors cursor-pointer ${
                        formStatus === 'sending'
                          ? 'bg-white/20 text-white/60 cursor-not-allowed'
                          : 'bg-[#0D0D0D] hover:bg-[#D5BE47] text-white hover:text-[#111111] border border-white/15 hover:border-[#D5BE47]'
                      }`}
                    >
                      <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
                      {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default HomeContact;