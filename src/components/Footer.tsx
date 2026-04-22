'use client';
import Link from 'next/link';
import { Phone, Mail, MapPin, Star } from 'lucide-react';

// Inline SVG social icons (lucide-react doesn't ship Facebook / Instagram)
function IconFacebook() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
import { BUSINESS_INFO } from '@/lib/data';

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid rgba(215,43,43,0.15)', paddingTop: 64 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, paddingBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <svg width="40" height="40" viewBox="0 0 42 42" fill="none">
                <polygon points="21,2 40,38 2,38" fill="#1A1A1A" stroke="#D72B2B" strokeWidth="2" />
                <circle cx="21" cy="27" r="6" fill="#D72B2B" />
                <path d="M15 28 Q21 18 27 28" stroke="#C0C0C0" strokeWidth="1.5" fill="none" />
              </svg>
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.08em', color: '#fff', lineHeight: 1 }}>REDDOT</div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: '0.2em', color: '#D72B2B', lineHeight: 1 }}>AUTO CARE</div>
              </div>
            </div>
            <p style={{ color: '#888', fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>
              Complete Care for Your Car. Western Sydneys trusted premium automotive workshop.
            </p>
            {/* Trust badges */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <TrustBadge label={`ABN: ${BUSINESS_INFO.abn}`} />
              <TrustBadge label="GST Registered" />
              <TrustBadge label="VACC Member" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.08em', color: '#C0C0C0', marginBottom: 20 }}>Quick Links</h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Book a Service', href: '/book' },
                { label: 'Our Services', href: '/services' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Service History Portal', href: '/portal' },
              ].map(l => (
                <Link key={l.href} href={l.href} style={{ color: '#888', textDecoration: 'none', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#888')}>
                  <span style={{ width: 5, height: 5, background: '#D72B2B', borderRadius: '50%', flexShrink: 0 }} />
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.08em', color: '#C0C0C0', marginBottom: 20 }}>Services</h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Log Book Service', 'Engine Diagnostics', 'Mechanical Repairs',
                'Tyre Supply & Fitment', 'Ceramic Coating', 'Car Detailing Packages',
              ].map(s => (
                <Link key={s} href={`/services#${s.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  style={{ color: '#888', textDecoration: 'none', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#888')}>
                  <span style={{ width: 5, height: 5, background: '#D72B2B', borderRadius: '50%', flexShrink: 0 }} />
                  {s}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.08em', color: '#C0C0C0', marginBottom: 20 }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <a href={`tel:${BUSINESS_INFO.phone}`} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: '#888', textDecoration: 'none', fontSize: 13 }}>
                <Phone size={14} color="#D72B2B" style={{ flexShrink: 0, marginTop: 2 }} />
                {BUSINESS_INFO.phone}
              </a>
              <a href={`mailto:${BUSINESS_INFO.email}`} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: '#888', textDecoration: 'none', fontSize: 13 }}>
                <Mail size={14} color="#D72B2B" style={{ flexShrink: 0, marginTop: 2 }} />
                {BUSINESS_INFO.email}
              </a>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: '#888', fontSize: 13 }}>
                <MapPin size={14} color="#D72B2B" style={{ flexShrink: 0, marginTop: 2 }} />
                {BUSINESS_INFO.address}
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 12, color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12, fontWeight: 600 }}>Mon–Fri: 7:30am–5:30pm · Sat: 8am–2pm</div>
              <div style={{ display: 'flex', gap: 12 }}>
                <SocialBtn icon={<IconFacebook />} href={BUSINESS_INFO.social.facebook} label="Facebook" />
                <SocialBtn icon={<IconInstagram />} href={BUSINESS_INFO.social.instagram} label="Instagram" />
                <SocialBtn icon={<Star size={15} />} href={BUSINESS_INFO.social.google} label="Google" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#444', fontSize: 12 }}>
            © {new Date().getFullYear()} RedDot Auto Care Pty Ltd · ABN {BUSINESS_INFO.abn} · All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service'].map(t => (
              <a key={t} href="#" style={{ color: '#444', textDecoration: 'none', fontSize: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#C0C0C0')}
                onMouseLeave={e => (e.currentTarget.style.color = '#444')}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function TrustBadge({ label }: { label: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(215,43,43,0.08)', border: '1px solid rgba(215,43,43,0.2)', borderRadius: 4, padding: '5px 10px', width: 'fit-content' }}>
      <span style={{ width: 5, height: 5, background: '#D72B2B', borderRadius: '50%', display: 'inline-block' }} />
      <span style={{ color: '#C0C0C0', fontSize: 11, fontWeight: 600, letterSpacing: '0.06em' }}>{label}</span>
    </div>
  );
}

function SocialBtn({ icon, href, label }: { icon: React.ReactNode; href: string; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer"
      style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888', textDecoration: 'none', transition: 'all 0.2s' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#D72B2B'; e.currentTarget.style.color = '#D72B2B'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#888'; }}
      aria-label={label}
    >
      {icon}
    </a>
  );
}
