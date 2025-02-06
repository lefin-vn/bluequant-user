import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { BotDetailComponent } from '@/sections/bot-detail/BotDetailComponent';
import { NumUtil } from '@/utils/number';
import { Metadata } from 'next';
import NotFoundPage from '../../[...notFound]/page';

// Async function to generate metadata
export async function generateMetadata({
  params,
}: {
  params: { slug: Array<string> };
}): Promise<Metadata> {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const bot = await SSRequest.getBotDetailById(id);

  // Return the metadata dynamically based on the fetched data
  const title = bot?.name || 'Bot Detail';
  const description = bot?.description || '';
  const images = bot?.avatar ? [{ url: bot?.avatar, alt: description }] : [];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${process.env.NEXT_PUBLIC_DOMAIN}/bot/${params.slug}`,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  };
}

export default async function BotDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  if (!NumUtil.isNumber(Number(id))) return <NotFoundPage />;
  const bot = await SSRequest.getBotDetailById(id);
  if (!bot || (bot?.status as any) === 404) {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider bot={bot}>
      <BotDetailComponent />
    </ServerSideContextProvider>
  );
}
