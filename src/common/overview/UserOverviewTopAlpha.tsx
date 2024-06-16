'use client';

import { AppGrid } from '@/components/Grid';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import {
  Box,
  Button,
  Hidden,
  Stack,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { AlphaCard } from '@/components/card/AlphaCard';
import 'swiper/css';
import { NavigationLink } from '@/components/NavigationLink';
import { IUserPageTab } from '@/interface/user-interface/user-tab-interface';
import { AuthorPageTabName } from '@/interface/author-interface/author-tab-interface';

export const UserOverviewTopAlpha = ({ isAuthorPage }) => {
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);

  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <Stack
      direction='column'
      gap={1.5}
      sx={{
        mt: isSmDown ? 1 : 5,
        ...(!isSmDown && {
          background: '#FCFCFC',
          padding: '16px',
          borderRadius: '12px',
          boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
        }),
      }}
    >
      <Typography variant={'title1Semi' as any}>
        {t('label_top_alpha')}
      </Typography>
      <Hidden smDown>
        <AppGrid container spacing={2} minWidth={600}>
          {alphaMarketplace?.data?.map((item, index) => (
            <AppGrid key={index} xs={6}>
              <AlphaCard alphaPerformance={item} haveOwned={index % 3 === 0} />
            </AppGrid>
          ))}
        </AppGrid>
      </Hidden>
      <Hidden smUp>
        <SwiperAlphaCardMobile alphas={alphaMarketplace?.data} />
      </Hidden>
      <Box textAlign='center'>
        <NavigationLink
          href={
            isAuthorPage
              ? `/author/example?tab=${AuthorPageTabName.CREATED_ALPHA}`
              : `/user?tab=${IUserPageTab.ALPHA}`
          }
        >
          <Button
            sx={{ mt: 1.5, width: isSmDown ? '100%' : '100px' }}
            variant='outlined'
          >
            {t('btn_see_all')}
          </Button>
        </NavigationLink>
      </Box>
    </Stack>
  );
};
