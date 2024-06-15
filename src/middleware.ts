import createMiddleware from 'next-intl/middleware';
import { locales } from './navigation';

export default createMiddleware({
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  locales,
  localeDetection: false,
});

export const config = {
  // Match only internationalized pathnames
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
