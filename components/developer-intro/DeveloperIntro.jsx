'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DEVELOPER, OPEN_EVENT } from './developer';
import { ArrowUpRightIcon, GlobeIcon, InfoIcon, LinkedInIcon, MailIcon, PhoneIcon, WhatsAppIcon, XIcon } from './icons';

const LINKS = [
  { label: 'Website', value: 'amitprajapati.co.in', href: DEVELOPER.website, external: true, icon: <GlobeIcon /> },
  { label: 'LinkedIn', value: 'in/itsamitprajapati', href: DEVELOPER.linkedin, external: true, icon: <LinkedInIcon style={{ color: '#0A66C2' }} /> },
  { label: 'Email', value: DEVELOPER.email, href: `mailto:${DEVELOPER.email}`, icon: <MailIcon /> },
];

/** Opens only when a "Developed by" credit is clicked (see openDeveloperIntro) */
export default function DeveloperIntro() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="dev-overlay" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="developer-intro-title"
            className="dev-card"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3 }}
          >
            <div className="dev-cover">
              <span className="dev-badge">Demo project</span>
              <button className="dev-close" onClick={() => setOpen(false)} aria-label="Close"><XIcon /></button>
            </div>

            <div className="dev-content">
              <div className="dev-identity">
                <img src={DEVELOPER.photo} alt={DEVELOPER.name} width={96} height={96} />
                <p className="dev-eyebrow">Designed &amp; developed by</p>
                <h2 id="developer-intro-title">{DEVELOPER.name}</h2>
                <p className="dev-lead">Thanks for stopping by. I'm open to new projects and opportunities — let's connect.</p>
              </div>

              <div className="dev-list">
                {LINKS.map((l) => (
                  <a key={l.label} href={l.href} className="dev-row dev-link" {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="dev-icon">{l.icon}</span>
                    <span className="dev-text"><small>{l.label}</small><span>{l.value}</span></span>
                    <ArrowUpRightIcon className="dev-arrow" />
                  </a>
                ))}
                <div className="dev-row">
                  <span className="dev-icon"><PhoneIcon /></span>
                  <span className="dev-text"><small>Phone &amp; WhatsApp</small><span className="nowrap">{DEVELOPER.phoneLabel}</span></span>
                  <span className="dev-actions">
                    <a href={`tel:+91${DEVELOPER.phone}`} aria-label="Call" title="Call" className="dev-round"><PhoneIcon /></a>
                    <a href={`https://wa.me/${DEVELOPER.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="dev-round">
                      <WhatsAppIcon style={{ color: '#25D366' }} />
                    </a>
                  </span>
                </div>
              </div>

              <p className="dev-note">
                <InfoIcon />
                This Dairy Milk site is a fan-made showcase only — not an official Cadbury website.
              </p>

              <div className="dev-buttons">
                <button className="dev-btn" onClick={() => setOpen(false)}>Continue</button>
                <a href={DEVELOPER.linkedin} target="_blank" rel="noopener noreferrer" className="dev-btn dev-btn-dark">
                  <LinkedInIcon /> Connect
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
