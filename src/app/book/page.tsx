'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, ChevronRight, Calendar, Clock, Upload } from 'lucide-react';
import { SERVICES, BOOKED_SLOTS, TIME_SLOTS, BUSINESS_INFO } from '@/lib/data';
import { BookingFormData } from '@/lib/types';

// ─── Step Indicator ─────────────────────────────────────────────────────────────
function StepBar({ current, total }: { current: number; total: number }) {
  const steps = ['Service', 'Vehicle', 'Date & Time', 'Your Details', 'Confirm'];
  return (
    <div style={{ marginBottom: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 16, left: 0, right: 0, height: 2, background: '#1A1A1A', zIndex: 0 }} />
        <div style={{ position: 'absolute', top: 16, left: 0, height: 2, background: '#D72B2B', transition: 'width 0.4s', width: `${((current - 1) / (total - 1)) * 100}%`, zIndex: 1 }} />
        {steps.map((step, i) => {
          const n = i + 1;
          const done = n < current;
          const active = n === current;
          return (
            <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 2, flexShrink: 0 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: done ? '#D72B2B' : active ? '#D72B2B' : '#1A1A1A', border: active ? '2px solid #D72B2B' : done ? 'none' : '2px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                {done ? <CheckCircle size={16} color="#fff" /> : <span style={{ fontSize: 13, fontWeight: 700, color: active ? '#fff' : '#555' }}>{n}</span>}
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: active ? '#C0C0C0' : done ? '#D72B2B' : '#444', whiteSpace: 'nowrap' }}>{step}</span>
            </div>
          );
        })}
      </div>
      <div className="progress-bar" style={{ marginTop: 20 }}>
        <div className="progress-fill" style={{ width: `${((current - 1) / (total - 1)) * 100}%` }} />
      </div>
    </div>
  );
}

