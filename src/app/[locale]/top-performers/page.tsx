import { HomePageComponent } from '@/sections/home-page/HomePageComponent';
import { LandingComponent } from '@/sections/landing/LandingComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Top Performers | Bluequant',
  };
}

export default async function LandingPage() {
  return <HomePageComponent />;
}
