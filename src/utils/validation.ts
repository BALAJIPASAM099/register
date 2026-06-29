/** Small, dependency-free validators for form fields. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Indian 10-digit mobile (optionally prefixed with +91 / 0). */
const PHONE_RE = /^(?:\+91|0)?[6-9]\d{9}$/;

export const isEmail = (value: string): boolean =>
  EMAIL_RE.test(value.trim());

export const isPhone = (value: string): boolean =>
  PHONE_RE.test(value.replace(/[\s-]/g, ''));

export const isNonEmpty = (value: string | null | undefined): boolean =>
  !!value && value.trim().length > 0;

/**
 * Validate a national phone number (digits only, no dial code).
 * When `expectedLength` is provided the digit count must match exactly;
 * otherwise any length within [6, 14] is accepted (E.164-friendly fallback).
 */
export const isValidNationalNumber = (
  digits: string,
  expectedLength?: number,
): boolean => {
  const clean = digits.replace(/\D/g, '');
  if (expectedLength) return clean.length === expectedLength;
  return clean.length >= 6 && clean.length <= 14;
};

export const hasMinLength = (value: string, min: number): boolean =>
  value.trim().length >= min;
