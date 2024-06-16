import {
  AppBreadCrumbsNav,
  BreadCrumbsNavLink,
} from '@/components/AppBreadCrumbsNav';
import HomeIcon from '@mui/icons-material/Home';

export const TopAuthorBreadCrumbsNav = () => {
  return (
    <AppBreadCrumbsNav>
      <BreadCrumbsNavLink href='/'>
        <HomeIcon sx={{ mr: 0.5 }} fontSize='inherit' />
        Homepage
      </BreadCrumbsNavLink>
      <BreadCrumbsNavLink href='/'>Top authors</BreadCrumbsNavLink>
    </AppBreadCrumbsNav>
  );
};
