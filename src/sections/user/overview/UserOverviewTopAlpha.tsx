'use client';

import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { NavigationLink } from '@/components/NavigationLink';
import { AlphaCard } from '@/components/card/AlphaCard';
import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { ALPHA_LIST_TYPE, AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { getAllAlphaStart, getAlphaSlice } from '@/redux/slices/alpha-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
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
import { useDispatch } from 'react-redux';
import 'swiper/css';

export const UserOverviewTopAlpha = ({ relativePathUrl }) => {
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const { myProfile } = useAppSelector(getUserSlice);
  const dispatch = useDispatch();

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
      <Typography variant={'title1Semi' as any}>{t('top_alpha')}</Typography>
      <Hidden smDown>
        <AppGrid container spacing={2} minWidth={600}>
          {!alphaMarketplace?.data || alphaMarketplace?.data?.length == 0 ? (
            <EmptyData />
          ) : (
            alphaMarketplace?.data?.map((item, index) => (
              <AppGrid key={index} xs={6}>
                <AlphaCard
                  alphaStatistic={(item as AlphaDto)?.alphaStatistic}
                  alpha={item}
                  isOverview
                />
              </AppGrid>
            ))
          )}
        </AppGrid>
      </Hidden>
      <Hidden smUp>
        <SwiperAlphaCardMobile alphas={alphaMarketplace?.data} />
      </Hidden>
      {alphaMarketplace?.meta?.hasNextPage && (
        <Box textAlign='center'>
          <NavigationLink href={`${relativePathUrl}?tab=ALPHA`}>
            <Button
              sx={{ mt: 1.5, width: isSmDown ? '100%' : '100px' }}
              variant='outlined'
              onClick={() =>
                dispatch(
                  getAllAlphaStart({
                    params: {
                      page: 0,
                      take: 12,
                      ownerId: myProfile?.id,
                      orderBy: AlphaSort.topReturnMonth,
                      sortBy: Sort.DESC,
                    },
                    apiType: ALPHA_LIST_TYPE.SEARCH,
                  })
                )
              }
            >
              {t('see_all')}
            </Button>
          </NavigationLink>
        </Box>
      )}
    </Stack>
  );
};
