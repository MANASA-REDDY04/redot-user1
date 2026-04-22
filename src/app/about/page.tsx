import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Shield, Users } from 'lucide-react';
import { TEAM, BUSINESS_INFO } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Family-owned, trusted, local. Meet the RedDot Auto Care team — licensed mechanics serving Western Sydney for over 22 years.',
};

const CERTS = [
  { label: 'VACC Certified', icon: '🏆' },
  { label: 'Bosch Service Centre', icon: '🔧' },
  { label: 'ATA Master Technician', icon: '⭐' },
  { label: 'Gtechniq Accredited', icon: '✨' },
  { label: 'Continental Tyre Partner', icon: '⭕' },
  { label: 'EPA Compliant Workshop', icon: '🌿' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 80, background: '#0A0A0A', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(215,43,43,0.08), transparent 60%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(215,43,43,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(215,43,43,0.03) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div>
              <div className="badge" style={{ marginBottom: 16 }}>Our Story</div>
              <h1 className="chrome-text" style={{ fontSize: 'clamp(52px, 7vw, 88px)', lineHeight: 0.95, marginBottom: 16 }}>
                FAMILY-OWNED.<br />TRUSTED.<br />LOCAL.
              </h1>
              <div style={{ width: 56, height: 4, background: '#D72B2B', borderRadius: 2, margin: '20px 0' }} />
              <p style={{ color: '#888', fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
                RedDot Auto Care was founded by Tony Ricci in 2003 with one simple belief: every car owner deserves honest, transparent, and high-quality automotive care — without the dealership price tag.
              </p>
              <p style={{ color: '#888', fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
                Located in the heart of Blacktown, we&apos;ve grown from a one-man operation to a team of 8 passionate automotive professionals, servicing thousands of vehicles across Western Sydney every year.
              </p>
              <div style={{ display: 'flex', gap: 32 }}>
                {[
                  { value: '22+', label: 'Years in Business' },
                  { value: '2,400+', label: 'Cars Serviced' },
                  { value: '400+', label: '5-Star Reviews' },
                ].map(s => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: '#D72B2B', letterSpacing: '0.04em', lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: '#555', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshop visual */}
            <div style={{ position: 'relative' }}>
              <div style={{ height: 420, borderRadius: 20, background: 'linear-gradient(135deg, #1A0A0A, #111)', border: '1px solid rgba(215,43,43,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(215,43,43,0.12), transparent 65%)' }} />
                <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                  <svg width="180" height="120" viewBox="0 0 200 130" fill="none">
                    {/* Workshop building */}
                    <rect x="20" y="60" width="160" height="70" fill="none" stroke="rgba(215,43,43,0.4)" strokeWidth="2" />
                    <path d="M10 60 L100 15 L190 60" stroke="rgba(215,43,43,0.6)" strokeWidth="3" fill="none" />
                    {/* Garage door */}
                    <rect x="70" y="80" width="60" height="50" fill="none" stroke="rgba(192,192,192,0.25)" strokeWidth="1.5" />
                    {[0,1,2,3,4].map(i => <line key={i} x1="70" y1={88+i*12} x2="130" y2={88+i*12} stroke="rgba(192,192,192,0.15)" strokeWidth="1" />)}
                    {/* Car */}
                    <path d="M145 110 L135 95 Q125 85 110 83 L90 83 Q75 83 65 95 L55 110 Z" stroke="rgba(215,43,43,0.5)" strokeWidth="2" fill="rgba(215,43,43,0.05)" />
                    <circle cx="75" cy="113" r="9" stroke="rgba(192,192,192,0.4)" strokeWidth="2" fill="none" />
                    <circle cx="125" cy="113" r="9" stroke="rgba(192,192,192,0.4)" strokeWidth="2" fill="none" />
                  </svg>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: 'rgba(192,192,192,0.5)', letterSpacing: '0.1em', marginTop: 16 }}>
                    BLACKTOWN, NSW
                  </div>
                </div>
                {/* Corner badge */}
                <div style={{ position: 'absolute', bottom: 20, right: 20, background: '#D72B2B', padding: '8px 16px', borderRadius: 6 }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: '#fff', letterSpacing: '0.06em' }}>Est. 2003</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: '#111', padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="chrome-text" style={{ fontSize: 'clamp(40px, 5vw, 64px)' }}>OUR VALUES</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {[
              { icon: <Shield size={28} color="#D72B2B" />, title: 'Honesty First', desc: 'We\'ll never recommend work you don\'t need. You get a full report and quote before we touch your car.' },
              { icon: <Award size={28} color="#D72B2B" />, title: 'Quality Craftsmanship', desc: 'OEM-grade parts on every job, backed by licensed technicians and industry-leading warranties.' },
              { icon: <Users size={28} color="#D72B2B" />, title: 'Community First', desc: 'We\'re part of the Western Sydney community. We treat your car like it\'s one of our own.' },
            ].map(v => (
              <div key={v.title} className="glass-card" style={{ padding: 32, textAlign: 'center' }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(215,43,43,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>{v.icon}</div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: '#fff', letterSpacing: '0.06em', marginBottom: 12 }}>{v.title}</h3>
                <p style={{ color: '#888', fontSize: 14, lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ background: '#0A0A0A', padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="badge" style={{ marginBottom: 12 }}>The Team</div>
            <h2 className="chrome-text" style={{ fontSize: 'clamp(40px, 5vw, 64px)' }}>MEET YOUR MECHANICS</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {TEAM.map(member => (
              <div key={member.id} className="card-dark" style={{ textAlign: 'center' }}>
                {/* Avatar placeholder */}
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(215,43,43,0.1)', border: '2px solid rgba(215,43,43,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 28 }}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: '#fff', letterSpacing: '0.06em', marginBottom: 4 }}>{member.name}</div>
                <div style={{ color: '#D72B2B', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{member.role}</div>
                <div style={{ color: '#555', fontSize: 12, marginBottom: 12 }}>{member.speciality} · {member.years} years exp.</div>
                <p style={{ color: '#888', fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{member.bio}</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
                  {member.certifications.map(c => (
                    <span key={c} style={{ fontSize: 10, color: '#C0C0C0', background: 'rgba(192,192,192,0.07)', border: '1px solid rgba(192,192,192,0.12)', borderRadius: 4, padding: '3px 8px' }}>{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section style={{ background: '#0C0C0C', padding: '64px 0', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 className="chrome-text" style={{ fontSize: 40 }}>CERTIFICATIONS & AFFILIATIONS</h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
            {CERTS.map(c => (
              <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: '14px 22px' }}>
                <span style={{ fontSize: 22 }}>{c.icon}</span>
                <span style={{ fontWeight: 600, color: '#C0C0C0', fontSize: 14 }}>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#D72B2B', padding: '72px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(40px, 5vw, 68px)', color: '#fff', letterSpacing: '0.04em', marginBottom: 16 }}>COME VISIT US</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 32 }}>{BUSINESS_INFO.address} · {BUSINESS_INFO.phone}</p>
          <Link href="/book" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0A0A0A', color: '#fff', textDecoration: 'none', padding: '18px 48px', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Book Your Service →
          </Link>
        </div>
      </section>
    </>
  );
}
