import { AuthGuard } from '@/components/guard/AuthGuard';
import { MyProfileComponent } from '@/sections/user/MyProfileComponent';

export default function MyProfilePage() {
  return (
    <AuthGuard>
      <MyProfileComponent />
    </AuthGuard>
  );
}
