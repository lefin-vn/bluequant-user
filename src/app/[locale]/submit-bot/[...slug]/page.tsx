import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { UpdateBotComponent } from '@/sections/layout/update-bot/UpdateBotComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Submit Bot',
  };
}

export default async function UpdateBotPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const bot = await SSRequest.getBotDetailById(id);

  return (
    <ServerSideContextProvider bot={bot}>
      <UpdateBotComponent />
    </ServerSideContextProvider>
  );
}
