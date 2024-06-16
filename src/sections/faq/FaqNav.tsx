import {
  AppBreadCrumbsNav,
  BreadCrumbsNavLink,
} from '@/components/AppBreadCrumbsNav';
import HomeIcon from '@mui/icons-material/Home';
import { useTranslations } from 'next-intl';

export const FaqBreadCrumbsNav = () => {
  const t = useTranslations('index');
  return (
    <AppBreadCrumbsNav>
      <BreadCrumbsNavLink href='/'>
        <HomeIcon sx={{ mr: 0.5 }} fontSize='inherit' />
        {t('nav_homepage')}
      </BreadCrumbsNavLink>
      <BreadCrumbsNavLink href='/'>{t('nav_author')}</BreadCrumbsNavLink>
    </AppBreadCrumbsNav>
  );
};
