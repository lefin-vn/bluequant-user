import { AuthGuard } from '@/components/guard/AuthGuard';
import { CreateBlogComponent } from '@/sections/blog/CreateBlogComponent';

export default async function CreateBlogPage() {
  return (
    <AuthGuard>
      <CreateBlogComponent />
    </AuthGuard>
  );
}
