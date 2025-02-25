import { FaqComponent } from '@/sections/faq/FaqComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'FAQ | Bluequant',
  };
}

export default async function FaqPage() {
  return <FaqComponent />;
}
