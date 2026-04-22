'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Star, Shield, Zap, Clock, CheckCircle, Award, Phone } from 'lucide-react';
import { SERVICES, TESTIMONIALS, BUSINESS_INFO } from '@/lib/data';

// ─── Animated Trust Bar ─────────────────────────────────────────────────────────
function TrustBar() {
  const items = [
    '★ 5-Star Google Rated',
    '✦ Licensed Mechanics',
    '✦ Same-Day Service Available',
    '✦ Free Quote',
    '✦ VACC Certified',
    '✦ ABN: 12 345 678 901',
    '✦ Western Sydney\'s Trusted Workshop',
    '✦ Warranty on All Parts',
  ];
  const doubled = [...items, ...items];
  return (
    <div style={{ background: '#D72B2B', height: 40, overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
      <div className="marquee-track" style={{ display: 'flex', whiteSpace: 'nowrap', gap: 48 }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff', flexShrink: 0 }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: '#0A0A0A',
      }}
    >
      {/* Dark gradient overlay with geometric pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 70% 50%, rgba(215,43,43,0.12) 0%, transparent 60%), linear-gradient(135deg, #0A0A0A 45%, #1A0A0A 100%)',
      }} />
      {/* Animated grid lines */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(215,43,43,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(215,43,43,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* SVG car outline right side */}
      <div style={{ position: 'absolute', right: '-5%', top: '50%', transform: 'translateY(-50%)', opacity: 0.06, pointerEvents: 'none' }}>
        <svg width="800" height="400" viewBox="0 0 800 400" fill="none">
          <path d="M720 280 L680 180 Q620 90 500 80 L250 80 Q160 80 110 170 L80 280 L720 280 Z" stroke="white" strokeWidth="4" fill="none" />
          <circle cx="200" cy="295" r="55" stroke="white" strokeWidth="4" fill="none" />
          <circle cx="600" cy="295" r="55" stroke="white" strokeWidth="4" fill="none" />
          <path d="M250 80 L300 180 L500 180 L530 80" stroke="white" strokeWidth="3" fill="none" />
        </svg>
      </div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: 120, paddingBottom: 80 }}>
        <div style={{ maxWidth: 720 }}>
          <div className="badge" style={{ marginBottom: 24, display: 'inline-flex' }}>
            <span style={{ width: 6, height: 6, background: '#D72B2B', borderRadius: '50%', animation: 'pulse-red 2s infinite' }} />
            Western Sydney's Premier Auto Workshop
          </div>

          <h1 className="chrome-text" style={{ fontSize: 'clamp(52px, 10vw, 110px)', fontFamily: "'Bebas Neue', sans-serif", lineHeight: 0.9, letterSpacing: '0.04em', marginBottom: 8 }}>
            COMPLETE
            <span style={{ display: 'block', WebkitTextFillColor: '#D72B2B', background: 'none' }}>CARE FOR</span>
            YOUR CAR
          </h1>

          <div style={{ width: 64, height: 4, background: '#D72B2B', borderRadius: 2, margin: '20px 0' }} />

          <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: '#888', lineHeight: 1.7, maxWidth: 500, marginBottom: 36 }}>
            Engine repair, tyre fitment, full servicing, and ceramic protection — backed by licensed mechanics and 12-month warranty on all parts.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', marginBottom: 56 }}>
            <Link href="/book" className="btn-red" style={{ fontSize: 15, padding: '16px 40px' }}>
              Book Now — Free Quote
            </Link>
            <Link href="/services" className="btn-outline-silver">
              View Services →
            </Link>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            {[
              { value: '2,400+', label: 'Cars Serviced' },
              { value: '22 Yrs', label: 'Experience' },
              { value: '5.0 ★', label: 'Google Rating' },
              { value: 'Same Day', label: 'Service Available' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, color: '#D72B2B', letterSpacing: '0.04em', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 11, color: '#555', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom diagonal divider */}
      <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, height: 60, background: '#D72B2B', clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }} />
    </section>
  );
}

