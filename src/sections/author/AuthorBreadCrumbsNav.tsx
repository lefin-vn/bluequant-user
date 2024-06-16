import {
  AppBreadCrumbsNav,
  BreadCrumbsNavLink,
} from '@/components/AppBreadCrumbsNav';
import HomeIcon from '@mui/icons-material/Home';
import { useTranslations } from 'next-intl';

export const AuthorBreadCrumbsNav = () => {
  const t = useTranslations('index');

  return (
    <AppBreadCrumbsNav>
      <BreadCrumbsNavLink href='/'>
        <HomeIcon sx={{ mr: 0.5 }} fontSize='inherit' />
        {t('label_home_page')}
      </BreadCrumbsNavLink>
      <BreadCrumbsNavLink href={'/author'}>
        {t('label_author_page')}
      </BreadCrumbsNavLink>
    </AppBreadCrumbsNav>
  );
};
