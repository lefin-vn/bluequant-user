import { HomePageComponent } from '@/sections/home-page/HomePageComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Bluequant',
  };
}

export default async function HomePage() {
  return <HomePageComponent />;
}
