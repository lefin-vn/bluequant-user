import { BotListComponent } from '@/sections/bot-list/BotListComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Bot List',
  };
}

export default async function BotListPage() {
  return <BotListComponent />;
}