// ─── Step 1: Service Selection ──────────────────────────────────────────────────
function Step1({ data, onChange }: { data: BookingFormData; onChange: (d: Partial<BookingFormData>) => void }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>SELECT A SERVICE</h2>
      <p style={{ color: '#888', fontSize: 14, marginBottom: 28 }}>Choose the service type and package that best suits your needs.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        {SERVICES.map(service => (
          <div key={service.id}
            onClick={() => onChange({ serviceId: service.id })}
            style={{ padding: '16px 20px', borderRadius: 8, border: data.serviceId === service.id ? '2px solid #D72B2B' : '1px solid rgba(255,255,255,0.07)', background: data.serviceId === service.id ? 'rgba(215,43,43,0.06)' : '#111', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, transition: 'all 0.2s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 28, width: 44, textAlign: 'center' }}>{service.icon}</span>
              <div>
                <div style={{ fontWeight: 600, color: '#fff', fontSize: 15 }}>{service.name}</div>
                <div style={{ color: '#555', fontSize: 13, marginTop: 2 }}>{service.shortDesc}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ color: '#D72B2B', fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.04em' }}>from ${service.startingPrice}</div>
              {data.serviceId === service.id && <CheckCircle size={16} color="#D72B2B" />}
            </div>
          </div>
        ))}
      </div>

      {/* Tier selection */}
      {data.serviceId && (
        <div>
          <label className="label-dark" style={{ marginBottom: 12 }}>Select Package</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {SERVICES.find(s => s.id === data.serviceId)?.tiers.map(tier => (
              <div key={tier.name}
                onClick={() => onChange({ tier: tier.name })}
                style={{ padding: '16px', borderRadius: 8, border: data.tier === tier.name ? '2px solid #D72B2B' : '1px solid rgba(255,255,255,0.07)', background: data.tier === tier.name ? 'rgba(215,43,43,0.08)' : '#111', cursor: 'pointer', textAlign: 'center', position: 'relative' }}>
                {tier.popular && <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', background: '#D72B2B', color: '#fff', fontSize: 9, fontWeight: 700, padding: '2px 10px', borderRadius: 100, letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>POPULAR</div>}
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: data.tier === tier.name ? '#D72B2B' : '#C0C0C0', letterSpacing: '0.06em' }}>{tier.name}</div>
                {tier.price > 0 && (
                  <>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: '#fff', letterSpacing: '0.04em' }}>${tier.price}</div>
                    <div style={{ fontSize: 10, color: '#555', marginTop: 4 }}>
                      Labour: {tier.labourHours}hr × ${tier.labourRate}/hr
                    </div>
                  </>
                )}
                {tier.price === 0 && <div style={{ color: '#888', fontSize: 13 }}>Price on Application</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step 2: Vehicle ────────────────────────────────────────────────────────────
function Step2({ data, onChange }: { data: BookingFormData; onChange: (d: Partial<BookingFormData>) => void }) {
  const v = data.vehicle;
  const set = (k: string, val: string) => onChange({ vehicle: { ...v, [k]: val } });
  const fields = [
    { id: 'v-make', key: 'make', label: 'Make', placeholder: 'e.g. Toyota' },
    { id: 'v-model', key: 'model', label: 'Model', placeholder: 'e.g. Camry' },
    { id: 'v-year', key: 'year', label: 'Year', placeholder: 'e.g. 2020' },
    { id: 'v-rego', key: 'rego', label: 'Registration', placeholder: 'e.g. ABC123' },
    { id: 'v-odo', key: 'odometer', label: 'Odometer (km)', placeholder: 'e.g. 45000' },
    { id: 'v-vin', key: 'vin', label: 'VIN (optional)', placeholder: 'Vehicle ID Number' },
  ];
  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>YOUR VEHICLE</h2>
      <p style={{ color: '#888', fontSize: 14, marginBottom: 28 }}>Tell us about the car youre bringing in.</p>
      <div className="responsive-form-grid">
        {fields.map(f => (
          <div key={f.key}>
            <label htmlFor={f.id} className="label-dark">{f.label}</label>
            <input id={f.id} type="text" placeholder={f.placeholder} className="input-dark"
              value={v[f.key as keyof typeof v] || ''}
              onChange={e => set(f.key, e.target.value)} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Step 3: Date & Time ────────────────────────────────────────────────────────
function Step3({ data, onChange }: { data: BookingFormData; onChange: (d: Partial<BookingFormData>) => void }) {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const monthName = new Date(year, month, 1).toLocaleString('en-AU', { month: 'long' });

  const isBooked = (d: string, t: string) => BOOKED_SLOTS.some(s => s.date === d && s.time === t);
  const isSunday = (day: number) => new Date(year, month, day).getDay() === 0;
  const isPast = (day: number) => new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const formatDate = (day: number) => `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>PICK A DATE & TIME</h2>
      <p style={{ color: '#888', fontSize: 14, marginBottom: 24 }}>Select an available slot. Red = booked. Grey = unavailable.</p>

      {/* Calendar */}
      <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <button onClick={() => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); }}
            style={{ background: 'none', border: '1px solid #333', borderRadius: 6, color: '#C0C0C0', padding: '6px 12px', cursor: 'pointer' }}>←</button>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: '0.08em', color: '#C0C0C0' }}>{monthName} {year}</div>
          <button onClick={() => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); }}
            style={{ background: 'none', border: '1px solid #333', borderRadius: 6, color: '#C0C0C0', padding: '6px 12px', cursor: 'pointer' }}>→</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' }}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} style={{ fontSize: 11, color: '#555', fontWeight: 700, letterSpacing: '0.08em', padding: '4px 0 8px' }}>{d}</div>
          ))}
          {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
            const dStr = formatDate(day);
            const disabled = isPast(day) || isSunday(day);
            const selected = data.date === dStr;
            return (
              <button key={day}
                onClick={() => !disabled && onChange({ date: dStr, time: '' })}
                disabled={disabled}
                style={{ aspectRatio: '1', borderRadius: 6, border: selected ? '2px solid #D72B2B' : 'none', background: selected ? '#D72B2B' : disabled ? '#0D0D0D' : '#1A1A1A', color: selected ? '#fff' : disabled ? '#333' : '#C0C0C0', cursor: disabled ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 500, transition: 'all 0.15s' }}>
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      {data.date && (
        <div>
          <label className="label-dark" style={{ marginBottom: 12 }}>Available Times for {new Date(data.date + 'T12:00:00').toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' })}</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 10 }}>
            {TIME_SLOTS.map(slot => {
              const booked = isBooked(data.date, slot);
              const selected = data.time === slot;
              return (
                <button key={slot}
                  onClick={() => !booked && onChange({ time: slot })}
                  disabled={booked}
                  style={{ padding: '12px 8px', borderRadius: 8, border: selected ? '2px solid #D72B2B' : booked ? 'none' : '1px solid rgba(255,255,255,0.1)', background: selected ? '#D72B2B' : booked ? '#0D0D0D' : '#111', color: selected ? '#fff' : booked ? '#2A2A2A' : '#C0C0C0', cursor: booked ? 'not-allowed' : 'pointer', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  <Clock size={12} />
                  {slot}
                  {booked && <span style={{ fontSize: 8, color: '#444', display: 'block' }}>Full</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step 4: Customer Details ───────────────────────────────────────────────────
function Step4({ data, onChange }: { data: BookingFormData; onChange: (d: Partial<BookingFormData>) => void }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>YOUR DETAILS</h2>
      <p style={{ color: '#888', fontSize: 14, marginBottom: 28 }}>We&apos;ll send your booking confirmation, SMS & email reminder here.</p>

      <div className="responsive-form-grid" style={{ marginBottom: 16 }}>
        <div>
          <label htmlFor="fname" className="label-dark">First Name</label>
          <input id="fname" type="text" className="input-dark" placeholder="John" value={data.firstName} onChange={e => onChange({ firstName: e.target.value })} />
        </div>
        <div>
          <label htmlFor="lname" className="label-dark">Last Name</label>
          <input id="lname" type="text" className="input-dark" placeholder="Smith" value={data.lastName} onChange={e => onChange({ lastName: e.target.value })} />
        </div>
        <div>
          <label htmlFor="bphone" className="label-dark">Mobile Number</label>
          <input id="bphone" type="tel" className="input-dark" placeholder="0412 000 000" value={data.phone} onChange={e => onChange({ phone: e.target.value })} />
        </div>
        <div>
          <label htmlFor="bemail" className="label-dark">Email Address</label>
          <input id="bemail" type="email" className="input-dark" placeholder="john@email.com" value={data.email} onChange={e => onChange({ email: e.target.value })} />
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label htmlFor="bnotes" className="label-dark">Additional Notes (optional)</label>
        <textarea id="bnotes" className="input-dark" placeholder="Any specific concerns, requests, or details about your vehicle..." rows={4} style={{ resize: 'vertical' }} value={data.notes} onChange={e => onChange({ notes: e.target.value })} />
      </div>

      {/* Photo upload */}
      <div style={{ marginBottom: 24 }}>
        <label className="label-dark" style={{ marginBottom: 10 }}>Upload Photos (optional)</label>
        <label htmlFor="photo-upload" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '28px', border: '2px dashed rgba(215,43,43,0.3)', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s', background: 'rgba(215,43,43,0.02)' }}
          onMouseEnter={e => e.currentTarget.style.borderColor = '#D72B2B'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(215,43,43,0.3)'}
        >
          <Upload size={28} color="#D72B2B" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: '#C0C0C0', fontSize: 14, fontWeight: 600 }}>Click to upload or drag & drop</div>
            <div style={{ color: '#555', fontSize: 12, marginTop: 4 }}>JPG, PNG, HEIC up to 20MB each</div>
          </div>
          <input id="photo-upload" type="file" multiple accept="image/*" style={{ display: 'none' }}
            onChange={e => onChange({ photos: Array.from(e.target.files || []) })} />
        </label>
        {data.photos.length > 0 && (
          <div style={{ marginTop: 10, fontSize: 13, color: '#22c55e' }}>✓ {data.photos.length} photo(s) attached</div>
        )}
      </div>

      {/* Reminder opt-in */}
      <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, padding: '16px 20px' }}>
        <div style={{ fontSize: 12, color: '#D72B2B', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Reminders & Notifications</div>
        {[
          { id: 'sms-reminder', key: 'smsReminder', label: 'Yes, send me SMS booking confirmation & service reminders' },
          { id: 'email-reminder', key: 'emailReminder', label: 'Yes, send me email confirmation & future service reminders' },
        ].map(opt => (
          <label key={opt.id} htmlFor={opt.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, cursor: 'pointer' }}>
            <input id={opt.id} type="checkbox" checked={data[opt.key as 'smsReminder' | 'emailReminder']} onChange={e => onChange({ [opt.key]: e.target.checked })}
              style={{ accentColor: '#D72B2B', width: 16, height: 16 }} />
            <span style={{ fontSize: 13, color: '#888' }}>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

// ─── Step 5: Confirmation ───────────────────────────────────────────────────────
function Step5({ data }: { data: BookingFormData }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const service = SERVICES.find(s => s.id === data.serviceId);
  const tier = service?.tiers.find(t => t.name === data.tier);
  const [bookingRef] = useState(() => `BK-${Date.now().toString().slice(-6)}`);

  const labourTotal = tier ? tier.labourRate * tier.labourHours : 0;
  const partsAllowance = tier?.partsAllowance || 0;
  const subtotal = (tier?.price || 0) / 1.1; // ex GST
  const gst = subtotal * 0.1;

  const calEvent = () => {
    if (!data.date || !data.time) return;
    const start = `${data.date}T${data.time}:00`;
    const end = `${data.date}T${String(parseInt(data.time) + 1).padStart(2, '0')}:00:00`;
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('RedDot Auto Care — ' + service?.name)}&dates=${start.replace(/[-:]/g, '')}/${end.replace(/[-:]/g, '')}&details=${encodeURIComponent('Booking Ref: ' + bookingRef)}&location=${encodeURIComponent('14 Motoring Way, Blacktown NSW 2148')}`;
    window.open(url, '_blank');
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setPaymentSuccess(true);
      setTimeout(() => {
        setShowCheckout(false);
        setPaymentSuccess(false);
      }, 2000);
    }, 1000);
  };

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(34,197,94,0.12)', border: '2px solid #22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
          <CheckCircle size={36} color="#22c55e" />
        </div>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>BOOKING SUBMITTED!</h2>
        <p style={{ color: '#888', fontSize: 14 }}>We&apos;ll confirm your booking within 30 minutes via {data.smsReminder ? 'SMS &' : ''} email.</p>
      </div>

      {/* Booking reference card */}
      <div style={{ background: '#111', border: '1px solid rgba(215,43,43,0.2)', borderRadius: 12, padding: 28, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: '0.08em', color: '#fff' }}>BOOKING SUMMARY</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: '#D72B2B', letterSpacing: '0.06em' }}>{bookingRef}</div>
        </div>

        <div className="responsive-form-grid" style={{ marginBottom: 24 }}>
          {[
            { label: 'Customer', value: `${data.firstName} ${data.lastName}` },
            { label: 'Phone', value: data.phone },
            { label: 'Service', value: service?.name || '—' },
            { label: 'Package', value: data.tier },
            { label: 'Vehicle', value: `${data.vehicle.year} ${data.vehicle.make} ${data.vehicle.model}` },
            { label: 'Registration', value: data.vehicle.rego },
            { label: 'Date', value: data.date ? new Date(data.date + 'T12:00:00').toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—' },
            { label: 'Time', value: data.time ? `${data.time} AEST` : '—' },
          ].map(row => (
            <div key={row.label}>
              <div style={{ fontSize: 10, color: '#555', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{row.label}</div>
              <div style={{ color: '#C0C0C0', fontWeight: 500, fontSize: 14, marginTop: 4 }}>{row.value}</div>
            </div>
          ))}
        </div>

        {/* Estimated invoice */}
        {tier && tier.price > 0 && (
          <div style={{ background: '#0D0D0D', borderRadius: 8, overflow: 'hidden' }}>
            <div style={{ padding: '10px 16px', background: 'rgba(215,43,43,0.08)', borderBottom: '1px solid rgba(215,43,43,0.2)', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#D72B2B' }}>
              ESTIMATED COST BREAKDOWN (inc. GST 10%)
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {[
                  { desc: `Labour — ${service?.name} (${tier.name})`, note: `${tier.labourHours}hr × $${tier.labourRate}/hr`, val: `$${labourTotal.toFixed(2)}` },
                  { desc: 'Parts & Materials', note: `Estimated allowance`, val: `$${partsAllowance.toFixed(2)}` },
                  { desc: 'Subtotal (ex. GST)', note: '', val: `$${subtotal.toFixed(2)}` },
                  { desc: 'GST (10%)', note: '', val: `$${gst.toFixed(2)}` },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: '10px 16px', color: '#888', fontSize: 13 }}>
                      {row.desc}
                      {row.note && <div style={{ fontSize: 11, color: '#444', marginTop: 2 }}>{row.note}</div>}
                    </td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', color: '#C0C0C0', fontWeight: 500, fontSize: 13 }}>{row.val}</td>
                  </tr>
                ))}
                <tr style={{ background: 'rgba(215,43,43,0.05)' }}>
                  <td style={{ padding: '12px 16px', color: '#fff', fontWeight: 700, fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: '0.04em' }}>TOTAL ESTIMATE (inc. GST)</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', color: '#D72B2B', fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: '0.04em' }}>${tier.price.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
            <div style={{ padding: '10px 16px', fontSize: 11, color: '#444' }}>* Final invoice may vary based on actual parts & additional work approved during service.</div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button onClick={calEvent} className="btn-outline-silver" style={{ flex: 1 }}>
          <Calendar size={15} /> Add to Calendar
        </button>
        {tier && tier.price > 0 && (
          <button onClick={() => setShowCheckout(true)} className="btn-red" style={{ flex: 1, justifyContent: 'center', background: '#10b981', borderColor: '#10b981' }}>
            Pay Now Securely
          </button>
        )}
        <Link href="/" className="btn-red" style={{ flex: tier && tier.price > 0 ? 'none' : 1, padding: tier && tier.price > 0 ? '12px 24px' : undefined, justifyContent: 'center' }}>
          Back to Home
        </Link>
      </div>

      {showCheckout && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#111', border: '1px solid #D72B2B', padding: 32, borderRadius: 12, width: '100%', maxWidth: 400, position: 'relative' }}>
            {!paymentSuccess ? (
              <>
                <button onClick={() => setShowCheckout(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}>
                  ✕
                </button>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#fff', marginBottom: 20 }}>Secure Checkout</div>
                <div style={{ marginBottom: 24, fontSize: 14, color: '#C0C0C0' }}>Total Est: <strong style={{ color: '#D72B2B', fontSize: 18 }}>${tier?.price?.toFixed(2)}</strong></div>
                <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>Card Number</label>
                    <input type="text" placeholder="0000 0000 0000 0000" className="input-dark" required style={{ width: '100%' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>Expiry (MM/YY)</label>
                      <input type="text" placeholder="12/26" className="input-dark" required style={{ width: '100%' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 4 }}>CVC</label>
                      <input type="text" placeholder="123" className="input-dark" required style={{ width: '100%' }} />
                    </div>
                  </div>
                  <button type="submit" className="btn-red" style={{ width: '100%', justifyContent: 'center', marginTop: 12, padding: '12px 0' }}>
                    Pay ${tier?.price?.toFixed(2)}
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <CheckCircle size={48} color="#10b981" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#10b981' }}>Payment Successful!</h3>
                <p style={{ color: '#888', fontSize: 14 }}>Thank you for your payment.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Left Info Panel ────────────────────────────────────────────────────────────
function InfoPanel() {
  return (
    <div style={{ background: '#111', borderRadius: 16, padding: 36, height: 'fit-content', position: 'sticky', top: 100 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <svg width="32" height="32" viewBox="0 0 42 42" fill="none">
          <polygon points="21,2 40,38 2,38" fill="#1A1A1A" stroke="#D72B2B" strokeWidth="2" />
          <circle cx="21" cy="27" r="6" fill="#D72B2B" />
        </svg>
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.08em', color: '#fff' }}>REDDOT AUTO CARE</div>
          <div style={{ fontSize: 10, color: '#D72B2B', letterSpacing: '0.12em', fontWeight: 600 }}>BOOK ONLINE</div>
        </div>
      </div>

      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, color: '#D72B2B', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Trading Hours</div>
        {BUSINESS_INFO.hours.map(h => (
          <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: 13 }}>
            <span style={{ color: '#888' }}>{h.day}</span>
            <span style={{ color: h.hours === 'Closed' ? '#D72B2B' : '#C0C0C0', fontWeight: 500 }}>{h.hours}</span>
          </div>
        ))}
      </div>

      <a href={`tel:${BUSINESS_INFO.phone}`} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', background: 'rgba(215,43,43,0.1)', border: '1px solid rgba(215,43,43,0.2)', borderRadius: 8, textDecoration: 'none', marginBottom: 20 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#D72B2B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#555', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Call Us Now</div>
          <div style={{ color: '#C0C0C0', fontWeight: 700, fontSize: 16 }}>{BUSINESS_INFO.phone}</div>
        </div>
      </a>

      <ul className="reddot-list">
        <li>SMS & email confirmation sent instantly</li>
        <li>No double-booking — slots updated in real-time</li>
        <li>Free quote, no obligation</li>
        <li>Same-day service available (call first)</li>
      </ul>
    </div>
  );
}

// ─── Main Booking Component ──────────────────────────────────────────────────────
function BookingForm() {
  const params = useSearchParams();
  const initService = params.get('service') || '';
  const initTier = (params.get('tier') || 'Standard') as 'Basic' | 'Standard' | 'Premium';

  const [step, setStep] = useState(1);
  const TOTAL = 5;

  const [form, setForm] = useState<BookingFormData>({
    serviceId: initService,
    tier: initTier,
    vehicle: { make: '', model: '', year: '', rego: '', odometer: '' },
    date: '',
    time: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    notes: '',
    photos: [],
    smsReminder: true,
    emailReminder: true,
  });

  const update = (partial: Partial<BookingFormData>) => setForm(p => ({ ...p, ...partial }));

  const canProceed = () => {
    if (step === 1) return !!form.serviceId && !!form.tier;
    if (step === 2) return !!(form.vehicle.make && form.vehicle.model && form.vehicle.year && form.vehicle.rego && form.vehicle.odometer);
    if (step === 3) return !!(form.date && form.time);
    if (step === 4) return !!(form.firstName && form.lastName && form.phone && form.email);
    return true;
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
      <div className="responsive-layout-grid">
        <InfoPanel />
        <div style={{ background: '#111', borderRadius: 16, padding: 40 }}>
          <StepBar current={step} total={TOTAL} />

          {step === 1 && <Step1 data={form} onChange={update} />}
          {step === 2 && <Step2 data={form} onChange={update} />}
          {step === 3 && <Step3 data={form} onChange={update} />}
          {step === 4 && <Step4 data={form} onChange={update} />}
          {step === 5 && <Step5 data={form} />}

          {step < TOTAL && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 40, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {step > 1 ? (
                <button onClick={() => setStep(s => s - 1)} className="btn-outline-silver" style={{ fontSize: 13 }}>
                  ← Back
                </button>
              ) : <div />}
              <button
                onClick={() => canProceed() && setStep(s => s + 1)}
                disabled={!canProceed()}
                className="btn-red"
                style={{ opacity: canProceed() ? 1 : 0.4, cursor: canProceed() ? 'pointer' : 'not-allowed' }}
              >
                {step === 4 ? 'Confirm Booking' : 'Continue'} <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <>
      <section style={{ paddingTop: 120, paddingBottom: 40, background: '#0A0A0A', textAlign: 'center', borderBottom: '3px solid #D72B2B' }}>
        <div className="container">
          <h1 className="chrome-text" style={{ fontSize: 'clamp(48px, 7vw, 80px)', marginBottom: 12 }}>BOOK ONLINE</h1>
          <p style={{ color: '#888', fontSize: 15 }}>Complete the form below — takes under 2 minutes.</p>
        </div>
      </section>
      <section style={{ background: '#0A0A0A', padding: '56px 0 96px' }}>
        <Suspense fallback={<div style={{ color: '#888', textAlign: 'center', padding: 40 }}>Loading...</div>}>
          <BookingForm />
        </Suspense>
      </section>
    </>
  );
}
