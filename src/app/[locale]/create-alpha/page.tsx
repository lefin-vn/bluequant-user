import { AuthGuard } from '@/components/guard/AuthGuard';
import { CreateAlphaComponent } from '@/sections/alpha/CreateAlphaComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Create Alpha',
  };
}

export default async function CreateAlphaPage() {
  return (
    <AuthGuard>
      <CreateAlphaComponent />
    </AuthGuard>
  );
}
