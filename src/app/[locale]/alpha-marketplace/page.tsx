import { AlphaMarketplacesComponent } from '@/sections/alpha-list/AlphaMarketplacesComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Alpha Marketplace',
  };
}

export default async function AlphaMarketplacesPage() {
  return <AlphaMarketplacesComponent />;
}
