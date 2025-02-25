import { ContactComponent } from '@/sections/contact/ContactComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Contact | Bluequant',
  };
}

export default async function ContactPage() {
  return <ContactComponent />;
}
