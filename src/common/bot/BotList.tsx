'use client';

import { FormSearchBots } from '@/components/form/FormSearchBot';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { BotListByPStatistics } from '@/sections/bot-list/BotListByPerformanceStatistics';
import { BotListMobileHeader } from '@/sections/bot-list/BotListMobileHeader';
import { BotListTopWrap } from '@/sections/bot-list/BotListTopWrap';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/get-bot-performance-statistics-dto';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { Hidden, LinearProgress, Theme, useMediaQuery } from '@mui/material';
import { Fragment } from 'react';

export const BotListShare = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const { botPStatsList, loadingGetBotPStatsList, paramsGetBotPStatsList } =
    useAppSelector(getBotSlice);

  const { handleChangePage, handleChangeSort, formik } = useFetchBotList({});

  return (
    <AppGrid container spacing={2.5}>
      {isSmDown ? (
        <BotListMobileHeader
          sortValue={paramsGetBotPStatsList.orderBy as GetBotPStatisticsSort}
          totalBot={botPStatsList?.meta?.itemCount || 0}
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
            sortValue={paramsGetBotPStatsList.orderBy as GetBotPStatisticsSort}
            totalBot={botPStatsList?.meta?.itemCount || 0}
            callBackSortSelect={handleChangeSort}
          />
        </Hidden>
        {loadingGetBotPStatsList && <LinearProgress sx={{ marginBottom: 2 }} />}
        {!!botPStatsList?.meta?.itemCount && (
          <Fragment>
            <BotListByPStatistics data={botPStatsList} />
            <AppPagination
              callbackChangePage={handleChangePage}
              count={botPStatsList.meta.pageCount}
              page={botPStatsList.meta.page + 1}
            />
          </Fragment>
        )}
      </AppGrid>
    </AppGrid>
  );
};
