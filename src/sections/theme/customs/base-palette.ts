import { PaletteOptions } from '@mui/material/styles';

export const neutral = {
  0: '#F4F4F4',
  100: '#FCFCFC',
  200: '#F4F4F4',
  300: '#EFEFEF',
  400: '#6F767E',
  500: '#33383F',
  600: '#272B30',
  700: '#1A1D1F',
  800: '#111315',
};

export type IPaletteCustom = PaletteOptions & {
  neutral: typeof neutral;
  disabled: string;
  body: string;
  green: string;
  mainColor: string;
};

const basePalette: IPaletteCustom = {
  // action: {
  //   active: neutral[500],
  //   disabled: alpha(neutral[900], 0.38),
  //   disabledBackground: alpha(neutral[900], 0.12),
  //   focus: alpha(neutral[900], 0.16),
  //   hover: alpha(neutral[900], 0.04),
  //   selected: alpha(neutral[900], 0.12),
  // },
  // background: {
  //   default: common.white,
  //   paper: common.white,
  // },
  // divider: '#F2F4F7',
  error: {
    main: '#D2311B',
  },
  // info,
  // mode: 'light',
  primary: { main: '#0137CB' },
  // success,
  // text: {
  //   primary: neutral[900],
  //   secondary: neutral[500],
  //   disabled: alpha(neutral[900], 0.38),
  // },
  // warning,
  neutral,
  disabled: '#7F8596',
  body: '#22252D',
  green: '#0F8A6F',
  mainColor: '#336AEA',
};

export default basePalette;
