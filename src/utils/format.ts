/** Formatting helpers for currency, dates, and text display. */

/** Format a number as Indian Rupees, e.g. 1500 -> "₹1,500.00". */
export const formatCurrency = (
  amount: number,
  currency: string = 'INR',
  locale: string = 'en-IN',
): string =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);

/** e.g. new Date() -> "29 Jun 2026". */
export const formatDate = (
  date: Date | string | number,
  locale: string = 'en-IN',
): string =>
  new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));

/** e.g. "2:30 PM". */
export const formatTime = (
  date: Date | string | number,
  locale: string = 'en-IN',
): string =>
  new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(date));

/** Strip everything except digits. */
export const digitsOnly = (value: string): string => value.replace(/\D/g, '');

/** Truncate with an ellipsis if longer than `max`. */
export const truncate = (text: string, max: number): string =>
  text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;

/** "john doe" -> "John Doe". */
export const toTitleCase = (text: string): string =>
  text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

/** Initials from a name, e.g. "John Doe" -> "JD" (max 2). */
export const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
