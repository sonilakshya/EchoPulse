'use client';

import Link from '@/components/IntentLink';
import { motion, AnimatePresence } from 'framer-motion';
import { trackCallClick } from '@/lib/analytics';
import { BOOK_CALL_LABEL_LONG, FREE_EDITS_LABEL, FREE_EDITS_URL } from '@/lib/links';
import type { NavLink } from '@/components/Nav';

/**
 * The phone menu panel, split out of Nav so framer-motion is not in the
 * first-load JavaScript of every page. Nav loads this chunk on demand (the
 * first time the hamburger is touched, focused or pressed) and keeps it
 * mounted afterwards so AnimatePresence can play the close animation.
 * Markup, classes, animation and tracking are unchanged; the styles still
 * live in Nav's <style> block.
 */
export default function NavMobileMenu({
  open,
  links,
  activeSection,
  onClose,
}: {
  open: boolean;
  links: NavLink[];
  activeSection: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-nav-menu"
          className="mobile-nav-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {links.map((link, i) => {
            const isActive =
              !!activeSection &&
              (link.href === `/#${activeSection}` || link.href === `#${activeSection}`);
            return (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={link.href}
                className="mobile-nav-link"
                aria-current={isActive ? 'page' : undefined}
                onClick={onClose}
                scroll={true}
              >
                {link.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A8A49B" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </motion.div>
            );
          })}
          {/* The two free ways in, so a phone visitor can start without a call. */}
          <div className="mobile-nav-free" aria-label="Free ways to start" role="group">
            <Link href="/free-audit?from=nav_mobile" className="mobile-nav-free-link" data-track-location="nav_mobile_free_audit" onClick={onClose}>
              Free audit
            </Link>
            <Link href={FREE_EDITS_URL} className="mobile-nav-free-link" data-track-location="nav_mobile_free_edits" onClick={onClose}>
              {FREE_EDITS_LABEL}
            </Link>
          </div>
          <button
            type="button"
            className="mobile-nav-cta"
            onClick={() => {
              onClose();
              trackCallClick('nav_mobile');
              (window as unknown as { openBookCallModal?: () => void }).openBookCallModal?.();
            }}
            aria-label={BOOK_CALL_LABEL_LONG}
            style={{ border: 'none', cursor: 'pointer' }}
          >
            {BOOK_CALL_LABEL_LONG}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
