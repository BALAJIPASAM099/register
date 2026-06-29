/**
 * Shared domain & utility types for the HomeHelp Customer App.
 * Expand these as features are built out.
 */

/** A logged-in customer. */
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
}

/** A bookable home service (e.g. cleaning, plumbing). */
export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  durationMinutes: number;
  imageUrl?: string;
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface Booking {
  id: string;
  serviceId: string;
  status: BookingStatus;
  scheduledFor: string; // ISO datetime
  address: string;
  total: number;
}

/** Standard shape for API responses. */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

/** Convenience helper for values that may still be loading. */
export type Nullable<T> = T | null;
