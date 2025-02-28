import { LandingComponent } from '@/sections/landing/LandingComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Bluequant',
  };
}

export default async function HomePage() {
  return <LandingComponent />;
}
