import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { UserProfileComponent } from '@/sections/user/UserProfileComponent';
import NotFoundPage from '../../[...notFound]/page';

export default async function AuthorPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const user = await SSRequest.getUserById(id);
  if (!user || user?.status === 404 || !id || id == 'undefined') {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider user={user}>
      <UserProfileComponent />;
    </ServerSideContextProvider>
  );
}
