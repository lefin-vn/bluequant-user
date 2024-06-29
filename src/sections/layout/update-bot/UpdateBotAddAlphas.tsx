'use client';

import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { AppGrid } from '@/components/Grid';
import { ModalReviewSelectAlpha } from '@/components/modal/ModalReviewSelectAlpha';
import { AppPagination } from '@/components/Pagination';
import { AlphaListTopWrap } from '@/sections/alpha-list/AlphaListTopWrap';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useVisible } from '@/hooks/use-visible';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { UpdateBotState } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Hidden,
  LinearProgress,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { Fragment, useEffect } from 'react';
import { UpdateBotAddAlphasFooter } from './UpdateBotAddAlphasFooter';
import { UpdateBotAddAlphasHeader } from './UpdateBotAddAlphasHeader';

const MainComponent = styled('div')(({ theme }) => ({
  background: '#F4F4F4',
  minHeight: '100vh',
  position: 'relative',
}));

const MainContainer = styled(AppContainer)(({ theme }) => ({
  paddingTop: 80,
  paddingBottom: 160,
  [theme.breakpoints.down('sm')]: {
    paddingTop: 140,
  } as SxProps,
}));

export function UpdateBotAddMoreAlphaComponent({
  handleUpdateState,
  handleCancel,
}: {
  handleUpdateState: (state: UpdateBotState) => void;
  handleCancel: () => void;
}) {
  const { alphaMarketplace, loadingGetAlphaPStatsList } =
    useAppSelector(getAlphaSlice);

  const { handleChangePage, handleChangeSort, formik } = useFetchAlphaList({});

  const { paramsGetAlphaMarketplace } = useAppSelector(getAlphaSlice);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    open: visibleModalReviewSelectAlpha,
    handleOpen: openModalReviewSelectAlpha,
    handleClose: closeModalReviewSelectAlpha,
  } = useVisible();

  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Hidden smDown>
            <Stack alignItems='center' justifyContent='space-between'>
              <Stack alignItems='center'>
                <ArrowBackIcon
                  className='hv'
                  onClick={() =>
                    handleUpdateState(UpdateBotState.UPDATE_LIST_ALPHAS)
                  }
                />
                <Typography component='h3' variant='h3' ml={3}>
                  Add more alpha
                </Typography>
              </Stack>
            </Stack>
          </Hidden>
          <AppGrid container spacing={2.5} mt={3}>
            <AppGrid sm={3}>
              <FormSearchAlphas formik={formik} />
            </AppGrid>
            <AppGrid xs={12} sm={9}>
              <Hidden smDown>
                <AlphaListTopWrap
                  sortValue={
                    paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
                  }
                  totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
                  callBackSortSelect={handleChangeSort}
                  enableCheckSelectAlpha
                />
              </Hidden>
              {loadingGetAlphaPStatsList && (
                <LinearProgress sx={{ marginBottom: 2 }} />
              )}
              <CardAlphaGridShare
                applyDefault
                alphas={alphaMarketplace?.data}
                alphaCardProps={{
                  enableCheckBox: true,
                  enableFollowHeart: false,
                }}
              />
              {!!alphaMarketplace?.meta?.itemCount && (
                <AppPagination
                  callbackChangePage={handleChangePage}
                  count={alphaMarketplace.meta.pageCount}
                  page={alphaMarketplace.meta.page + 1}
                />
              )}
            </AppGrid>
          </AppGrid>
        </ChildPaddingContainer>
      </MainContainer>
      <Hidden smUp>
        <UpdateBotAddAlphasHeader
          handleUpdateState={handleUpdateState}
          formik={formik}
          sortValue={
            paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
          }
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
        />
      </Hidden>
      <UpdateBotAddAlphasFooter
        handleUpdateState={handleUpdateState}
        onReview={openModalReviewSelectAlpha}
      />
      <ModalReviewSelectAlpha
        open={visibleModalReviewSelectAlpha}
        onClose={closeModalReviewSelectAlpha}
        alphas={alphaMarketplace?.data}
      />
    </MainComponent>
  );
}
