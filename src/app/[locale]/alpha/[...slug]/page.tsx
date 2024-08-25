import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { AlphaDetailComponent } from '@/sections/alpha-detail/AlphaDetailComponent';

export default async function AlphaDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const alpha = await SSRequest.getAlphaDetailById(id);

  return (
    <ServerSideContextProvider alpha={alpha}>
      <AlphaDetailComponent />
    </ServerSideContextProvider>
  );
}
