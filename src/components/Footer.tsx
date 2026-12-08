import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { NAV_LINKS, FOOTER_SERVICES } from '../data/pooltechData';
import { BrandLogo } from './Navbar';
import Reveal from './Reveal';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-20 -mt-16 sm:-mt-24 bg-transparent text-white pt-28 sm:pt-36 pb-12 overflow-hidden">
      <img
        src="/assets/aistudio/footerbg_2540d7c3.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none"
      />

      <Reveal className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left 6 Columns: Brand Summary */}
          <div className="md:col-span-6 space-y-4">
            <div className="inline-block bg-white rounded-xl px-4 py-2.5 shadow-sm">
              <BrandLogo className="h-9 w-auto" />
            </div>
            <p className="text-sm text-white/95 leading-relaxed max-w-lg">
              We currently have our main office at RUWI next to ONTC bus stand. POOLTECH INTERNATIONAL is been established at Dec 2010 by a group of expert engineers who has a long experience in Oman &amp; Middle East with an expertise in building swimming pool with necessary credentials to design and install a pool of highest standard. Our expertise&apos;s ensure that your pool is constructed and maintained well.
            </p>
            <p className="text-xs text-white/90 pt-2">
              Copyrights &copy; 2025 All Right Reserved Pooltech International
            </p>
          </div>

          {/* Right 6 Columns: Socials, Quick Links & Our Services */}
          <div className="md:col-span-6 space-y-6">
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { label: 'Facebook', icon: Facebook, href: '#contact' },
                { label: 'Instagram', icon: Instagram, href: '#contact' },
                { label: 'LinkedIn', icon: Linkedin, href: '#contact' },
                { label: 'X (Twitter)', icon: Twitter, href: '#contact' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(social.href);
                    }}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white text-[#008CE6] hover:bg-sky-50 inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                QUICK LINKS
              </h3>
              <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="text-sm font-normal text-white hover:text-sky-100 underline-offset-4 hover:underline whitespace-nowrap"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                OUR SERVICES
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2.5">
                {FOOTER_SERVICES.map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('#services');
                      }}
                      className="text-sm text-white hover:text-sky-100 underline underline-offset-4 decoration-white/80 hover:decoration-white"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
