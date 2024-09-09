import { AuthGuard } from '@/components/guard/AuthGuard';
import { CreateAlphaComponent } from '@/sections/alpha/CreateAlphaComponent';

export default async function CreateAlphaPage() {
  return (
    <AuthGuard>
      <CreateAlphaComponent />
    </AuthGuard>
  );
}
