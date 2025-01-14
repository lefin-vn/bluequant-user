import { AboutComponent } from '@/sections/about/AboutComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'About',
  };
}

export default async function AboutPage() {
  return <AboutComponent />;
}
