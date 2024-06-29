import ServerSideContextProvider from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { AlphaDetailComponent } from '@/sections/alpha-detail/AlphaDetailComponent';

export default async function AlphaDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const alpha = await SSRequest.getAlphaDetailById(params.id);
  return (
    <ServerSideContextProvider alpha={alpha}>
      <AlphaDetailComponent />
    </ServerSideContextProvider>
  );
}
