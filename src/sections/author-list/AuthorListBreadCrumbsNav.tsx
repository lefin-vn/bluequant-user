import {
  AppBreadCrumbsNav,
  BreadCrumbsNavLink,
} from '@/components/AppBreadCrumbsNav';
import HomeIcon from '@mui/icons-material/Home';
import { useTranslations } from 'next-intl';

export const AuthorListBreadCrumbsNav = () => {
  const t = useTranslations('index');

  return (
    <AppBreadCrumbsNav>
      <BreadCrumbsNavLink href='/'>
        <HomeIcon sx={{ mr: 0.5 }} fontSize='inherit' />
        {t('home_page')}
      </BreadCrumbsNavLink>
      <BreadCrumbsNavLink href='/'>{t('author_list')}</BreadCrumbsNavLink>
    </AppBreadCrumbsNav>
  );
};
