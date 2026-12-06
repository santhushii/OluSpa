import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import type { SiteContent } from "../types/content";
import { SocialIcon } from "./icons/SocialIcon";
import { sanitizeTelHref } from "../utils/format";
import { handleSmoothScroll } from "../utils/scroll";

type Props = {
  branding: SiteContent["branding"];
  navigation: SiteContent["navigation"];
  onCtaClick?: () => void;
};

const isInternalLink = (href: string) => href.startsWith("/");

export default function Navbar({ branding, navigation, onCtaClick }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useBodyScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavigate = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-olu-cream/95 backdrop-blur-md shadow-[0_8px_28px_rgba(46,139,87,0.10)] border-b border-olu-gold/30"
            : "bg-olu-cream/90 backdrop-blur-md border-b border-olu-beige"
        }`}
      >
      {/* Subtle Evergreen & Gold Top Hairline */}
      <div
        className="h-[2.5px] w-full bg-gradient-to-r from-olu-green via-olu-gold to-olu-green"
        aria-hidden="true"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-container items-center justify-between px-4 sm:px-6 py-2.5 md:py-3"
      >
        {/* Transparent Logo — no box or background */}
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl py-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olu-green"
          aria-label="OLU Ayurveda Beach Resort home"
          onClick={handleNavigate}
        >
          <img
            src={branding.primaryLogo}
            alt="OLU Ayurveda Beach Resort"
            width={128}
            height={115}
            className="h-12 w-auto sm:h-14 md:h-16 transition-transform duration-200 hover:scale-[1.03]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </Link>

        {/* Desktop Inline Navigation Links */}
        <ul className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navigation.links.map((item) => (
            <li key={`nav-${item.label}`}>
              {isInternalLink(item.href) ? (
                <Link
                  to={item.href}
                  onClick={handleNavigate}
                  className="group relative py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-olu-ink/85 transition-colors duration-200 hover:text-olu-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olu-green"
                >
                  <span>{item.label}</span>
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-olu-green to-olu-gold transition-transform duration-250 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <a
                  href={item.href}
                  onClick={(e) => {
                    handleNavigate();
                    handleSmoothScroll(e);
                  }}
                  className="group relative py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-olu-ink/85 transition-colors duration-200 hover:text-olu-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olu-green"
                >
                  <span>{item.label}</span>
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-olu-green to-olu-gold transition-transform duration-250 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Right Actions: Book Now CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {onCtaClick ? (
            <button
              type="button"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-olu-green px-4 py-2 text-[11px] sm:px-5 sm:py-2.5 sm:text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_8px_20px_rgba(46,139,87,0.28)] transition-all duration-200 hover:bg-olu-green700 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(46,139,87,0.36)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olu-green"
              onClick={() => {
                handleNavigate();
                onCtaClick();
              }}
            >
              <span>{navigation.cta.label}</span>
            </button>
          ) : (
            <a
              href={navigation.cta.href}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-olu-green px-4 py-2 text-[11px] sm:px-5 sm:py-2.5 sm:text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_8px_20px_rgba(46,139,87,0.28)] transition-all duration-200 hover:bg-olu-green700 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(46,139,87,0.36)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olu-green"
              onClick={(e) => {
                handleNavigate();
                handleSmoothScroll(e);
              }}
            >
              <span>{navigation.cta.label}</span>
            </a>
          )}

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            className="inline-flex lg:hidden items-center gap-2 rounded-full border border-olu-beige bg-white/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-olu-ink shadow-sm transition-all duration-200 hover:border-olu-gold/60 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olu-green"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="hidden xs:inline sm:inline">Menu</span>
            <span className="flex flex-col gap-[4.5px] py-0.5" aria-hidden="true">
              <motion.span
                className="block h-[2px] w-5 rounded-full bg-olu-ink"
                animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-[2px] w-5 rounded-full bg-olu-green"
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-[2px] w-5 rounded-full bg-olu-ink"
                animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
            </span>
          </button>
        </div>
      </nav>
      </header>

      {/* Full-Screen Luxury Cream & Evergreen Navigation Overlay (outside header so backdrop-filter never traps position:fixed) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-olu-cream/98 backdrop-blur-xl overflow-y-auto"
          >
            <div
              className="h-[3px] w-full bg-gradient-to-r from-olu-green via-olu-gold to-olu-green"
              aria-hidden="true"
            />
            <div className="mx-auto flex min-h-full max-w-container flex-col justify-between px-5 py-5 sm:px-8 sm:py-7 text-olu-ink">
              {/* Top Row */}
              <div className="flex items-center justify-between border-b border-olu-beige pb-4">
                <img
                  src={branding.primaryLogo}
                  alt="OLU Ayurveda Beach Resort"
                  width={128}
                  height={115}
                  className="h-14 w-auto sm:h-16"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-olu-beige bg-white text-olu-ink shadow-sm transition-colors hover:border-olu-green hover:text-olu-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olu-green"
                  aria-label="Close menu"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Links + Contact */}
              <div className="grid gap-8 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
                <ul className="space-y-4 sm:space-y-5 text-2xl sm:text-3xl font-serifDisplay tracking-[0.06em]">
                  {navigation.links.map((item) => (
                    <li key={`overlay-${item.label}`}>
                      {isInternalLink(item.href) ? (
                        <Link
                          to={item.href}
                          className="inline-flex items-center gap-3 text-olu-ink transition-colors hover:text-olu-green"
                          onClick={handleNavigate}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-olu-gold" aria-hidden="true" />
                          <span>{item.label}</span>
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className="inline-flex items-center gap-3 text-olu-ink transition-colors hover:text-olu-green"
                          onClick={(e) => {
                            handleNavigate();
                            handleSmoothScroll(e);
                          }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-olu-gold" aria-hidden="true" />
                          <span>{item.label}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="space-y-5 rounded-3xl border border-olu-beige bg-white/90 p-6 shadow-sm">
                  {onCtaClick ? (
                    <button
                      type="button"
                      className="w-full inline-flex items-center justify-center rounded-full bg-olu-green px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-soft transition-all duration-200 hover:bg-olu-green700"
                      onClick={() => {
                        handleNavigate();
                        onCtaClick();
                      }}
                    >
                      {navigation.cta.label}
                    </button>
                  ) : (
                    <a
                      href={navigation.cta.href}
                      className="w-full inline-flex items-center justify-center rounded-full bg-olu-green px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-soft transition-all duration-200 hover:bg-olu-green700"
                      onClick={(e) => {
                        handleNavigate();
                        handleSmoothScroll(e);
                      }}
                    >
                      {navigation.cta.label}
                    </a>
                  )}

                  <div className="space-y-2 text-xs text-olu-body">
                    <p>
                      <span className="font-semibold text-olu-ink">Phone: </span>
                      <a href={`tel:${sanitizeTelHref(navigation.overlay.contact.phone)}`} className="text-olu-green hover:underline">
                        {navigation.overlay.contact.phone}
                      </a>
                    </p>
                    <p>
                      <span className="font-semibold text-olu-ink">Email: </span>
                      <a href={`mailto:${navigation.overlay.contact.email}`} className="text-olu-green hover:underline break-all">
                        {navigation.overlay.contact.email}
                      </a>
                    </p>
                    <p>
                      <span className="font-semibold text-olu-ink">Address: </span>
                      {navigation.overlay.contact.address}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-olu-beige">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-olu-gold mb-2.5">Follow Us</p>
                    <div className="flex gap-2.5">
                      {navigation.overlay.socials.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-olu-beige bg-olu-cream text-olu-ink transition-colors hover:border-olu-green hover:bg-olu-green hover:text-white"
                        >
                          <SocialIcon name={social.icon} className="h-4 w-4 fill-current" title={social.label} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Copyright */}
              <p className="border-t border-olu-beige pt-4 text-[11px] text-olu-body/75">
                {navigation.overlay.copyright}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
