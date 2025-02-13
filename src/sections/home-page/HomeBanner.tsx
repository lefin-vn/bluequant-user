import { ChildPaddingContainer } from '@/components/card/Container';
import { Box, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { IThemeCustom } from '../theme/theme';
import { HomeSlider } from './HomeSlider';
import { values } from 'lodash';
import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';

const LabelGlobalTraders = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: 64,
  lineHeight: '78px',
  background: `linear-gradient(95.04deg, #4198FF 0%, #4198FF 33%, #0033C7 67%, #000086 99%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  [theme.breakpoints.down('sm')]: {
    fontWeight: 500,
    fontSize: 36,
    lineHeight: '44px',
  } as SxProps,
  //   color: (theme as IThemeCustom).palette.banner,
})) as typeof Typography;
const LabelTotalUsed = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Medium,

  [theme.breakpoints.down('sm')]: {
    fontWeight: 500,
    fontSize: 16,
    lineHeight: '24px',
  } as SxProps,

  //   color: (theme as IThemeCustom).palette.banner,
})) as typeof Typography;

export const BannerContainer = styled(Box)(({ theme }) => ({
  paddingRight: 60,
  paddingLeft: 60,
  paddingTop: 80,
  paddingBottom: 160,
  background: '#E8F1FC',
  position: 'relative',
  width: '100%',
  [theme.breakpoints.down('sm')]: {
    paddingRight: 16,
    paddingLeft: 16,
    paddingTop: 60,
    paddingBottom: 80,
  } as SxProps,
})) as typeof Box;

export const MainStack = styled(Stack)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
  } as SxProps,
})) as typeof Stack;

export const ListTypography = styled(Stack)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    flex: 'none',
    width: '80%',
  } as SxProps,
})) as typeof Stack;
export const BodyImg = styled(Stack)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    flex: 'none',
  } as SxProps,
})) as typeof Stack;

export const Image = styled('img')(({ theme }) => ({
  width: '108%',
  [theme.breakpoints.down('lg')]: {
    width: '100%',
  } as SxProps,
})) as typeof Image;

export function HomeBanner() {
  const t = useTranslations('index');

  const { topAuthorList } = useAppSelector(getUserSlice);

  return (
    <Fragment>
      <BannerContainer>
        <ChildPaddingContainer>
          <MainStack gap={3} direction='row'>
            <ListTypography gap={3} flex={1} direction='column'>
              <LabelGlobalTraders>
                {t('copy_global_elite_traders')}
              </LabelGlobalTraders>
              <LabelTotalUsed>
                {t('description_banner_landingpage_val', {
                  value: topAuthorList?.meta?.itemCount || 0,
                })}
              </LabelTotalUsed>
            </ListTypography>
            <BodyImg flex={1}>
              <Image src='/images/banner.png' alt='banner' />
            </BodyImg>
          </MainStack>
          <HomeSlider />
        </ChildPaddingContainer>
      </BannerContainer>
    </Fragment>
  );
}
