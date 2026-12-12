import React from 'react';
import { Page } from '../types';
import { CornerMarks, SectionKicker } from './ArchitecturalPrimitives';

interface ProjectsPageProps {
  onNavigate: (page: Page) => void;
}

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const projects = [
    {
      id: 1,
      index: '01',
      title: 'Karamoja Extraction Site',
      category: 'Mining Operation',
      location: 'Northern Region, Uganda',
      description:
        'A large-scale artisanal partnership project focused on sustainable extraction techniques. We implemented water recycling systems and safety protocols, increasing yield by 40% while reducing environmental impact.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCo67cqetQ9Sqrk0u-4i-EZXFD62OESEM70_j0On1YpwSLTTkFBi2qvrih3Fdv3ITt58SpadM92_LXJ3djHD-Q_gfgAHEPNPyKYm-6h-y9OtQRrPCDjAf5PzvgakV5pgKV4Ps97pwl0Iv7H83j2sDe1JdgVhIsVfPYvOU8EzySRPmWPnzzK5KTf7Kf7Gu05WP9ypuZNBaiGliBQCIQDZ9e1KBa-kWBD6cc2Jy5kW9K_12splk3RoIDKvcl55-N4ZPeiYX4Dighn0wc',
      stats: ['150+ Local Workers', '40% Yield Increase', 'Zero Mercury Use'],
    },
    {
      id: 2,
      index: '02',
      title: 'Entebbe Secure Logistics Hub',
      category: 'Logistics & Storage',
      location: 'Entebbe, Uganda',
      description:
        'Our state-of-the-art holding facility designed for rapid export processing. Features biometric security, 24/7 surveillance, and direct tarmac access for secure carriers.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBVFTfobQE2hZ0duB0I771N0_K1C3MccZ_J1IOIqMaB40JXP25UWIZXgYTd6u2VJuGUxP6XHIp5igTyic0ozpF2zmKlfFYgKLAkIKQG44JI5AveJtcPgHppy9HE_XBVX6M0249O4-33qpuPSh07E-KF7e1yV6EBmHrryTnL_jevleP0LOVI5Ju_WVC3N8J4d5c-09J-EzOoaZjjCO3YUjvWs9nawn9EkNB8qxEh0xjm6VbiDrUdkjNFybuqMHp_Zhk6YCdAvxr4L3s',
      stats: ['Level 5 Security', '2hr Custom Clearance', 'Direct Export'],
    },
    {
      id: 3,
      index: '03',
      title: 'Mubende Community Refinery',
      category: 'Processing',
      location: 'Mubende District',
      description:
        'A joint venture to establish pre-export processing capabilities. This facility allows for accurate assaying on-site, ensuring fair value payments to local miners before transport.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuApami1OYz9FKTULFik7Yl16js8G6dTCM7c3yMeC4BSEyytRNrCqrBxCCEpmAod_zldVGnIspU96bYtLSMj2ns4kalzOC_TxL47MTa6dbj-tQa4ctGIn6Nd-dDrKEIJKAB81fuhVbgnimC0ADTv-6ze_cXap37jecFY0w0v-AWx9zABUXCaZOv_-YFXiSUv1MrKAeyS3xSPyM7J5YaNDhD3Md4vp4ZNwvdXRAergIRv4mB1YV-kg4RMzKiZajXJR00q6wGCE9fv3gI',
      stats: ['ISO 9001 Certified', 'Real-time Assaying', 'Community Owned'],
    },
  ];

  return (
    <>
      {/* Light Editorial Header + Framed Aerial Operations Visual */}
      <header className="bg-white dark:bg-[#121212] pt-28 lg:pt-36 pb-0 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 lg:pb-14">
            <div className="lg:col-span-7">
              <SectionKicker label="Our Portfolio" tone="light" className="mb-5" />
              <h1 className="font-display font-normal text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.035em] text-[#111111] dark:text-white text-balance">
                Featured Projects
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="font-mono text-xs leading-[1.85] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                Explore our active operations across extraction, refining, and logistics that define our commitment to excellence.
              </p>
            </div>
          </div>

          <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] w-full overflow-hidden bg-[#141414] border-t border-x border-black/10 dark:border-white/10">
            <img
              alt="Aerial view of Pearl Gold Hub sustainable mining operations in Uganda"
              className="w-full h-full object-cover object-center"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBxVRdtHaZd29R-2z0UmB1dJ5Ca06c-J4fpgFuIE7fIKOyNJkwgM0JKrMLc0Zv04ykqHeuSshTw8gdZJGFGp_j5O6YdgD5ob4ngymKxNspOLwDgUId1yky9oCn-SIzmeN-HkTBQHpBinVu7gJHlxm7tvaX0iJO6uMHP1BEle9ZXDMjg6CfPWBpWVrXoaaLxNJ-mb0KTpPA31EKZA9njcNcoLra7nol5I0eqIvzgmaDgHoUrCG9Xkyzs-JAizEdfKASLfbbyoiTOEs"
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent" />
            <CornerMarks tone="dark" />
          </div>
        </div>
      </header>

      {/* Dark Obsidian Featured Projects Showcase */}
      <section className="bg-[#0D0D0D] text-white py-20 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 lg:space-y-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-[#161616] border border-white/[0.08] overflow-hidden"
            >
              <div
                className={`lg:col-span-6 relative min-h-[340px] lg:min-h-[440px] overflow-hidden bg-[#111111] ${
                  index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <CornerMarks tone="dark" />
              </div>

              <div
                className={`lg:col-span-6 relative p-8 sm:p-10 lg:p-12 flex flex-col justify-between ${
                  index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <CornerMarks tone="dark" offset="tight" />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <span className="font-mono text-xs text-[#D5BE47] tabular-nums">
                      [{project.index}]
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      {project.category} · {project.location}
                    </span>
                  </div>

                  <h2 className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-white mb-5">
                    {project.title}
                  </h2>

                  <p className="font-body text-base leading-[1.8] text-white/75 mb-8">
                    {project.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10">
                  {project.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0D0D0D] border border-white/10 px-4 py-3.5"
                    >
                      <span className="block font-mono text-[10px] text-[#D5BE47] mb-1 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-white">
                        {stat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Light Partnership CTA */}
      <section className="bg-white dark:bg-[#121212] text-[#111111] dark:text-white py-20 lg:py-24 transition-colors duration-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="relative bg-[#F4F4F2] dark:bg-[#191919] border border-black/[0.06] dark:border-white/[0.08] p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <CornerMarks tone="light" />
            <div className="max-w-xl">
              <SectionKicker label="Partnerships" tone="light" className="mb-3" />
              <h2 className="font-display font-normal text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.03em] text-[#111111] dark:text-white mb-3">
                Have a project in mind?
              </h2>
              <p className="font-mono text-xs leading-[1.8] tracking-[0.04em] uppercase text-[#5C5C59] dark:text-[#A1A19B]">
                We are always looking for new investment opportunities and partnerships in the mining sector.
              </p>
            </div>
            <a
              href="/?page=contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2.5 bg-[#111111] dark:bg-[#D5BE47] text-white dark:text-[#111111] hover:bg-[#D5BE47] hover:text-[#111111] px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-current"></span>
              Discuss Partnership
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectsPage;