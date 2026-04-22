// ─── Service Types ────────────────────────────────────────────────────────────
export interface ServiceTier {
  name: 'Basic' | 'Standard' | 'Premium';
  price: number;
  labourRate: number;   // $ per hour
  labourHours: number;  // estimated hours
  partsAllowance: number;
  gst: number;          // percentage (10%)
  includes: string[];
  popular?: boolean;
}

export interface Service {
  id: string;
  name: string;
  shortDesc: string;
  description: string;
  icon: string;
  image?: string;
  includes: string[];
  startingPrice: number;
  tiers: ServiceTier[];
  category: 'mechanical' | 'tyres' | 'protection' | 'diagnostic';
}

// ─── Booking Types ─────────────────────────────────────────────────────────────
export interface Vehicle {
  make: string;
  model: string;
  year: string;
  rego: string;
  odometer: string;
  vin?: string;
}

export interface BookingFormData {
  // Step 1 – Service
  serviceId: string;
  tier: 'Basic' | 'Standard' | 'Premium';
  // Step 2 – Vehicle
  vehicle: Vehicle;
  // Step 3 – Date/Time
  date: string;
  time: string;
  // Step 4 – Customer
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  notes: string;
  photos: File[];
  smsReminder: boolean;
  emailReminder: boolean;
}

export interface BookingSlot {
  time: string;
  available: boolean;
}

// ─── Invoice Types ─────────────────────────────────────────────────────────────
export interface InvoiceLineItem {
  description: string;
  type: 'labour' | 'part' | 'fee' | 'discount';
  qty: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  bookingRef: string;
  date: string;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'pending' | 'void';
  customer: {
    name: string;
    phone: string;
    email: string;
  };
  vehicle: Vehicle;
  service: string;
  tier: string;
  mechanic: string;
  labourRate: number;        // $ per hour
  labourHours: number;
  labourTotal: number;
  lineItems: InvoiceLineItem[];
  subtotal: number;
  gstRate: number;           // 10%
  gstAmount: number;
  total: number;
  amountPaid: number;
  amountDue: number;
  notes?: string;
  abn: string;
}

// ─── Service History ────────────────────────────────────────────────────────────
export interface ServiceHistoryJob {
  id: string;
  date: string;
  service: string;
  tier: string;
  mechanic: string;
  odometer: number;
  vehicle: Vehicle;
  status: 'completed' | 'in-progress' | 'cancelled';
  invoice: Invoice;
  notes: string;
  partsUsed: { name: string; partNo: string; qty: number; unitPrice: number }[];
  inspectionPhotos?: string[];
  nextServiceDue?: { date: string; odometer: number };
}

export interface CustomerPortalUser {
  id: string;
  email: string;
  name: string;
  phone: string;
  vehicles: VehicleRecord[];
}

export interface VehicleRecord {
  id: string;
  make: string;
  model: string;
  year: string;
  rego: string;
  colour: string;
  jobs: ServiceHistoryJob[];
}

// ─── Testimonial ────────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  suburb: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  avatar?: string;
}

// ─── Team Member ────────────────────────────────────────────────────────────────
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  speciality: string;
  years: number;
  certifications: string[];
  bio: string;
}
