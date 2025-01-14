import { TopAuthorComponent } from '@/sections/top-author/TopAuthorComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Top Author',
  };
}

export default async function TopAuthorPage() {
  return <TopAuthorComponent />;
}
