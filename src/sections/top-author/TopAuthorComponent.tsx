import { DefaultLayout } from '../layout/DefaultLayout';
import { TopAuthorContentMain } from './TopAuthorContentMain';
import { TopAuthorBreadCrumbsNav } from './TopAuthorNav';

export function TopAuthorComponent() {
  return (
    <DefaultLayout>
      <TopAuthorBreadCrumbsNav />
      <TopAuthorContentMain />
    </DefaultLayout>
  );
}
