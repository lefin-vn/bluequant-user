import { ServerSideContextAuthor } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';
import { AuthorComponent } from '@/sections/author/AuthorComponent';

export default async function AuthorPage({
  params,
}: {
  params: { slug: Array<string> };
}) {
  const arrSlug = params.slug.join('').split('_');
  const id = arrSlug[arrSlug.length - 1];
  const author = await SSRequest.getAuthorDetailById(id);
  return (
    <ServerSideContextAuthor author={author}>
      <AuthorComponent />;
    </ServerSideContextAuthor>
  );
}
