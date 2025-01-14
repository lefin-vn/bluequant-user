import { CreateBotComponent } from '@/sections/layout/create-bot/CreateBotComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Create Bot',
  };
}

export default async function CreateBotPage() {
  return <CreateBotComponent />;
}
