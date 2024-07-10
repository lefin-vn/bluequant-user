import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { Box, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { IThemeCustom } from '../theme/theme';

const LabelDifferent = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Big,
  marginBottom: 8,
}));

const MainImage = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  right: 0,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
    position: 'relative',
    marginTop: 50,
  } as SxProps,
}));

const LabelTitleDifferent = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.h2,
  marginBottom: 40,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
    marginBottom: 24,
  } as SxProps,
}));

const MainDifferent = styled(Stack)(({ theme }) => ({
  gap: 24,
  flexDirection: 'column',
  width: '65%',
  [theme.breakpoints.down('sm')]: {
    gap: 16,
    width: '100%',
  } as SxProps,
}));

export function AboutUsDifferent() {
  const t = useTranslations('index');

  return (
    <AppContainer maxWidth='xl' sx={{ position: 'relative' }}>
      <ChildPaddingContainer paddingY={{ sm: 15, xs: 5 }}>
        <Box width={{ sm: '60%' }}>
          <LabelTitleDifferent>
            {t('what_makes_us_different')}
          </LabelTitleDifferent>
          <MainDifferent>
            <Box>
              <LabelDifferent>Different title #1</LabelDifferent>
              <Typography variant={'body2' as any}>
                {`K’Sante wipes his forehead, his bloodied fingers catching sweat
                and dirt. He stands with his back hunched,`}
              </Typography>
            </Box>
            <Box>
              <LabelDifferent>Different title #2</LabelDifferent>
              <Typography variant={'body2' as any}>
                {`K’Sante wipes his forehead, his bloodied fingers catching sweat
                and dirt. He stands with his back hunched,`}
              </Typography>
            </Box>
            <Box>
              <LabelDifferent>Different title #3</LabelDifferent>
              <Typography variant={'body2' as any}>
                {`K’Sante wipes his forehead, his bloodied fingers catching sweat
                and dirt. He stands with his back hunched,`}
              </Typography>
            </Box>
            <Box>
              <LabelDifferent>Different title #4</LabelDifferent>
              <Typography variant={'body2' as any}>
                {`K’Sante wipes his forehead, his bloodied fingers catching sweat
                and dirt. He stands with his back hunched,`}
              </Typography>
            </Box>
          </MainDifferent>
        </Box>
        <MainImage>
          <img src='/images/about-us.png' alt='' width={'100%'} />
        </MainImage>
      </ChildPaddingContainer>
    </AppContainer>
  );
}
