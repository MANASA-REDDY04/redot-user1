import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Before and after gallery for car detailing, ceramic coating, and mechanical work at RedDot Auto Care, Blacktown NSW.',
};

const GALLERY_ITEMS = [
  { category: 'Ceramic Coating', before: 'Faded, dull paint with swirl marks and water spots', after: 'Deep gloss, hydrophobic 9H ceramic finish', tag: 'after', size: 'large' },
  { category: 'Paint Correction', before: 'Heavy swirl marks from machine car wash', after: 'Mirror-perfect single-stage correction', tag: 'before', size: 'small' },
  { category: 'Full Detail', before: 'Dirty, neglected interior with stained seats', after: 'Showroom-clean interior, conditioned leather', tag: 'after', size: 'small' },
  { category: 'Engine Repair', before: 'Cracked head gasket, coolant leak', after: 'Full head gasket replacement + gasket seal', tag: 'after', size: 'medium' },
  { category: 'Wheel Alignment', before: 'Uneven tyre wear, pulling to the left', after: 'Laser-aligned to factory spec', tag: 'after', size: 'small' },
  { category: 'Tyre Fitment', before: 'Bald tyres with cracked sidewalls', after: 'New Bridgestone Turanza T005 fitted & balanced', tag: 'after', size: 'medium' },
  { category: 'Paint Protection Film', before: 'Stone chips on bonnet and front bumper', after: 'Invisible PPF applied, paint protected', tag: 'after', size: 'large' },
  { category: 'Log Book Service', before: 'Sludgy old oil, clogged filter', after: 'Fresh synthetic oil, all filters replaced', tag: 'after', size: 'small' },
  { category: 'Suspension Repair', before: 'Worn shocks, bouncey & unsafe handling', after: 'New struts & springs — like new on road', tag: 'after', size: 'small' },
  { category: 'Detailing — SUV', before: 'Mud-covered interior, pet hair everywhere', after: 'Steam cleaned, vacuumed, deodorised', tag: 'after', size: 'medium' },
  { category: 'Brake Service', before: 'Grinding metal-on-metal brakes', after: 'New EBC pads and rotors — stops on a dime', tag: 'after', size: 'small' },
  { category: 'Ceramic Coating — Sports', before: 'Stock clear coat on new Subaru WRX', after: 'Dual-layer 9H coat, 3-year protection', tag: 'after', size: 'medium' },
];

const CATEG_FILTERS = ['All', 'Ceramic Coating', 'Detailing', 'Mechanical', 'Tyres', 'Protection'];

const COLOR_MAP: Record<string, string> = {
  'Ceramic Coating': '#1A0800',
  'Paint Correction': '#1A0010',
  'Full Detail': '#001A0A',
  'Engine Repair': '#100A00',
  'Wheel Alignment': '#0A0A1A',
  'Tyre Fitment': '#001010',
  'Paint Protection Film': '#0D0A1A',
  'Log Book Service': '#080E08',
  'Suspension Repair': '#100808',
  'Detailing — SUV': '#001A10',
  'Brake Service': '#150005',
  'Ceramic Coating — Sports': '#1A0A00',
};

function GalleryCard({ item }: { item: typeof GALLERY_ITEMS[0] }) {
  const bg = COLOR_MAP[item.category] || '#111';
  return (
    <div
      style={{
        background: bg,
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        gridColumn: item.size === 'large' ? 'span 2' : 'span 1',
        gridRow: item.size === 'large' ? 'span 2' : 'span 1',
        minHeight: item.size === 'large' ? 340 : 180,
        cursor: 'pointer',
        transition: 'transform 0.3s, box-shadow 0.3s',
      }}
      className="gallery-card-hover"
    >
      {/* Red gradient art */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 60% 40%, rgba(215,43,43,0.15), transparent 70%)` }} />

      {/* Car SVG icon */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -65%)', opacity: 0.07 }}>
        <svg width={item.size === 'large' ? 240 : 160} height={item.size === 'large' ? 120 : 80} viewBox="0 0 200 100" fill="none">
          <path d="M180 70 L160 40 Q140 20 110 18 L70 18 Q40 18 25 40 L10 70 Z" stroke="white" strokeWidth="3" fill="none" />
          <circle cx="45" cy="75" r="15" stroke="white" strokeWidth="3" fill="none" />
          <circle cx="155" cy="75" r="15" stroke="white" strokeWidth="3" fill="none" />
          <path d="M70 18 L80 45 L120 45 L130 18" stroke="white" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* Before/After badge */}
      <div style={{ position: 'absolute', top: 14, left: 14 }}>
        <div style={{ background: item.tag === 'after' ? '#D72B2B' : '#1A1A1A', color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 12px', borderRadius: 100, letterSpacing: '0.1em', textTransform: 'uppercase', border: item.tag === 'before' ? '1px solid rgba(255,255,255,0.2)' : 'none' }}>
          {item.tag === 'after' ? '✓ After' : 'Before'}
        </div>
      </div>

      {/* Content */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '32px 20px 18px', background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)' }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: item.size === 'large' ? 20 : 16, color: '#fff', letterSpacing: '0.06em', marginBottom: 4 }}>{item.category}</div>
        <div style={{ fontSize: 12, color: '#888', lineHeight: 1.5 }}>
          {item.tag === 'after' ? item.after : item.before}
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 130, paddingBottom: 60, background: '#0A0A0A', textAlign: 'center', borderBottom: '3px solid #D72B2B' }}>
        <div className="container">
          <div className="badge" style={{ marginBottom: 14 }}>Before & After</div>
          <h1 className="chrome-text" style={{ fontSize: 'clamp(52px, 8vw, 96px)', marginBottom: 14 }}>OUR WORK</h1>
          <p style={{ color: '#888', fontSize: 16, maxWidth: 540, margin: '0 auto' }}>
            Real results from real customers — ceramic coatings, detailing, mechanical repairs. Your car deserves to look its best.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section style={{ background: '#0E0E0E', padding: '28px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          {CATEG_FILTERS.map(f => (
            <button key={f}
              className={`gallery-filter-btn ${f === 'All' ? 'active' : ''}`}
              style={{ padding: '8px 20px', borderRadius: 100, border: f === 'All' ? 'none' : '1px solid rgba(255,255,255,0.08)', background: f === 'All' ? '#D72B2B' : 'transparent', color: f === 'All' ? '#fff' : '#888', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s' }}>
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Masonry Grid */}
      <section style={{ background: '#0A0A0A', padding: '56px 0 96px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, gridAutoRows: '180px' }}>
            {GALLERY_ITEMS.map((item, i) => (
              <GalleryCard key={i} item={item} />
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: 64 }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(36px, 5vw, 56px)', color: '#fff', letterSpacing: '0.04em', marginBottom: 12 }}>
              WANT RESULTS LIKE THESE?
            </div>
            <p style={{ color: '#888', fontSize: 15, marginBottom: 28 }}>Book a detailing or ceramic coating package and see the difference.</p>
            <Link href="/book?service=ceramic-coating" className="btn-red" style={{ fontSize: 15, padding: '16px 40px' }}>
              Book Ceramic Coating →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
