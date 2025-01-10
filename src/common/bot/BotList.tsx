'use client';

import { FormSearchBots } from '@/components/form/FormSearchBot';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { SearchBotDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus, BotSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { BotListByStatistic } from '@/sections/bot-list/BotListByPerformanceStatistics';
import { BotListMobileHeader } from '@/sections/bot-list/BotListMobileHeader';
import { BotListTopWrap } from '@/sections/bot-list/BotListTopWrap';
import { Hidden, LinearProgress, Theme, useMediaQuery } from '@mui/material';
import { Fragment } from 'react';

export const BotListShare = ({
  userInfo,
  isMyProfile = false,
  params,
}: {
  userInfo?: UserDto;
  isMyProfile?: boolean;
  params?: SearchBotDto;
}) => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { botList, loadingGetBotList, paramsGetBotList } =
    useAppSelector(getBotSlice);
  const { handleChangePage, handleChangeSort, formik } = useFetchBotList({
    status: BotStatus.REGULAR,
    ...params,
  });

  return (
    <AppGrid container spacing={2.5}>
      {isSmDown ? (
        <BotListMobileHeader
          orderBy={paramsGetBotList.orderBy as BotSort}
          sortBy={paramsGetBotList.sortBy as Sort}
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
            orderBy={paramsGetBotList.orderBy as BotSort}
            sortBy={paramsGetBotList.sortBy as Sort}
            totalBot={botList?.meta?.itemCount || 0}
            callBackSortSelect={handleChangeSort}
          />
        </Hidden>
        {loadingGetBotList && <LinearProgress sx={{ marginBottom: 2 }} />}
        <Fragment>
          <BotListByStatistic
            bots={botList.data}
            isMyProfile={isMyProfile}
            creatorId={userInfo?.id}
          />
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
