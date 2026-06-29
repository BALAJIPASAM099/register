/**
 * Curated country list for the phone-number login picker.
 *
 * `nsnLength` is the expected national (significant) number length used for
 * validation. Where a country has variable lengths we pick the common mobile
 * length; the validator also accepts a small range as a fallback.
 *
 * NOTE: `flag` uses regional-indicator emoji. These render on iOS and most
 * web browsers; some Android configurations fall back to the ISO code, which
 * is why the picker list also shows the ISO code/name.
 */

export interface Country {
  /** ISO 3166-1 alpha-2 code. */
  code: string;
  name: string;
  /** Dial code including the leading "+". */
  dial: string;
  flag: string;
  /** Expected national number length (digits, excluding dial code). */
  nsnLength: number;
}

export const COUNTRIES: Country[] = [
  { code: 'IN', name: 'India', dial: '+91', flag: '🇮🇳', nsnLength: 10 },
  { code: 'US', name: 'United States', dial: '+1', flag: '🇺🇸', nsnLength: 10 },
  { code: 'GB', name: 'United Kingdom', dial: '+44', flag: '🇬🇧', nsnLength: 10 },
  { code: 'CA', name: 'Canada', dial: '+1', flag: '🇨🇦', nsnLength: 10 },
  { code: 'AU', name: 'Australia', dial: '+61', flag: '🇦🇺', nsnLength: 9 },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971', flag: '🇦🇪', nsnLength: 9 },
  { code: 'SG', name: 'Singapore', dial: '+65', flag: '🇸🇬', nsnLength: 8 },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966', flag: '🇸🇦', nsnLength: 9 },
  { code: 'QA', name: 'Qatar', dial: '+974', flag: '🇶🇦', nsnLength: 8 },
  { code: 'KW', name: 'Kuwait', dial: '+965', flag: '🇰🇼', nsnLength: 8 },
  { code: 'OM', name: 'Oman', dial: '+968', flag: '🇴🇲', nsnLength: 8 },
  { code: 'BH', name: 'Bahrain', dial: '+973', flag: '🇧🇭', nsnLength: 8 },
  { code: 'PK', name: 'Pakistan', dial: '+92', flag: '🇵🇰', nsnLength: 10 },
  { code: 'BD', name: 'Bangladesh', dial: '+880', flag: '🇧🇩', nsnLength: 10 },
  { code: 'LK', name: 'Sri Lanka', dial: '+94', flag: '🇱🇰', nsnLength: 9 },
  { code: 'NP', name: 'Nepal', dial: '+977', flag: '🇳🇵', nsnLength: 10 },
  { code: 'MY', name: 'Malaysia', dial: '+60', flag: '🇲🇾', nsnLength: 9 },
  { code: 'ID', name: 'Indonesia', dial: '+62', flag: '🇮🇩', nsnLength: 10 },
  { code: 'PH', name: 'Philippines', dial: '+63', flag: '🇵🇭', nsnLength: 10 },
  { code: 'TH', name: 'Thailand', dial: '+66', flag: '🇹🇭', nsnLength: 9 },
  { code: 'VN', name: 'Vietnam', dial: '+84', flag: '🇻🇳', nsnLength: 9 },
  { code: 'CN', name: 'China', dial: '+86', flag: '🇨🇳', nsnLength: 11 },
  { code: 'HK', name: 'Hong Kong', dial: '+852', flag: '🇭🇰', nsnLength: 8 },
  { code: 'JP', name: 'Japan', dial: '+81', flag: '🇯🇵', nsnLength: 10 },
  { code: 'KR', name: 'South Korea', dial: '+82', flag: '🇰🇷', nsnLength: 10 },
  { code: 'DE', name: 'Germany', dial: '+49', flag: '🇩🇪', nsnLength: 11 },
  { code: 'FR', name: 'France', dial: '+33', flag: '🇫🇷', nsnLength: 9 },
  { code: 'IT', name: 'Italy', dial: '+39', flag: '🇮🇹', nsnLength: 10 },
  { code: 'ES', name: 'Spain', dial: '+34', flag: '🇪🇸', nsnLength: 9 },
  { code: 'NL', name: 'Netherlands', dial: '+31', flag: '🇳🇱', nsnLength: 9 },
  { code: 'IE', name: 'Ireland', dial: '+353', flag: '🇮🇪', nsnLength: 9 },
  { code: 'SE', name: 'Sweden', dial: '+46', flag: '🇸🇪', nsnLength: 9 },
  { code: 'CH', name: 'Switzerland', dial: '+41', flag: '🇨🇭', nsnLength: 9 },
  { code: 'NZ', name: 'New Zealand', dial: '+64', flag: '🇳🇿', nsnLength: 9 },
  { code: 'ZA', name: 'South Africa', dial: '+27', flag: '🇿🇦', nsnLength: 9 },
  { code: 'NG', name: 'Nigeria', dial: '+234', flag: '🇳🇬', nsnLength: 10 },
  { code: 'KE', name: 'Kenya', dial: '+254', flag: '🇰🇪', nsnLength: 9 },
  { code: 'EG', name: 'Egypt', dial: '+20', flag: '🇪🇬', nsnLength: 10 },
  { code: 'BR', name: 'Brazil', dial: '+55', flag: '🇧🇷', nsnLength: 11 },
  { code: 'MX', name: 'Mexico', dial: '+52', flag: '🇲🇽', nsnLength: 10 },
  { code: 'AR', name: 'Argentina', dial: '+54', flag: '🇦🇷', nsnLength: 10 },
];

/** Default selected country for the login screen. */
export const DEFAULT_COUNTRY: Country =
  COUNTRIES.find((c) => c.code === 'IN') ?? COUNTRIES[0];

export const getCountryByCode = (code: string): Country | undefined =>
  COUNTRIES.find((c) => c.code === code);
