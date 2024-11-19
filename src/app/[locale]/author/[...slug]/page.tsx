import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { UserProfileComponent } from '@/sections/user/UserProfileComponent';
import NotFoundPage from '../../[...notFound]/page';
import { NumUtil } from '@/utils/number';

export default async function AuthorPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  if (!NumUtil.isNumber(Number(id))) return <NotFoundPage />;
  const user = await SSRequest.getUserById(id);
  if (!user || user?.status === 404) {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider user={user}>
      <UserProfileComponent />;
    </ServerSideContextProvider>
  );
}
