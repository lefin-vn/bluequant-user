import {
  TypographyOptions,
  TypographyStyle,
} from '@mui/material/styles/createTypography';
import { Work_Sans } from 'next/font/google';

const workSans = Work_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
});

export type ITypographyOptionsCustom = TypographyOptions & {
  title1Big: TypographyStyle;
  title1Semi: TypographyStyle;
  title1Medium: TypographyStyle;
  title2Semi: TypographyStyle;
  body1Medium: TypographyStyle;
  body: TypographyStyle;
  body2Semi: TypographyStyle;
  bodyRegular: TypographyStyle;
  sub: TypographyStyle;
};

const baseTypography: ITypographyOptionsCustom = {
  fontFamily: workSans.style.fontFamily,
  title1Big: {
    fontWeight: 600,
    fontSize: 24,
    lineHeight: '36px',
  },
  title1Semi: {
    fontWeight: 600,
    fontSize: 20,
    lineHeight: '32px',
  },
  title1Medium: {
    fontWeight: 500,
    fontSize: 20,
    lineHeight: '32px',
  },
  title2Semi: {
    fontWeight: 600,
    fontSize: 18,
    lineHeight: '28px',
  },
  body: {
    fontWeight: 500,
    fontSize: 16,
    lineHeight: '24px',
  },
  body1Medium: {
    fontWeight: 400,
    fontSize: 16,
    lineHeight: '24px',
  },
  body2: {
    fontWeight: 400,
    fontSize: 14,
    lineHeight: '21px',
  },
  body2Semi: {
    fontWeight: 600,
    fontSize: 14,
    lineHeight: '21px',
  },
  bodyRegular: {
    fontWeight: 400,
    fontSize: 16,
    lineHeight: '24px',
  },
  // caption: {
  //   fontSize: '0.75rem',
  //   fontWeight: 500,
  //   lineHeight: 1.66,
  // },
  sub: {
    fontSize: 12,
    fontWeight: 400,
    lineHeight: '16px',
  },
  // subtitle2: {
  //   fontSize: '0.875rem',
  //   fontWeight: 500,
  //   lineHeight: 1.57,
  // },
  // overline: {
  //   fontSize: '0.75rem',
  //   fontWeight: 600,
  //   letterSpacing: '0.5px',
  //   lineHeight: 2.5,
  //   textTransform: 'uppercase',
  // },
  h1: {
    fontWeight: 600,
    fontSize: 64,
    lineHeight: '64px',
  },
  h2: {
    fontWeight: 600,
    fontSize: 48,
    lineHeight: '48px',
  },
  h3: {
    fontWeight: 600,
    fontSize: 40,
    lineHeight: '48px',
  },
  h4: {
    fontWeight: 600,
    fontSize: 32,
    lineHeight: '40px',
  },
  h5: {
    fontWeight: 600,
    fontSize: 24,
    lineHeight: '36px',
  },
  // h6: {
  //   fontWeight: 700,
  //   fontSize: '1.125rem',
  //   lineHeight: 1.2,
  // },
};

export default baseTypography;
