import { AuthorListComponent } from '@/sections/author-list/AuthorListComponent';

import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Author List',
  };
}

export default async function AuthorListPage() {
  return <AuthorListComponent />;
}
