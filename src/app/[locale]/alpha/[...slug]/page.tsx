import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { AlphaDetailComponent } from '@/sections/alpha-detail/AlphaDetailComponent';
import NotFoundPage from '../../[...notFound]/page';

export default async function AlphaDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const alpha = await SSRequest.getAlphaDetailById(id);
  if (!alpha || alpha?.status === 404 || !id || id == 'undefined') {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider alpha={alpha}>
      <AlphaDetailComponent />
    </ServerSideContextProvider>
  );
}
