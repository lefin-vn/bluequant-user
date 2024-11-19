import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { AlphaDetailComponent } from '@/sections/alpha-detail/AlphaDetailComponent';
import NotFoundPage from '../../[...notFound]/page';
import { NumUtil } from '@/utils/number';

export default async function AlphaDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  if (!NumUtil.isNumber(Number(id))) return <NotFoundPage />;
  const alpha = await SSRequest.getAlphaDetailById(id);
  if (!alpha || alpha?.status === 404) {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider alpha={alpha}>
      <AlphaDetailComponent />
    </ServerSideContextProvider>
  );
}
