'use client';
import { useState } from 'react';
import { Invoice } from '@/lib/types';
import { BUSINESS_INFO } from '@/lib/data';
import { Printer, Download, CreditCard, X, CheckCircle } from 'lucide-react';

function fmt(n: number) {
  return n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD' });
}

export default function InvoiceView({ invoice }: { invoice: Invoice }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePrint = () => window.print();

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
      {/* Action bar (hidden on print) */}
      <div className="no-print" style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <button onClick={handlePrint} className="btn-outline-silver" style={{ fontSize: 13 }}>
          <Printer size={15} /> Print Invoice
        </button>
        <button className="btn-outline-silver" style={{ fontSize: 13 }}>
          <Download size={15} /> Download PDF
        </button>
        {invoice.status === 'unpaid' && (
          <button onClick={() => setShowCheckout(true)} className="btn-red" style={{ fontSize: 13, background: '#10b981', borderColor: '#10b981' }}>
            <CreditCard size={15} /> Pay Invoice Now
          </button>
        )}
      </div>

      {showCheckout && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#111', border: '1px solid #D72B2B', padding: 32, borderRadius: 12, width: '100%', maxWidth: 400, position: 'relative' }}>
            {!paymentSuccess ? (
              <>
                <button onClick={() => setShowCheckout(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}>
                  <X size={20} />
                </button>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: '#fff', marginBottom: 20 }}>Secure Checkout</div>
                <div style={{ marginBottom: 24, fontSize: 14, color: '#C0C0C0' }}>Amount Due: <strong style={{ color: '#D72B2B', fontSize: 18 }}>{fmt(invoice.amountDue)}</strong></div>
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
                    Pay {fmt(invoice.amountDue)}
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

      {/* Invoice Card */}
      <div id="invoice-doc" style={{ background: '#111', border: '1px solid rgba(215,43,43,0.15)', borderRadius: 12, overflow: 'hidden' }}>
        {/* Header band */}
        <div style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #111 100%)', borderBottom: '3px solid #D72B2B', padding: '32px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <svg width="36" height="36" viewBox="0 0 42 42" fill="none">
                <polygon points="21,2 40,38 2,38" fill="#1A1A1A" stroke="#D72B2B" strokeWidth="2" />
                <circle cx="21" cy="27" r="6" fill="#D72B2B" />
              </svg>
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, letterSpacing: '0.08em', color: '#fff' }}>REDDOT AUTO CARE</div>
                <div style={{ fontSize: 11, color: '#888', letterSpacing: '0.06em' }}>ABN: {BUSINESS_INFO.abn} · GST Registered</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: '#888', lineHeight: 1.8 }}>
              <div>{BUSINESS_INFO.address}</div>
              <div>{BUSINESS_INFO.phone} · {BUSINESS_INFO.email}</div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 40, letterSpacing: '0.06em', color: '#D72B2B', lineHeight: 1 }}>TAX INVOICE</div>
            <div style={{ fontSize: 14, color: '#C0C0C0', fontWeight: 700, marginTop: 4 }}>{invoice.id}</div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 8, lineHeight: 1.8 }}>
              <div>Date: <span style={{ color: '#C0C0C0' }}>{new Date(invoice.date).toLocaleDateString('en-AU')}</span></div>
              <div>Booking Ref: <span style={{ color: '#C0C0C0' }}>{invoice.bookingRef}</span></div>
              <div>Status: <StatusPill status={invoice.status} /></div>
            </div>
          </div>
        </div>

        <div style={{ padding: '32px 40px' }}>
          {/* Bill to + Vehicle */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 32 }}>
            <div>
              <div style={{ fontSize: 10, color: '#D72B2B', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>Bill To</div>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: 15 }}>{invoice.customer.name}</div>
              <div style={{ color: '#888', fontSize: 13, lineHeight: 1.8 }}>
                <div>{invoice.customer.phone}</div>
                <div>{invoice.customer.email}</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: '#D72B2B', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>Vehicle Details</div>
              <table style={{ fontSize: 13, borderCollapse: 'collapse', width: '100%' }}>
                {[
                  ['Vehicle', `${invoice.vehicle.year} ${invoice.vehicle.make} ${invoice.vehicle.model}`],
                  ['Registration', invoice.vehicle.rego],
                  ['Odometer', `${Number(invoice.vehicle.odometer).toLocaleString()} km`],
                  ['Service', invoice.service],
                  ['Package', invoice.tier],
                  ['Technician', invoice.mechanic],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <td style={{ color: '#555', paddingRight: 12, paddingBottom: 4, whiteSpace: 'nowrap' }}>{k}:</td>
                    <td style={{ color: '#C0C0C0', fontWeight: 500, paddingBottom: 4 }}>{v}</td>
                  </tr>
                ))}
              </table>
            </div>
          </div>

          {/* Labour Summary Box */}
          <div style={{ background: 'rgba(215,43,43,0.06)', border: '1px solid rgba(215,43,43,0.2)', borderRadius: 8, padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            <LabourStat label="Labour Rate" value={`${fmt(invoice.labourRate)} / hr`} />
            <LabourStat label="Hours Billed" value={`${invoice.labourHours} hrs`} />
            <LabourStat label="Labour Total" value={fmt(invoice.labourTotal)} highlight />
            <LabourStat label="GST Rate" value={`${invoice.gstRate}%`} />
          </div>

          {/* Line Items Table */}
          <table className="invoice-table" style={{ width: '100%', borderCollapse: 'collapse', background: '#0D0D0D', borderRadius: 8, overflow: 'hidden' }}>
            <thead>
              <tr>
                <th>Description</th>
                <th style={{ textAlign: 'center' }}>Type</th>
                <th style={{ textAlign: 'right' }}>Qty</th>
                <th style={{ textAlign: 'right' }}>Unit Price</th>
                <th style={{ textAlign: 'right' }}>Total (ex. GST)</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lineItems.map((item, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)' }}>
                  <td style={{ color: '#fff', fontWeight: item.type === 'labour' ? 600 : 400 }}>
                    {item.type === 'labour' && <span style={{ display: 'inline-block', width: 8, height: 8, background: '#D72B2B', borderRadius: '50%', marginRight: 8, verticalAlign: 'middle' }} />}
                    {item.description}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <TypeBadge type={item.type} />
                  </td>
                  <td style={{ textAlign: 'right', color: '#C0C0C0' }}>{item.qty}</td>
                  <td style={{ textAlign: 'right', color: '#C0C0C0' }}>{fmt(item.unitPrice)}</td>
                  <td style={{ textAlign: 'right', color: '#fff', fontWeight: 600 }}>{fmt(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
            <div style={{ width: 300 }}>
              <TotalRow label="Subtotal (ex. GST)" value={fmt(invoice.subtotal)} />
              <TotalRow label={`GST (${invoice.gstRate}%)`} value={fmt(invoice.gstAmount)} />
              <div style={{ borderTop: '2px solid #D72B2B', margin: '12px 0' }} />
              <TotalRow label="Total (inc. GST)" value={fmt(invoice.total)} large />
              <TotalRow label="Amount Paid" value={fmt(invoice.amountPaid)} green />
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '10px 0' }} />
              <TotalRow label="Amount Due" value={fmt(invoice.amountDue)} large red={invoice.amountDue > 0} />
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div style={{ marginTop: 32, padding: '16px 20px', background: 'rgba(255,255,255,0.03)', borderRadius: 6, borderLeft: '3px solid rgba(215,43,43,0.5)' }}>
              <div style={{ fontSize: 10, color: '#D72B2B', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>Technician Notes</div>
              <p style={{ color: '#888', fontSize: 13, lineHeight: 1.7 }}>{invoice.notes}</p>
            </div>
          )}

          {/* Footer */}
          <div style={{ marginTop: 40, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#444', flexWrap: 'wrap', gap: 8 }}>
            <span>RedDot Auto Care Pty Ltd · ABN {BUSINESS_INFO.abn}</span>
            <span>Thank you for your business · reddotautocare.com.au</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: Invoice['status'] }) {
  const map: Record<Invoice['status'], { bg: string; color: string; label: string }> = {
    paid: { bg: 'rgba(34,197,94,0.15)', color: '#22c55e', label: 'PAID' },
    unpaid: { bg: 'rgba(215,43,43,0.15)', color: '#D72B2B', label: 'UNPAID' },
    pending: { bg: 'rgba(251,191,36,0.15)', color: '#FBB f24', label: 'PENDING' },
    void: { bg: 'rgba(100,100,100,0.15)', color: '#888', label: 'VOID' },
  };
  const s = map[status] || map.pending;
  return (
    <span style={{ background: s.bg, color: s.color, padding: '2px 10px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', marginLeft: 6 }}>{s.label}</span>
  );
}

function TypeBadge({ type }: { type: string }) {
  const map: Record<string, { bg: string; color: string }> = {
    labour: { bg: 'rgba(215,43,43,0.15)', color: '#D72B2B' },
    part: { bg: 'rgba(192,192,192,0.1)', color: '#C0C0C0' },
    fee: { bg: 'rgba(251,191,36,0.1)', color: '#FBB924' },
    discount: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e' },
  };
  const s = map[type] || map.fee;
  return (
    <span style={{ background: s.bg, color: s.color, padding: '3px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{type}</span>
  );
}

function LabourStat({ label, value, highlight, }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: '#555', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: '0.06em', color: highlight ? '#D72B2B' : '#C0C0C0' }}>{value}</div>
    </div>
  );
}

function TotalRow({ label, value, large, green, red }: { label: string; value: string; large?: boolean; green?: boolean; red?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
      <span style={{ fontSize: large ? 15 : 13, color: large ? '#C0C0C0' : '#888', fontWeight: large ? 700 : 400 }}>{label}</span>
      <span style={{ fontSize: large ? 18 : 13, fontWeight: 700, color: green ? '#22c55e' : red ? '#D72B2B' : large ? '#fff' : '#C0C0C0', fontFamily: large ? "'Bebas Neue', sans-serif" : 'inherit', letterSpacing: large ? '0.04em' : 'normal' }}>{value}</span>
    </div>
  );
}
