/**
 * App-wide constants. Keep environment-agnostic values here; anything
 * secret or environment-specific belongs in app config / env, not source.
 */

export const APP_NAME = 'HomeHelp';

/** Base URL for the backend API. Override per environment when wiring up services. */
export const API_BASE_URL = 'https://api.homehelp.example.com';

/** Default network timeout in milliseconds. */
export const REQUEST_TIMEOUT_MS = 15000;

/** Keys used with persistent storage (AsyncStorage / SecureStore). */
export const STORAGE_KEYS = {
  authToken: '@homehelp/auth_token',
  user: '@homehelp/user',
  onboardingComplete: '@homehelp/onboarding_complete',
} as const;

/** Generic UI defaults. */
export const LAYOUT = {
  screenPadding: 16,
  maxContentWidth: 480,
} as const;

export {
  COUNTRIES,
  DEFAULT_COUNTRY,
  getCountryByCode,
  type Country,
} from './countries';

export {
  SERVICE_CATEGORIES,
  POPULAR_SERVICES,
  PROFESSIONALS,
  getServicesByCategory,
  getServiceById,
  getProfessionalById,
  type ServiceCategory,
  type PopularService,
  type Professional,
} from './services';
