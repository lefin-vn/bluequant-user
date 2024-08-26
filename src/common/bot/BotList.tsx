'use client';

import { FormSearchBots } from '@/components/form/FormSearchBot';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { BotStatus, GetBotPStatisticsSort } from '@/dto/bot-dto/bot.enum';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { BotListByStatistic } from '@/sections/bot-list/BotListByPerformanceStatistics';
import { BotListMobileHeader } from '@/sections/bot-list/BotListMobileHeader';
import { BotListTopWrap } from '@/sections/bot-list/BotListTopWrap';
import { Hidden, LinearProgress, Theme, useMediaQuery } from '@mui/material';
import { Fragment } from 'react';

export const BotListShare = ({
  creatorId = undefined,
  isMyProfile = false,
}: {
  creatorId?: number;
  isMyProfile?: boolean;
}) => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { myProfile } = useAppSelector(getUserSlice);

  const { botList, loadingGetBotList, paramsGetBotList } =
    useAppSelector(getBotSlice);

  const { handleChangePage, handleChangeSort, formik } = useFetchBotList({
    status: BotStatus.REGULAR,
    creatorId: creatorId || myProfile?.id,
  });

  return (
    <AppGrid container spacing={2.5}>
      {isSmDown ? (
        <BotListMobileHeader
          sortValue={paramsGetBotList.orderBy as GetBotPStatisticsSort}
          totalBot={botList?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
          formik={formik}
        />
      ) : (
        <AppGrid sm={3}>
          <FormSearchBots formik={formik} />
        </AppGrid>
      )}
      <AppGrid xs={12} sm={9}>
        <Hidden smDown>
          <BotListTopWrap
            sortValue={paramsGetBotList.orderBy as GetBotPStatisticsSort}
            totalBot={botList?.meta?.itemCount || 0}
            callBackSortSelect={handleChangeSort}
          />
        </Hidden>
        {loadingGetBotList && <LinearProgress sx={{ marginBottom: 2 }} />}
        <Fragment>
          <BotListByStatistic bots={botList.data} isMyProfile={isMyProfile} />
          {!!botList?.meta?.itemCount && (
            <AppPagination
              callbackChangePage={handleChangePage}
              count={botList.meta.pageCount}
              page={botList.meta.page + 1}
            />
          )}
        </Fragment>
      </AppGrid>
    </AppGrid>
  );
};
