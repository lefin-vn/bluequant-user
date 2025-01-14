import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { UserProfileComponent } from '@/sections/user/UserProfileComponent';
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
  const author = await SSRequest.getUserById(id);

  // Return the metadata dynamically based on the fetched data
  const title = author.name || 'Author Detail';
  const description = author.bio || '';
  const images = author.avatar
    ? [{ url: author.avatar, alt: description }]
    : [];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${process.env.NEXT_PUBLIC_DOMAIN}/author/${params.slug}`,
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

export default async function AuthorPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  if (!NumUtil.isNumber(Number(id))) return <NotFoundPage />;
  const user = await SSRequest.getUserById(id);
  if (!user || (user?.status as any) === 404) {
    return <NotFoundPage />;
  }
  return (
    <ServerSideContextProvider user={user}>
      <UserProfileComponent />;
    </ServerSideContextProvider>
  );
}
