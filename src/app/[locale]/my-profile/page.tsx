import { AuthGuard } from '@/components/guard/AuthGuard';
import { MyProfileComponent } from '@/sections/user/MyProfileComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'My Profile',
  };
}

export default function MyProfilePage() {
  return (
    <AuthGuard>
      <MyProfileComponent />
    </AuthGuard>
  );
}
