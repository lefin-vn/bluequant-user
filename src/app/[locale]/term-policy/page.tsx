import { TermPolicyComponent } from '@/sections/term-policy/TermPolicyComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Term & Policy | Bluequant',
  };
}

export default async function TermPolicyPage() {
  return <TermPolicyComponent />;
}
