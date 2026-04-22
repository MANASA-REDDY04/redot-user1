'use client';
import { useState } from 'react';
import Link from 'next/link';
import { LogIn, Car, ChevronRight, Clock, FileText, User, AlertTriangle } from 'lucide-react';
import { MOCK_VEHICLES } from '@/lib/data';
import { VehicleRecord, ServiceHistoryJob } from '@/lib/types';
import InvoiceView from '@/components/InvoiceView';

// ─── Login Screen ───────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'demo@reddot.com' && pass === 'demo1234') {
      onLogin();
    } else {
      setErr('For demo: use demo@reddot.com / demo1234');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 24px 80px' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <svg width="52" height="52" viewBox="0 0 42 42" fill="none" style={{ margin: '0 auto 16px' }}>
            <polygon points="21,2 40,38 2,38" fill="#1A1A1A" stroke="#D72B2B" strokeWidth="2" />
            <circle cx="21" cy="27" r="6" fill="#D72B2B" />
          </svg>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 40, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>SERVICE HISTORY PORTAL</h1>
          <p style={{ color: '#888', fontSize: 14 }}>Log in to view your vehicle's full service history, past invoices, and upcoming reminders.</p>
        </div>

        <div style={{ background: '#111', border: '1px solid rgba(215,43,43,0.15)', borderRadius: 16, padding: 40 }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label htmlFor="portal-email" className="label-dark">Email Address</label>
              <input id="portal-email" type="email" className="input-dark" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="portal-password" className="label-dark">Password</label>
              <input id="portal-password" type="password" className="input-dark" placeholder="••••••••" value={pass} onChange={e => setPass(e.target.value)} required />
            </div>

            {err && (
              <div style={{ background: 'rgba(215,43,43,0.08)', border: '1px solid rgba(215,43,43,0.2)', borderRadius: 6, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#D72B2B' }}>
                <AlertTriangle size={14} /> {err}
              </div>
            )}

            <button type="submit" className="btn-red" id="portal-login-btn" style={{ justifyContent: 'center', marginTop: 8 }}>
              <LogIn size={16} /> Sign In →
            </button>

            <div style={{ textAlign: 'center', fontSize: 12, color: '#555' }}>
              Don't have an account?{' '}
              <Link href="/contact" style={{ color: '#D72B2B', textDecoration: 'none', fontWeight: 600 }}>Contact us</Link>
              {' '}to get set up after your first service.
            </div>
          </form>
        </div>

        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <div style={{ padding: '12px 20px', background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.2)', borderRadius: 8, fontSize: 12, color: '#FBB924', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            🎯 Demo credentials: demo@reddot.com / demo1234
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Vehicle List ───────────────────────────────────────────────────────────────
function VehicleList({ vehicles, onSelect }: { vehicles: VehicleRecord[]; onSelect: (v: VehicleRecord) => void }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, letterSpacing: '0.06em', color: '#fff', marginBottom: 8 }}>YOUR VEHICLES</h2>
      <p style={{ color: '#888', fontSize: 14, marginBottom: 28 }}>Select a vehicle to view its full service history and invoices.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {vehicles.map(v => {
          const lastJob = v.jobs[0];
          return (
            <div key={v.id}
              onClick={() => onSelect(v)}
              style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '24px 28px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, transition: 'all 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#D72B2B'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(215,43,43,0.1)', border: '1px solid rgba(215,43,43,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Car size={24} color="#D72B2B" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: 17 }}>{v.year} {v.make} {v.model}</div>
                  <div style={{ color: '#555', fontSize: 13, marginTop: 4 }}>
                    Rego: <span style={{ color: '#C0C0C0' }}>{v.rego}</span>
                    {' · '}
                    {v.colour}
                    {' · '}
                    <span style={{ color: '#D72B2B' }}>{v.jobs.length} service{v.jobs.length !== 1 ? 's' : ''} on record</span>
                  </div>
                  {lastJob && (
                    <div style={{ fontSize: 12, color: '#444', marginTop: 4 }}>
                      Last service: {lastJob.service} on {new Date(lastJob.date).toLocaleDateString('en-AU')}
                    </div>
                  )}
                </div>
              </div>
              <ChevronRight size={20} color="#555" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Job Timeline ───────────────────────────────────────────────────────────────
function JobTimeline({ vehicle, onSelectJob, onBack }: { vehicle: VehicleRecord; onSelectJob: (j: ServiceHistoryJob) => void; onBack: () => void }) {
  return (
    <div>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24, padding: 0 }}>
        ← Back to My Vehicles
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, padding: '20px 24px', background: '#111', borderRadius: 12, border: '1px solid rgba(215,43,43,0.15)' }}>
        <Car size={32} color="#D72B2B" />
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: '#fff', letterSpacing: '0.04em' }}>{vehicle.year} {vehicle.make} {vehicle.model}</div>
          <div style={{ color: '#888', fontSize: 13 }}>Rego: {vehicle.rego} · {vehicle.colour}</div>
        </div>
      </div>

      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: '0.06em', color: '#fff', marginBottom: 24 }}>SERVICE TIMELINE</h2>

      <div style={{ position: 'relative', paddingLeft: 48 }}>
        <div style={{ position: 'absolute', left: 19, top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, #D72B2B 60%, transparent)' }} />

        {vehicle.jobs.map((job, i) => (
          <div key={job.id} style={{ position: 'relative', marginBottom: 24 }}>
            {/* Dot */}
            <div style={{ position: 'absolute', left: -36, top: 20, width: 16, height: 16, borderRadius: '50%', background: job.status === 'completed' ? '#D72B2B' : '#333', border: '2px solid #D72B2B', zIndex: 1, boxShadow: job.status === 'completed' ? '0 0 12px rgba(215,43,43,0.4)' : 'none' }} />

            <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '20px 24px', cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={() => onSelectJob(job)}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#D72B2B'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>{job.service}</div>
                  <div style={{ color: '#555', fontSize: 12, marginTop: 4, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={11} /> {new Date(job.date).toLocaleDateString('en-AU')}</span>
                    <span>Odometer: {job.odometer.toLocaleString()} km</span>
                    <span>Technician: {job.mechanic}</span>
                  </div>
                  {job.notes && <div style={{ fontSize: 12, color: '#888', marginTop: 8, padding: '6px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 4, borderLeft: '2px solid rgba(215,43,43,0.4)' }}>{job.notes}</div>}
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <StatusBadge status={job.status} />
                  <div style={{ color: '#D72B2B', fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, marginTop: 8, letterSpacing: '0.04em' }}>
                    ${job.invoice.total.toFixed(2)}
                  </div>
                  <div style={{ fontSize: 11, color: '#555' }}>{job.tier} Package</div>
                </div>
              </div>

              {/* Parts preview */}
              {job.partsUsed.length > 0 && (
                <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {job.partsUsed.map(p => (
                    <span key={p.partNo} style={{ fontSize: 11, color: '#555', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 4, padding: '3px 8px' }}>
                      {p.name} ×{p.qty}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 6, color: '#D72B2B', fontSize: 12, fontWeight: 600 }}>
                <FileText size={13} /> View Full Invoice →
              </div>
            </div>

            {/* Next service due */}
            {job.nextServiceDue && i === 0 && (
              <div style={{ marginTop: 12, padding: '12px 16px', background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.2)', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                <span style={{ color: '#FBB924', fontWeight: 600 }}>🔔 Next Service Due:</span>
                <span style={{ color: '#C0C0C0' }}>
                  {new Date(job.nextServiceDue.date).toLocaleDateString('en-AU')} · {job.nextServiceDue.odometer.toLocaleString()} km
                </span>
                <Link href="/book" className="btn-red" style={{ fontSize: 11, padding: '6px 16px' }}>Book Now</Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: ServiceHistoryJob['status'] }) {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    completed: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e', label: 'COMPLETED' },
    'in-progress': { bg: 'rgba(251,191,36,0.1)', color: '#FBB924', label: 'IN PROGRESS' },
    cancelled: { bg: 'rgba(100,100,100,0.1)', color: '#888', label: 'CANCELLED' },
  };
  const s = map[status] || map.completed;
  return <span style={{ background: s.bg, color: s.color, fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 100, letterSpacing: '0.1em' }}>{s.label}</span>;
}

// ─── Portal Root ────────────────────────────────────────────────────────────────
type View = 'vehicles' | 'timeline' | 'invoice';

export default function PortalPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [view, setView] = useState<View>('vehicles');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleRecord | null>(null);
  const [selectedJob, setSelectedJob] = useState<ServiceHistoryJob | null>(null);

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />;

  return (
    <>
      <section style={{ paddingTop: 100, paddingBottom: 40, background: '#0A0A0A', borderBottom: '3px solid #D72B2B' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="badge" style={{ marginBottom: 10 }}>Customer Portal</div>
              <h1 className="chrome-text" style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}>SERVICE HISTORY</h1>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', background: '#111', borderRadius: 8, border: '1px solid rgba(255,255,255,0.07)' }}>
                <User size={16} color="#D72B2B" />
                <span style={{ color: '#C0C0C0', fontSize: 13 }}>John Smith</span>
              </div>
              <button onClick={() => setLoggedIn(false)} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: '#888', padding: '10px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 12 }}>Sign Out</button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: '#0A0A0A', padding: '56px 0 96px' }}>
        <div className="container">
          {view === 'vehicles' && (
            <VehicleList
              vehicles={MOCK_VEHICLES}
              onSelect={v => { setSelectedVehicle(v); setView('timeline'); }}
            />
          )}
          {view === 'timeline' && selectedVehicle && (
            <JobTimeline
              vehicle={selectedVehicle}
              onBack={() => setView('vehicles')}
              onSelectJob={j => { setSelectedJob(j); setView('invoice'); }}
            />
          )}
          {view === 'invoice' && selectedJob && (
            <div>
              <button onClick={() => setView('timeline')} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 28, padding: 0 }}>
                ← Back to Service History
              </button>
              <InvoiceView invoice={selectedJob.invoice} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
