import { useSyncExternalStore } from 'react';
import type { CategoryIconName } from '@/components/icons';

export type BookingStatus = 'confirmed' | 'pending' | 'completed';

export interface Booking {
  id: string;
  serviceId: string;
  title: string;
  category: string;
  icon: CategoryIconName;
  tint: string;
  workerName: string;
  dateLabel: string;
  timeLabel: string;
  status: BookingStatus;
  price: number;
}

/**
 * Tiny in-memory bookings store backed by useSyncExternalStore so any screen
 * (Bookings tab, confirmation flow) stays in sync. Swap for real persistence
 * / API state later.
 */

let bookings: Booking[] = [
  {
    id: 'seed-1',
    serviceId: 'cleaning-0',
    title: 'Full Home Deep Cleaning',
    category: 'Cleaning',
    icon: 'cleaning',
    tint: '#E6F6F3',
    workerName: 'Sunita Devi',
    dateLabel: 'Tomorrow',
    timeLabel: '10:00 AM',
    status: 'confirmed',
    price: 1499,
  },
  {
    id: 'seed-2',
    serviceId: 'ac-0',
    title: 'AC Service & Gas Refill',
    category: 'AC Repair',
    icon: 'ac',
    tint: '#E6F0FB',
    workerName: 'Anil Verma',
    dateLabel: '12 Jun',
    timeLabel: '4:30 PM',
    status: 'completed',
    price: 599,
  },
];

let seq = bookings.length;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => bookings;

export const addBooking = (
  input: Omit<Booking, 'id' | 'status'> & { status?: BookingStatus },
): Booking => {
  seq += 1;
  const booking: Booking = {
    ...input,
    id: `bk-${seq}`,
    status: input.status ?? 'confirmed',
  };
  bookings = [booking, ...bookings];
  emit();
  return booking;
};

/** Subscribe a component to the bookings list. */
export const useBookings = (): Booking[] =>
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
