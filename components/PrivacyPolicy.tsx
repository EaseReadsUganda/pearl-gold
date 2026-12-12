import React from 'react';
import { SectionKicker } from './ArchitecturalPrimitives';

const PrivacyPolicy: React.FC = () => {
  return (
    <article className="pt-28 lg:pt-36 pb-20 lg:pb-28 bg-white dark:bg-[#121212] text-[#111111] dark:text-white min-h-screen transition-colors duration-200">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-12">
        <header className="pb-10 mb-12 border-b border-black/10 dark:border-white/10">
          <SectionKicker label="Legal" tone="light" className="mb-4" />
          <h1 className="font-display font-normal text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[#111111] dark:text-white mb-4">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#5C5C59] dark:text-[#A1A19B]">
            Last updated: February 26, 2025
          </p>
        </header>

        <div className="space-y-10 text-[#5C5C59] dark:text-[#A1A19B] font-body text-base leading-[1.8]">
          <p className="text-[#111111] dark:text-white/90 text-lg leading-[1.75]">
            At Pearl Gold Hub, we value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or engage with our services.
          </p>

          <section className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
            <h2 className="font-display text-2xl font-normal text-[#111111] dark:text-white mb-4">
              1. Information We Collect
            </h2>
            <p className="mb-4">
              We may collect personal information that you voluntarily provide to us when you:
            </p>
            <ul className="space-y-2.5 mb-5 pl-5 list-disc">
              <li>Fill out our contact forms.</li>
              <li>Subscribe to our newsletter.</li>
              <li>Request a quote for gold purchase or logistics services.</li>
              <li>Communicate with us via email or WhatsApp.</li>
            </ul>
            <p>
              This information may include your name, email address, phone number, company name, and the content of your messages.
            </p>
          </section>

          <section className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
            <h2 className="font-display text-2xl font-normal text-[#111111] dark:text-white mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-4">
              We use the information we collect for the following purposes:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc">
              <li>To provide and maintain our services.</li>
              <li>To notify you about changes to our services.</li>
              <li>To provide customer support.</li>
              <li>To monitor the usage of our service.</li>
              <li>To detect, prevent and address technical issues.</li>
            </ul>
          </section>

          <section className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
            <h2 className="font-display text-2xl font-normal text-[#111111] dark:text-white mb-4">
              3. Data Security
            </h2>
            <p>
              The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
            </p>
          </section>

          <section className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
            <h2 className="font-display text-2xl font-normal text-[#111111] dark:text-white mb-4">
              4. Third-Party Disclosure
            </h2>
            <p>
              We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
            </p>
          </section>

          <section className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
            <h2 className="font-display text-2xl font-normal text-[#111111] dark:text-white mb-4">
              5. Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <address className="not-italic bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.06] dark:border-white/[0.08] p-6 font-mono text-xs uppercase tracking-[0.06em] text-[#111111] dark:text-white space-y-2">
              <div>
                <span className="text-[#5C5C59] dark:text-[#A1A19B] mr-2">By email:</span>
                <a href="mailto:info@pearlgoldhub.com" className="hover:text-[#BCA632] transition-colors">
                  info@pearlgoldhub.com
                </a>
              </div>
              <div>
                <span className="text-[#5C5C59] dark:text-[#A1A19B] mr-2">By phone:</span>
                <a href="tel:+256772653789" className="hover:text-[#BCA632] transition-colors tabular-nums">
                  +256 772 653 789
                </a>
              </div>
            </address>
          </section>
        </div>
      </div>
    </article>
  );
};

export default PrivacyPolicy;