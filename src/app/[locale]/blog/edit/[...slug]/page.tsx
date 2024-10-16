import { BlogEditorComponent } from '@/sections/blog/BlogEditorComponent';

import { ServerSideContextProvider } from '@/context/ServerSideContext';
import { SSRequest } from '@/request/base/server-side';

export default async function BlogEditPage({ params }: { params: any }) {
  const id = params.id;
  const blog = await SSRequest.getBlogDetailById(id);

  return (
    <ServerSideContextProvider blog={blog}>
      <BlogEditorComponent />
    </ServerSideContextProvider>
  );
}
