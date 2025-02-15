import { AboutUsComponent } from '@/sections/about/AboutUsComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'About us',
  };
}

export default async function AboutUs() {
  return <AboutUsComponent />;
}
