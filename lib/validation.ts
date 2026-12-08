import * as z from 'zod';

// Indian mobile: exactly 10 digits, starting 6-9.
export const phoneSchema = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .regex(/^\d+$/, 'Only numbers are allowed')
  .length(10, 'Phone number must be exactly 10 digits')
  .regex(/^[6-9]/, 'Enter a valid Indian mobile number (starts with 6, 7, 8 or 9)');

// Strict email: local@domain.tld, no spaces, TLD of 2+ letters.
export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .regex(
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
    'Enter a valid email address (e.g. name@example.com)'
  );

export const nameSchema = z
  .string()
  .trim()
  .min(2, 'Please enter your full name')
  .max(60, 'Name is too long')
  .regex(/^[A-Za-z\s.'-]+$/, 'Name can contain letters only');

/** Strip everything except digits and cap at 10 — use as an input onChange filter. */
export const digitsOnly = (value: string) => value.replace(/\D/g, '').slice(0, 10);
