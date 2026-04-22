'use client';
import { useState } from 'react';
import { Upload, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/data';
import { SERVICES } from '@/lib/data';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '', files: [] as File[] });
  const [submitted, setSubmitted] = useState(false);
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section style={{ paddingTop: 120, paddingBottom: 60, background: '#0A0A0A', textAlign: 'center', borderBottom: '3px solid #D72B2B' }}>
        <div className="container">
          <div className="badge" style={{ marginBottom: 14 }}>Get in Touch</div>
          <h1 className="chrome-text" style={{ fontSize: 'clamp(52px, 8vw, 96px)', marginBottom: 14 }}>CONTACT US</h1>
          <p style={{ color: '#888', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
            Questions, quotes, or feedback — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section style={{ background: '#0A0A0A', padding: '64px 0 96px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'flex-start' }}>
            {/* Left: info + map */}
            <div>
              <div style={{ background: '#111', borderRadius: 16, border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden', marginBottom: 24 }}>
                {/* Map placeholder */}
                <div style={{ height: 280, background: 'linear-gradient(135deg, #0D1A0D, #0A0A0A)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(34,197,94,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.04) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#D72B2B', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', boxShadow: '0 0 0 8px rgba(215,43,43,0.2), 0 0 0 16px rgba(215,43,43,0.08)' }}>
                      <MapPin size={22} color="#fff" />
                    </div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: '#C0C0C0', letterSpacing: '0.08em' }}>REDDOT AUTO CARE</div>
                    <div style={{ color: '#555', fontSize: 13, marginTop: 4 }}>{BUSINESS_INFO.address}</div>
                    <a href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address)}`} target="_blank" rel="noreferrer"
                      style={{ display: 'inline-block', marginTop: 12, color: '#D72B2B', textDecoration: 'none', fontSize: 12, fontWeight: 600, padding: '6px 14px', border: '1px solid rgba(215,43,43,0.3)', borderRadius: 4 }}>
                      Open in Google Maps →
                    </a>
                  </div>
                </div>

                {/* Contact details */}
                <div style={{ padding: '28px 28px' }}>
                  {[
                    { icon: <Phone size={16} color="#D72B2B" />, label: 'Phone', value: BUSINESS_INFO.phone, href: `tel:${BUSINESS_INFO.phone}` },
                    { icon: <Mail size={16} color="#D72B2B" />, label: 'Email', value: BUSINESS_INFO.email, href: `mailto:${BUSINESS_INFO.email}` },
                    { icon: <MapPin size={16} color="#D72B2B" />, label: 'Address', value: BUSINESS_INFO.address, href: undefined },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 18 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(215,43,43,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</div>
                      <div>
                        <div style={{ fontSize: 10, color: '#555', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{item.label}</div>
                        {item.href ? (
                          <a href={item.href} style={{ color: '#C0C0C0', textDecoration: 'none', fontSize: 14, marginTop: 3, display: 'block' }}>{item.value}</a>
                        ) : (
                          <div style={{ color: '#C0C0C0', fontSize: 14, marginTop: 3 }}>{item.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div style={{ background: '#111', borderRadius: 12, border: '1px solid rgba(255,255,255,0.07)', padding: '24px 28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
                  <Clock size={16} color="#D72B2B" />
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.08em', color: '#C0C0C0' }}>TRADING HOURS</span>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {BUSINESS_INFO.hours.map(h => (
                      <tr key={h.day} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <td style={{ padding: '10px 0', color: '#888', fontSize: 13 }}>{h.day}</td>
                        <td style={{ padding: '10px 0', textAlign: 'right', color: h.hours === 'Closed' ? '#D72B2B' : '#C0C0C0', fontSize: 13, fontWeight: h.hours === 'Closed' ? 400 : 600 }}>{h.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div style={{ background: '#111', borderRadius: 16, border: '1px solid rgba(255,255,255,0.07)', padding: 40 }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(34,197,94,0.1)', border: '2px solid #22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <CheckCircle size={36} color="#22c55e" />
                  </div>
                  <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, color: '#fff', letterSpacing: '0.06em', marginBottom: 10 }}>ENQUIRY SENT!</h3>
                  <p style={{ color: '#888', fontSize: 14 }}>Thanks {form.name}! We'll be in touch within 2 business hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline-silver" style={{ marginTop: 24, fontSize: 13 }}>Send Another Enquiry</button>
                </div>
              ) : (
                <>
                  <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>SEND AN ENQUIRY</h2>
                  <p style={{ color: '#888', fontSize: 13, marginBottom: 28 }}>Fill in the form and we'll get back to you ASAP. You can also attach photos for a more accurate quote.</p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <div>
                        <label htmlFor="c-name" className="label-dark">Full Name</label>
                        <input id="c-name" type="text" className="input-dark" placeholder="John Smith" value={form.name} onChange={e => set('name', e.target.value)} required />
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="label-dark">Phone</label>
                        <input id="c-phone" type="tel" className="input-dark" placeholder="0412 000 000" value={form.phone} onChange={e => set('phone', e.target.value)} required />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="c-email" className="label-dark">Email</label>
                      <input id="c-email" type="email" className="input-dark" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} required />
                    </div>
                    <div>
                      <label htmlFor="c-service" className="label-dark">Service Enquiring About</label>
                      <select id="c-service" className="input-dark" value={form.service} onChange={e => set('service', e.target.value)}>
                        <option value="">Select a service (optional)</option>
                        {SERVICES.map(s => <option key={s.id} value={s.id} style={{ background: '#1A1A1A' }}>{s.name}</option>)}
                        <option value="other" style={{ background: '#1A1A1A' }}>Other / General Enquiry</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="c-message" className="label-dark">Message</label>
                      <textarea id="c-message" className="input-dark" placeholder="Describe your issue, request a quote, or ask us anything..." rows={5} style={{ resize: 'vertical' }} value={form.message} onChange={e => set('message', e.target.value)} required />
                    </div>

                    {/* File upload */}
                    <div>
                      <label className="label-dark" style={{ marginBottom: 10 }}>Attach Photos or Documents (optional)</label>
                      <label htmlFor="c-upload" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '22px', border: '2px dashed rgba(215,43,43,0.3)', borderRadius: 8, cursor: 'pointer', background: 'rgba(215,43,43,0.02)' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = '#D72B2B'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(215,43,43,0.3)'}>
                        <Upload size={22} color="#D72B2B" />
                        <div style={{ fontSize: 13, color: '#888' }}>Click to attach photos, documents, or videos</div>
                        <input id="c-upload" type="file" multiple accept="image/*,.pdf,.doc,.docx" style={{ display: 'none' }}
                          onChange={e => setForm(p => ({ ...p, files: Array.from(e.target.files || []) }))} />
                      </label>
                      {form.files.length > 0 && <div style={{ fontSize: 12, color: '#22c55e', marginTop: 8 }}>✓ {form.files.length} file(s) attached</div>}
                    </div>

                    <button type="submit" id="contact-submit" className="btn-red" style={{ justifyContent: 'center', marginTop: 8 }}>
                      Send Enquiry →
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA strip */}
      <section style={{ background: '#25D366', padding: '40px 0', textAlign: 'center' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#fff', letterSpacing: '0.04em' }}>PREFER WHATSAPP?</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>Send us a message — we reply within minutes during business hours.</div>
            </div>
            <a href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent("Hi! I'd like to get a quote.")}`} target="_blank" rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', color: '#25D366', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 15, textDecoration: 'none', padding: '14px 32px', borderRadius: 4, letterSpacing: '0.06em' }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>
              Chat on WhatsApp →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
