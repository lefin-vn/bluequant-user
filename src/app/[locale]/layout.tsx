import { ThemeRegistry } from '@/sections/theme/ThemeRegistry';
import { RootProps } from '@/interface/app.interface';
import ReduxProvider from '@/redux/provider';
import { NoSsr } from '@mui/material';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../globals.css';

export const metadata: Metadata = {
  title: 'BlueQuant',
  description: 'BlueQuant meta page description',
};

type RootLayout = RootProps & { params: { locale: string } };

export default async function RootLayout(props: RootLayout) {
  const messages = await getMessages();

  return (
    <ReduxProvider>
      <html lang={props?.params?.locale || 'en'}>
        <body>
          <NextIntlClientProvider messages={messages}>
            <ThemeRegistry>
              {props.children}
              <NoSsr>
                <ToastContainer />
              </NoSsr>
            </ThemeRegistry>
          </NextIntlClientProvider>
        </body>
      </html>
    </ReduxProvider>
  );
}
