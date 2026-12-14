import { SCHEMA_LIMITS } from '../types';

/** Normalize Indian phone numbers to 10-12 digits for WhatsApp wa.me links */
export function normalizeWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  if (digits.length > 12) return digits.slice(0, 12);
  return digits;
}

/** Build tel: URI for one-tap mobile calling */
export function buildTelHref(phone: string): string {
  const cleaned = phone.replace(/[^0-9+]/g, '');
  return `tel:${cleaned}`;
}

/** Build WhatsApp direct link with pre-filled message */
export function buildWhatsAppHref(number: string, message: string): string {
  const waDigits = normalizeWhatsappDigits(number);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${waDigits}?text=${encoded}`;
}

/** Build Google Maps search/directions link */
export function buildGoogleMapsHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${query}, Thuraiyur, Tamil Nadu`)}`;
}

/** Determine whether a local business is currently open based on IST (UTC+5:30) */
export function isBusinessOpenNow(openHour: number, closeHour: number): boolean {
  const now = new Date();
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % (24 * 60);
  const currentHour = istMinutes / 60;
  if (openHour === 0 && closeHour === 24) return true;
  if (closeHour > openHour) {
    return currentHour >= openHour && currentHour < closeHour;
  }
  return currentHour >= openHour || currentHour < closeHour;
}

/** Trim and clamp a string strictly to blueprint maxLength */
export function clampText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

/** Validate safe HTTPS or relative asset image URL */
export function sanitizeImageUrl(url: string): string {
  const trimmed = url.trim().slice(0, SCHEMA_LIMITS.IMAGE_URL_MAX);
  if (!trimmed) return '';
  if (trimmed.startsWith('https://') || trimmed.startsWith('/assets/')) {
    return trimmed;
  }
  return '';
}

/** Format Indian Rupees cleanly */
export function formatINR(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return 'Free / Contact';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
