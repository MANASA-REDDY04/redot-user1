import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { SERVICES } from '@/lib/data';
import { Service } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Full range of automotive services — log book servicing, engine diagnostics, mechanical repairs, tyre fitting, ceramic coating and detailing. Starting from $89.',
};

function fmt(n: number) {
  return n > 0 ? `$${n.toLocaleString()}` : 'POA';
}

function TierCards({ service }: { service: Service }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginTop: 32 }}>
      {service.tiers.map(tier => (
        <div key={tier.name} style={{
          background: tier.popular ? 'rgba(215,43,43,0.06)' : '#111',
          border: tier.popular ? '2px solid #D72B2B' : '1px solid rgba(255,255,255,0.07)',
          borderRadius: 12,
          padding: 28,
          position: 'relative',
          transition: 'transform 0.2s',
        }}>
          {tier.popular && (
            <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#D72B2B', color: '#fff', fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', padding: '4px 14px', borderRadius: 100 }}>
              MOST POPULAR
            </div>
          )}
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, letterSpacing: '0.08em', color: tier.popular ? '#D72B2B' : '#C0C0C0', marginBottom: 4 }}>{tier.name}</div>

          {/* Price with labour breakdown */}
          {tier.price > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 40, color: '#fff', letterSpacing: '0.04em', lineHeight: 1 }}>
                {fmt(tier.price)}
                <span style={{ fontSize: 16, color: '#555', fontFamily: 'Inter, sans-serif', marginLeft: 4 }}>inc. GST</span>
              </div>
              <div style={{ marginTop: 8, padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 6, fontSize: 12, color: '#555', lineHeight: 1.8 }}>
                <div style={{ color: '#D72B2B', fontWeight: 600, marginBottom: 4 }}>Price Breakdown:</div>
                <div>Labour: {tier.labourHours}hr × ${tier.labourRate}/hr = <span style={{ color: '#C0C0C0' }}>${(tier.labourHours * tier.labourRate).toFixed(2)}</span></div>
                <div>Parts allowance: <span style={{ color: '#C0C0C0' }}>${tier.partsAllowance}</span></div>
                <div>GST ({tier.gst}%): <span style={{ color: '#C0C0C0' }}>${(tier.price / 11).toFixed(2)}</span></div>
              </div>
            </div>
          )}
          {tier.price === 0 && (
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#888', marginBottom: 16 }}>Price on Application</div>
          )}

          <ul className="reddot-list" style={{ marginBottom: 20 }}>
            {tier.includes.map(item => <li key={item}>{item}</li>)}
          </ul>

          <Link href={`/book?service=${service.id}&tier=${tier.name.toLowerCase()}`} className={tier.popular ? 'btn-red' : 'btn-outline-silver'} style={{ width: '100%', justifyContent: 'center', fontSize: 13 }}>
            Book {tier.name}
          </Link>
        </div>
      ))}
    </div>
  );
}

function ServiceSection({ service, index }: { service: Service; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <section id={service.id} style={{ padding: '80px 0', background: isEven ? '#0A0A0A' : '#0E0E0E', position: 'relative' }}>
      {!isEven && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, rgba(215,43,43,0.3), transparent)' }} />}
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          {/* Image side (placeholder) */}
          <div style={{ order: isEven ? 0 : 1 }}>
            <div style={{ height: 340, borderRadius: 16, background: `linear-gradient(135deg, #1A1A1A, #111)`, border: '1px solid rgba(215,43,43,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 50%, rgba(215,43,43,0.1), transparent 65%)' }} />
              <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: 80, marginBottom: 12 }}>{service.icon}</div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: '#C0C0C0', letterSpacing: '0.1em' }}>{service.name}</div>
              </div>
              <div style={{ position: 'absolute', bottom: 16, left: 16, padding: '8px 16px', background: 'rgba(215,43,43,0.9)', borderRadius: 6 }}>
                <span style={{ color: '#fff', fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: '0.06em' }}>From {fmt(service.startingPrice)}</span>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div style={{ order: isEven ? 1 : 0 }}>
            <span className="badge" style={{ marginBottom: 12 }}>{service.category === 'mechanical' ? 'Mechanical' : service.category === 'tyres' ? 'Tyres' : service.category === 'protection' ? 'Protection' : 'Diagnostics'}</span>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(36px, 4vw, 52px)', letterSpacing: '0.04em', color: '#fff', marginBottom: 12, lineHeight: 1.05 }}>
              {service.name}
            </h2>
            <p style={{ color: '#888', fontSize: 15, lineHeight: 1.8, marginBottom: 24 }}>{service.description}</p>

            <div>
              <div style={{ fontSize: 12, color: '#D72B2B', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Whats Included:</div>
              <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, listStyle: 'none', padding: 0 }}>
                {service.includes.map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: '#C0C0C0' }}>
                    <CheckCircle size={14} color="#D72B2B" style={{ flexShrink: 0, marginTop: 2 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <Link href={`/book?service=${service.id}`} className="btn-red">Book This Service</Link>
              <a href={`tel:${BUSINESS_INFO_PHONE}`} className="btn-outline-silver">Call for Quote</a>
            </div>
          </div>
        </div>

        {/* Tier cards */}
        <TierCards service={service} />
      </div>
    </section>
  );
}

const BUSINESS_INFO_PHONE = '(02) 9000 1234';

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 60, background: '#0A0A0A', textAlign: 'center', borderBottom: '3px solid #D72B2B', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(215,43,43,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(215,43,43,0.03) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="badge" style={{ marginBottom: 16 }}>Our Services</div>
          <h1 className="chrome-text" style={{ fontSize: 'clamp(52px, 8vw, 96px)', marginBottom: 16 }}>
            WHAT WE DO BEST
          </h1>
          <p style={{ color: '#888', fontSize: 16, maxWidth: 540, margin: '0 auto 32px' }}>
            From your weekly driver to your weekend toy — we service all makes and models with the same level of care and precision.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            {SERVICES.map(s => (
              <a key={s.id} href={`#${s.id}`} className="service-chip" style={{ padding: '8px 18px', borderRadius: 100, border: '1px solid rgba(215,43,43,0.3)', color: '#C0C0C0', textDecoration: 'none', fontSize: 13, fontWeight: 500, transition: 'all 0.2s' }}>
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      {SERVICES.map((service, i) => (
        <ServiceSection key={service.id} service={service} index={i} />
      ))}

      {/* CTA Bottom */}
      <section style={{ background: '#D72B2B', padding: '72px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(40px, 6vw, 72px)', color: '#fff', letterSpacing: '0.04em', marginBottom: 16 }}>
            READY TO BOOK?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, marginBottom: 32 }}>Takes under 2 minutes. Get confirmed via SMS & email.</p>
          <Link href="/book" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0A0A0A', color: '#fff', textDecoration: 'none', padding: '18px 48px', borderRadius: 4, fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 15, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Book Online Now →
          </Link>
        </div>
      </section>
    </>
  );
}
