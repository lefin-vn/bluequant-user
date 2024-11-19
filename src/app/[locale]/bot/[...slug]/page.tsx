import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { BotDetailComponent } from '@/sections/bot-detail/BotDetailComponent';
import NotFoundPage from '../../[...notFound]/page';
import { NumUtil } from '@/utils/number';

export default async function BotDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  if (!NumUtil.isNumber(Number(id))) return <NotFoundPage />;
  const bot = await SSRequest.getBotDetailById(id);
  if (!bot || bot?.status === 404) {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider bot={bot}>
      <BotDetailComponent />
    </ServerSideContextProvider>
  );
}
