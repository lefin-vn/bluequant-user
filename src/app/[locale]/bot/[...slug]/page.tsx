import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { BotDetailComponent } from '@/sections/bot-detail/BotDetailComponent';
import NotFoundPage from '../../[...notFound]/page';

export default async function BotDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const bot = await SSRequest.getBotDetailById(id);
  if (!bot || bot?.status === 404 || !id || id == 'undefined') {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider bot={bot}>
      <BotDetailComponent />
    </ServerSideContextProvider>
  );
}
