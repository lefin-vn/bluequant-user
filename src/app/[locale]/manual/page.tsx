import { FaqComponent } from '@/sections/faq/FaqComponent';
import { ManualComponent } from '@/sections/manual/ManualComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Manual - Bluequant',
  };
}

export default async function ManualPage() {
  return <ManualComponent />;
}
