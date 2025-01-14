import { TermPolicyComponent } from '@/sections/term-policy/TermPolicyComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Login',
  };
}

export default async function TermPolicyPage() {
  return <TermPolicyComponent />;
}
