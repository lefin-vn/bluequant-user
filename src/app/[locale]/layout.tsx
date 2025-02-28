import { MainClientSideProvider } from '@/components/provider/MainClientSideProvider';
import { ReduxProvider } from '@/components/provider/ReduxProvider';
import { RootProps } from '@/dto/common.dto';
import { ThemeRegistry } from '@/sections/theme/ThemeRegistry';
import { NoSsr } from '@mui/material';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../globals.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import Providers from '@/request/base/query-client';

export async function generateMetadata(): Promise<Metadata> {
  const { Meta }: IntlMessages = (await getMessages()) as any;
  return {
    title: Meta.HomePageTitle,
    description: Meta.Description,
    applicationName: Meta.AppName,
    authors: [
      { url: 'https://www.facebook.com/dusainbolt', name: 'dusainbolt' },
    ],
    keywords: Meta.KeyWords.split(','),
    referrer: 'origin',
    // viewport: 'width=device-width, initial-scale=1',
    openGraph: {
      locale: 'vi_VN',
      type: 'website',
      images: [
        {
          type: 'website',
          alt: Meta.AppName,
          url: '/open-graph-image.jpg',
          secureUrl: '/open-graph-image.jpg',
          width: 1200,
          height: 630,
        },
      ],
      ttl: 600,
    },
  };
}

type RootLayout = RootProps & { params: { locale: string } };

export default async function RootLayout(props: RootLayout) {
  const messages = await getMessages();

  return (
    <ReduxProvider>
      <html lang={props?.params?.locale || 'en'}>
        <body>
          <NextIntlClientProvider messages={messages}>
            <ThemeRegistry>
              <Providers>
                <MainClientSideProvider>
                  {props.children}
                </MainClientSideProvider>
                <NoSsr>
                  <ToastContainer />
                </NoSsr>
              </Providers>
            </ThemeRegistry>
          </NextIntlClientProvider>
        </body>
      </html>
    </ReduxProvider>
  );
}
