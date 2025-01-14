import { ContactComponent } from '@/sections/contact/ContactComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Contact',
  };
}

export default async function ContactPage() {
  return <ContactComponent />;
}
