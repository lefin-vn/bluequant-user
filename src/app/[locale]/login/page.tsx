import LoginComponent from '@/sections/login/LoginComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Login',
  };
}

export default async function LoginPage() {
  return <LoginComponent />;
}
