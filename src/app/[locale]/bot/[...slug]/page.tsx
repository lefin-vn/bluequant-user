import { ServerSideContextBot } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { BotDetailComponent } from '@/sections/bot-detail/BotDetailComponent';

export default async function BotDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const bot = await SSRequest.getBotDetailById(id);
  return (
    <ServerSideContextBot bot={bot}>
      <BotDetailComponent />
    </ServerSideContextBot>
  );
}
