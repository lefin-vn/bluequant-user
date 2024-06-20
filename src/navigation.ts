import { createSharedPathnamesNavigation } from 'next-intl/navigation';

export const locales = ['en', 'vi'] as const;
export const localePrefix = 'always'; // Default

export const {
  Link: IntLink,
  redirect: intlRedirect,
  usePathname: useIntlPathname,
  useRouter: useIntlRouter,
} = createSharedPathnamesNavigation({ locales, localePrefix });
