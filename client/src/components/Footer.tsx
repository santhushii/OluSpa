import type { ContactInfo, NavLink, SiteContent } from "../types/content";
import { buildGoogleMapsLink, sanitizeTelHref } from "../utils/format";
import { handleSmoothScroll } from "../utils/scroll";
import { SocialIcon } from "./icons/SocialIcon";

type Props = {
  branding: SiteContent["branding"];
  contact: ContactInfo;
  footer: SiteContent["footer"];
  navLinks?: ReadonlyArray<NavLink>;
  onBookClick?: () => void;
};

export default function Footer({ branding, contact, footer, navLinks = [], onBookClick }: Props) {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-olu-cream via-olu-beige/70 to-olu-sand border-t border-olu-gold/30">
      {/* Decorative Brush Edge */}
      <div className="absolute inset-x-0 -top-10 pointer-events-none opacity-60">
        <img src="/img/footer-brush.svg" alt="" className="w-full" aria-hidden="true" loading="lazy" decoding="async" />
      </div>

      {/* Warm Festive Christmas Greeting Strip (uses exact client evergreen & gold palette) */}
      <div className="relative bg-gradient-to-r from-olu-green700 via-olu-green to-olu-green700 text-olu-cream">
        <div className="mx-auto max-w-container px-4 py-3.5 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2.5">
            <svg className="h-4 w-4 text-olu-gold flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.1 5.6 5.9.5-4.5 3.9 1.4 5.8L12 14.7 7.1 17.8l1.4-5.8L4 8.1l5.9-.5L12 2z" />
            </svg>
            <p className="text-xs sm:text-sm font-medium tracking-wide">
              <span className="font-semibold text-olu-sand">Merry Christmas &amp; Peaceful Holidays</span>{" "}
              <span className="text-white/90">— Gift yourself serene Ayurvedic healing by the beach in Mirissa.</span>
            </p>
          </div>
          {onBookClick && (
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-olu-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-olu-green700 shadow-sm transition-all duration-200 hover:bg-white hover:scale-[1.03] active:scale-[0.98] flex-shrink-0"
            >
              <span>Book Festive Session</span>
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative mx-auto max-w-container px-4 sm:px-6 pt-12 sm:pt-14 pb-8 sm:pb-10 text-olu-body">
        <div className="rounded-3xl border border-olu-gold/25 bg-white/85 backdrop-blur-sm p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(46,139,87,0.08)]">
          <div className="grid gap-8 sm:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)_minmax(0,1.1fr)_minmax(0,0.9fr)]">
            {/* Brand & Resort Location */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <img
                src={branding.footerLogo}
                alt="OLU Ayurveda Beach Resort"
                width={128}
                height={115}
                loading="lazy"
                decoding="async"
                className="h-16 sm:h-20 w-auto mb-4"
              />
              <p className="text-sm text-olu-body leading-relaxed max-w-xs mb-4">
                Authentic Sri Lankan Ayurveda therapies, therapeutic massage, and peaceful beachside wellness in Mirissa, Matara.
              </p>
              <a
                href={buildGoogleMapsLink(contact.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2.5 text-xs sm:text-sm text-olu-body hover:text-olu-green transition-colors text-left"
              >
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-olu-green/10 text-olu-green flex-shrink-0">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span className="leading-relaxed">{contact.address}</span>
              </a>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-olu-gold mb-4 flex items-center gap-2">
                <span className="h-px w-4 bg-olu-gold/60 hidden md:inline-block" aria-hidden="true" />
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                {navLinks.map((link) => (
                  <li key={`footer-link-${link.label}`}>
                    <a
                      href={link.href}
                      onClick={link.href.startsWith("#") ? handleSmoothScroll : undefined}
                      className="inline-flex items-center gap-1.5 text-olu-body hover:text-olu-green transition-colors"
                    >
                      <span className="h-1 w-1 rounded-full bg-olu-gold/80" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-olu-gold mb-4 flex items-center gap-2">
                <span className="h-px w-4 bg-olu-gold/60 hidden md:inline-block" aria-hidden="true" />
                Contact Us
              </h3>
              <div className="space-y-3 text-sm w-full">
                <a
                  href={`tel:${sanitizeTelHref(contact.phone)}`}
                  className="flex items-center justify-center md:justify-start gap-2.5 text-olu-body hover:text-olu-green transition-colors"
                  aria-label={`Call ${contact.phone}`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-olu-green/10 text-olu-green flex-shrink-0">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <span className="font-medium text-olu-ink">{contact.phone}</span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center justify-center md:justify-start gap-2.5 text-olu-body hover:text-olu-green transition-colors break-all"
                  aria-label={`Email ${contact.email}`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-olu-green/10 text-olu-green flex-shrink-0">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <span>{contact.email}</span>
                </a>
                {contact.hours && (
                  <div className="flex items-center justify-center md:justify-start gap-2.5 text-olu-body">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-olu-gold/15 text-olu-gold flex-shrink-0">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <span>{contact.hours}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Social Media */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left lg:items-end lg:text-right">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-olu-gold mb-4">
                Follow Us
              </h3>
              <div className="flex gap-3 mb-4">
                {footer.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-olu-beige bg-olu-cream text-olu-ink transition-all duration-200 hover:border-olu-green hover:bg-olu-green hover:text-white hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <SocialIcon name={social.icon} title={social.label} />
                  </a>
                ))}
              </div>
              <p className="text-xs text-olu-body/80 max-w-[200px]">
                Rated <span className="font-semibold text-olu-green">4.9 ★</span> by guests from around the world
              </p>
            </div>
          </div>

          {/* Review Partners & Divider */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-olu-beige flex flex-col items-center gap-5 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {footer.partners.map((partner) => (
                <a
                  key={partner.label}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-olu-beige bg-olu-cream/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-olu-ink/85 transition-all duration-200 hover:border-olu-green hover:bg-olu-green hover:text-white hover:shadow-sm"
                  aria-label={`Visit ${partner.label}`}
                >
                  {partner.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 text-olu-gold/70" aria-hidden="true">
              <span className="h-px w-12 bg-olu-gold/40" />
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.1 5.6 5.9.5-4.5 3.9 1.4 5.8L12 14.7 7.1 17.8l1.4-5.8L4 8.1l5.9-.5L12 2z" />
              </svg>
              <span className="h-px w-12 bg-olu-gold/40" />
            </div>

            <p className="max-w-3xl text-[11px] sm:text-xs text-olu-body/75 leading-relaxed">
              {footer.note}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
