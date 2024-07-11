import ServerSideContextProvider from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { AlphaDetailComponent } from '@/sections/alpha-detail/AlphaDetailComponent';

export default async function AlphaDetailPage(context) {
  const { slug } = context.params;
  const id = slug[0].split('_')[1];
  const alpha = await SSRequest.getAlphaDetailById(id);
  return (
    <ServerSideContextProvider alpha={alpha}>
      <AlphaDetailComponent />
    </ServerSideContextProvider>
  );
}
