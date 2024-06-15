import { Theme, createTheme } from '@mui/material/styles';
import baseComponents from './customs/base-component';
import basePalette, { IPaletteCustom } from './customs/base-palette';
import baseTypography, {
  ITypographyOptionsCustom,
} from './customs/base-typography';

export type IThemeCustom = Theme & {
  palette: IPaletteCustom;
  typography: ITypographyOptionsCustom;
};

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1440,
    },
  },
  palette: basePalette,
  typography: baseTypography,
  components: baseComponents,
});

export { theme };