// ─── Services Grid ──────────────────────────────────────────────────────────────
function ServicesGrid() {
  return (
    <section style={{ background: '#0A0A0A', padding: '96px 0 80px' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge" style={{ marginBottom: 12 }}>What We Do</div>
          <h2 className="chrome-text" style={{ fontSize: 'clamp(42px, 6vw, 68px)', marginBottom: 16 }}>OUR SERVICES</h2>
          <p style={{ color: '#888', maxWidth: 520, margin: '0 auto', fontSize: 15 }}>
            Professional automotive care delivered by licensed technicians using quality parts.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {SERVICES.slice(0, 6).map(service => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              style={{ textDecoration: 'none' }}
            >
              <div className="card-dark" style={{ height: '100%', cursor: 'pointer' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(215,43,43,0.15)', border: '2px solid rgba(215,43,43,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 20 }}>
                  {service.icon}
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>{service.name}</h3>
                <p style={{ color: '#888', fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{service.shortDesc}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ color: '#D72B2B', fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.04em' }}>
                    From ${service.startingPrice.toLocaleString()}
                  </span>
                  <span style={{ color: '#C0C0C0', fontSize: 12, fontWeight: 600 }}>Learn More →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link href="/services" className="btn-outline-silver">View All Services</Link>
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ──────────────────────────────────────────────────────────────
function WhyChooseUs() {
  const reasons = [
    {
      icon: <Shield size={28} color="#D72B2B" />,
      title: 'Licensed & Certified',
      desc: 'All our mechanics hold current licensing and industry certifications. VACC certified workshop.',
    },
    {
      icon: <Award size={28} color="#D72B2B" />,
      title: 'Quality Parts & Warranty',
      desc: 'OEM-grade parts on every job, backed by 12-month / 20,000km warranty as standard.',
    },
    {
      icon: <Zap size={28} color="#D72B2B" />,
      title: 'Fast Turnaround',
      desc: 'Most services completed same-day. We also offer loan cars for extended jobs.',
    },
    {
      icon: <Clock size={28} color="#D72B2B" />,
      title: 'Transparent Pricing',
      desc: 'Get a full itemised quote before any work starts. No hidden fees — ever.',
    },
    {
      icon: <CheckCircle size={28} color="#D72B2B" />,
      title: 'Digital Inspection Reports',
      desc: 'We send you photos + a full digital report on your car\'s condition after every service.',
    },
    {
      icon: <Star size={28} color="#D72B2B" />,
      title: '5-Star Google Rating',
      desc: 'Over 400 verified 5-star reviews from happy customers across Western Sydney.',
    },
  ];
  return (
    <section style={{ background: '#111', padding: '96px 0', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent, #D72B2B, transparent)' }} />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge" style={{ marginBottom: 12 }}>Why Us</div>
          <h2 className="chrome-text" style={{ fontSize: 'clamp(42px, 6vw, 68px)' }}>WHY CHOOSE REDDOT</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {reasons.map(r => (
            <div key={r.title} className="glass-card" style={{ padding: 32 }}>
              <div style={{ width: 52, height: 52, borderRadius: 10, background: 'rgba(215,43,43,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                {r.icon}
              </div>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>{r.title}</h3>
              <p style={{ color: '#888', fontSize: 13, lineHeight: 1.7 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Inline Booking CTA ─────────────────────────────────────────────────────────
function BookingCTA() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section style={{ background: '#D72B2B', padding: '72px 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(40px, 5vw, 64px)', color: '#fff', lineHeight: 0.95, letterSpacing: '0.04em' }}>
              GET YOUR FREE QUOTE TODAY
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: 16, fontSize: 15 }}>
              Quick booking — takes under 2 minutes. We'll confirm your slot via SMS & email.
            </p>
            <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Phone size={20} color="rgba(255,255,255,0.5)" />
              <a href={`tel:${BUSINESS_INFO.phone}`} style={{ color: '#fff', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, letterSpacing: '0.04em' }}>{BUSINESS_INFO.phone}</a>
            </div>
          </div>

          {submitted ? (
            <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: 12, padding: 40, textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#fff', letterSpacing: '0.06em' }}>ENQUIRY RECEIVED!</h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: 8 }}>We'll call you within 30 minutes to confirm your booking.</p>
              <Link href="/book" style={{ display: 'inline-block', marginTop: 16, padding: '12px 28px', background: '#0A0A0A', color: '#fff', borderRadius: 4, textDecoration: 'none', fontWeight: 700, fontSize: 13, letterSpacing: '0.08em' }}>
                VIEW FULL BOOKING FORM →
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                { id: 'cta-name', key: 'name', placeholder: 'Your Name', type: 'text', required: true },
                { id: 'cta-phone', key: 'phone', placeholder: 'Phone Number', type: 'tel', required: true },
              ].map(f => (
                <input
                  key={f.key}
                  id={f.id}
                  type={f.type}
                  placeholder={f.placeholder}
                  required={f.required}
                  value={form[f.key as keyof typeof form]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, padding: '14px 16px', color: '#fff', fontFamily: 'Inter, sans-serif', fontSize: 14, outline: 'none' }}
                />
              ))}
              <select
                id="cta-service"
                required
                value={form.service}
                onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
                style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, padding: '14px 16px', color: form.service ? '#fff' : 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', fontSize: 14, outline: 'none' }}
              >
                <option value="" disabled>Select Service</option>
                {SERVICES.map(s => <option key={s.id} value={s.id} style={{ background: '#1A1A1A', color: '#fff' }}>{s.name}</option>)}
              </select>
              <input
                id="cta-date"
                type="date"
                required
                value={form.date}
                onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
                style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 4, padding: '14px 16px', color: form.date ? '#fff' : 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', fontSize: 14, outline: 'none', colorScheme: 'dark' }}
              />
              <button type="submit" style={{ gridColumn: 'span 2', background: '#0A0A0A', color: '#fff', border: 'none', borderRadius: 4, padding: '16px', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => (e.currentTarget.style.background = '#1A1A1A')} onMouseLeave={e => (e.currentTarget.style.background = '#0A0A0A')}>
                Submit Enquiry →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials Carousel ──────────────────────────────────────────────────────
function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent(c => (c + 1) % TESTIMONIALS.length);

  return (
    <section style={{ background: '#0A0A0A', padding: '96px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge" style={{ marginBottom: 12 }}>Testimonials</div>
          <h2 className="chrome-text" style={{ fontSize: 'clamp(42px, 6vw, 68px)' }}>WHAT OUR CUSTOMERS SAY</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: 12 }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#FFB800" color="#FFB800" />)}
            <span style={{ color: '#888', fontSize: 14, marginLeft: 8 }}>400+ Google Reviews · 5.0 Average</span>
          </div>
        </div>

        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <div style={{ background: '#111', border: '1px solid rgba(215,43,43,0.15)', borderRadius: 16, padding: '48px 56px', textAlign: 'center', minHeight: 240, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 20 }}>
              {Array.from({ length: TESTIMONIALS[current].rating }).map((_, i) => <Star key={i} size={18} fill="#FFB800" color="#FFB800" />)}
            </div>
            <p style={{ fontSize: 'clamp(15px, 1.8vw, 18px)', color: '#C0C0C0', lineHeight: 1.8, fontStyle: 'italic', marginBottom: 24 }}>
              "{TESTIMONIALS[current].text}"
            </p>
            <div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>{TESTIMONIALS[current].name}</div>
              <div style={{ color: '#555', fontSize: 13, marginTop: 4 }}>
                {TESTIMONIALS[current].suburb} · {TESTIMONIALS[current].service}
              </div>
            </div>
          </div>

          {/* Nav buttons */}
          <button onClick={prev} aria-label="Previous" style={{ position: 'absolute', left: -24, top: '50%', transform: 'translateY(-50%)', width: 48, height: 48, borderRadius: '50%', background: '#1A1A1A', border: '1px solid rgba(215,43,43,0.3)', color: '#C0C0C0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChevronLeft size={20} />
          </button>
          <button onClick={next} aria-label="Next" style={{ position: 'absolute', right: -24, top: '50%', transform: 'translateY(-50%)', width: 48, height: 48, borderRadius: '50%', background: '#1A1A1A', border: '1px solid rgba(215,43,43,0.3)', color: '#C0C0C0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} aria-label={`Go to slide ${i+1}`} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, background: i === current ? '#D72B2B' : '#333', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Gallery Preview ────────────────────────────────────────────────────────────
function GalleryPreview() {
  const items = [
    { label: 'Ceramic Coating', tag: 'After', color: '#1a0a00' },
    { label: 'Full Detail', tag: 'Before', color: '#0a0a1a' },
    { label: 'Engine Bay Clean', tag: 'After', color: '#001a0a' },
    { label: 'Wheel Alignment', tag: 'After', color: '#1a001a' },
    { label: 'Paint Correction', tag: 'Before', color: '#1a0a0a' },
    { label: 'Log Book Service', tag: 'After', color: '#0a1a0a' },
  ];
  return (
    <section style={{ background: '#111', padding: '80px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="badge" style={{ marginBottom: 12 }}>Before & After</div>
            <h2 className="chrome-text" style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}>OUR WORK</h2>
          </div>
          <Link href="/gallery" className="btn-outline-silver" style={{ fontSize: 13 }}>View Full Gallery →</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
          {items.map((item, i) => (
            <div key={i}
              onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.transform = 'scale(1.03)')}
              onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.transform = 'scale(1)')}
              style={{ height: 200, borderRadius: 10, overflow: 'hidden', position: 'relative', background: item.color, border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', transition: 'transform 0.3s' }}
            >
              {/* Placeholder gradient */}
              <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, rgba(215,43,43,0.2), transparent 70%), ${item.color}` }} />
              {/* Car icon */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.15 }}>
                <svg width="120" height="60" viewBox="0 0 200 100" fill="none">
                  <path d="M180 70 L160 40 Q140 20 110 18 L70 18 Q40 18 25 40 L10 70 Z" stroke="white" strokeWidth="3" fill="none" />
                  <circle cx="45" cy="75" r="15" stroke="white" strokeWidth="3" fill="none" />
                  <circle cx="155" cy="75" r="15" stroke="white" strokeWidth="3" fill="none" />
                </svg>
              </div>
              <div style={{ position: 'absolute', top: 12, left: 12 }}>
                <span style={{ background: item.tag === 'After' ? '#D72B2B' : '#333', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 100, letterSpacing: '0.1em' }}>{item.tag}</span>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 16px 12px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Service Reminder Widget ────────────────────────────────────────────────────
function ServiceReminder() {
  return (
    <section style={{ background: '#0A0A0A', padding: '72px 0' }}>
      <div className="container">
        <div style={{ background: 'linear-gradient(135deg, #1A0A0A, #111)', border: '1px solid rgba(215,43,43,0.3)', borderRadius: 16, padding: '48px 56px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 32, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: 40, bottom: -10, opacity: 0.06, fontSize: 160 }}>🔔</div>
          <div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(32px, 4vw, 52px)', color: '#fff', letterSpacing: '0.04em', marginBottom: 8 }}>
              IS YOUR SERVICE DUE?
            </h2>
            <p style={{ color: '#888', fontSize: 15, maxWidth: 460 }}>
              Don't let your service lapse. Sign up to receive automatic SMS & email reminders when your car is due — based on your last service date and odometer.
            </p>
            <ul className="reddot-list" style={{ marginTop: 16 }}>
              <li>Reminder 1 month before service is due</li>
              <li>Based on km driven & time elapsed</li>
              <li>Instant opt-out anytime</li>
            </ul>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 260 }}>
            <input id="reminder-email" type="email" placeholder="Your email address" className="input-dark" />
            <input id="reminder-phone" type="tel" placeholder="Mobile number (for SMS)" className="input-dark" />
            <button className="btn-red" id="reminder-submit" style={{ justifyContent: 'center' }}>
              Set My Reminder
            </button>
            <p style={{ fontSize: 11, color: '#444', textAlign: 'center' }}>No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── HOME PAGE ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <BookingCTA />
      <TestimonialsCarousel />
      <GalleryPreview />
      <ServiceReminder />
    </>
  );
}
