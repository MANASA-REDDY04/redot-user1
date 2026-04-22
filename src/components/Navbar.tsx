'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/data';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Services', href: '/services',
    children: [
      { label: 'Log Book Service', href: '/services#log-book-service' },
      { label: 'Engine Diagnostics', href: '/services#engine-diagnostics' },
      { label: 'Mechanical Repairs', href: '/services#mechanical-repairs' },
      { label: 'Tyre Fitting & Alignment', href: '/services#tyre-fitting' },
      { label: 'Ceramic Coating', href: '/services#ceramic-coating' },
      { label: 'Car Detailing', href: '/services#car-detailing' },
    ],
  },
  { label: 'Book Online', href: '/book' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'My Vehicle', href: '/portal' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: scrolled
            ? 'rgba(10,10,10,0.97)'
            : 'linear-gradient(to bottom, rgba(10,10,10,0.9), transparent)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(215,43,43,0.2)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
            <RedDotLogo />
            <div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: '0.08em', color: '#fff', lineHeight: 1 }}>
                REDDOT
              </div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: '0.2em', color: '#D72B2B', lineHeight: 1 }}>
                AUTO CARE
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hide-mobile">
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                style={{ position: 'relative' }}
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  style={{
                    color: '#C0C0C0',
                    textDecoration: 'none',
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    borderRadius: 4,
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#C0C0C0')}
                >
                  {link.label}
                  {link.children && <ChevronDown size={12} />}
                </Link>
                {link.children && activeDropdown === link.label && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    background: '#1A1A1A',
                    border: '1px solid rgba(215,43,43,0.2)',
                    borderRadius: 8,
                    padding: '8px 0',
                    minWidth: 220,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                  }}>
                    {link.children.map(child => (
                      <Link
                        key={child.href}
                        href={child.href}
                        style={{
                          display: 'block',
                          padding: '10px 20px',
                          color: '#C0C0C0',
                          textDecoration: 'none',
                          fontSize: 13,
                          fontWeight: 500,
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(215,43,43,0.1)'; e.currentTarget.style.paddingLeft = '24px'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = '#C0C0C0'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.paddingLeft = '20px'; }}
                      >
                        <span style={{ color: '#D72B2B', marginRight: 8 }}>●</span>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="hide-mobile">
            <a href={`tel:${BUSINESS_INFO.phone}`} style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#C0C0C0', textDecoration: 'none', fontSize: 13 }}>
              <Phone size={14} color="#D72B2B" />
              {BUSINESS_INFO.phone}
            </a>
            <Link href="/book" className="btn-red" style={{ padding: '10px 24px', fontSize: 12, borderRadius: 100 }}>
              Book Now
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', display: 'none' }}
            className="show-mobile"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: '85vw',
        maxWidth: 360,
        background: '#111111',
        zIndex: 999,
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '-20px 0 60px rgba(0,0,0,0.8)',
        display: 'flex',
        flexDirection: 'column',
        padding: '100px 24px 40px',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{
                color: '#C0C0C0',
                textDecoration: 'none',
                fontSize: 16,
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: '0.1em',
                padding: '14px 0',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ width: 6, height: 6, background: '#D72B2B', borderRadius: '50%', display: 'inline-block', flexShrink: 0 }} />
              {link.label}
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 'auto' }}>
          <Link href="/book" className="btn-red" onClick={() => setIsOpen(false)} style={{ width: '100%', justifyContent: 'center' }}>
            Book Now
          </Link>
          <a href={`tel:${BUSINESS_INFO.phone}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: '#C0C0C0', textDecoration: 'none', marginTop: 16, fontSize: 14 }}>
            <Phone size={16} color="#D72B2B" />
            {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 998 }}
        />
      )}

      <style>{`
        @media (max-width: 900px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}

function RedDotLogo() {
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
      <polygon points="21,2 40,38 2,38" fill="#1A1A1A" stroke="#D72B2B" strokeWidth="2" />
      <circle cx="21" cy="27" r="6" fill="#D72B2B" />
      <path d="M15 28 Q21 18 27 28" stroke="#C0C0C0" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
