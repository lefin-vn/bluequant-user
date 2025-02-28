import { RiskNoticeComponent } from '@/sections/risk-notice/RiskNoticeComponent';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Risk Notice | Bluequant',
  };
}

export default async function RiskNoticePage() {
  return <RiskNoticeComponent />;
}
