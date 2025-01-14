import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { AlphaDetailComponent } from '@/sections/alpha-detail/AlphaDetailComponent';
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
  const alpha = await SSRequest.getAlphaDetailById(id);

  // Return the metadata dynamically based on the fetched data
  const title = alpha.name || 'Alpha Detail';
  const description = alpha.description || '';
  const images = alpha.avatar ? [{ url: alpha.avatar, alt: description }] : [];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${process.env.NEXT_PUBLIC_DOMAIN}/alpha/${params.slug}`,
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

export default async function AlphaDetailPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  if (!NumUtil.isNumber(Number(id))) return <NotFoundPage />;
  const alpha = await SSRequest.getAlphaDetailById(id);
  if (!alpha || (alpha?.status as any) === 404) {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider alpha={alpha}>
      <AlphaDetailComponent />
    </ServerSideContextProvider>
  );
}
