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
  Button,
  Hidden,
  LinearProgress,
  Stack,
  SxProps,
  Typography,
  buttonBaseClasses,
  styled,
} from '@mui/material';
import { Fragment, useEffect } from 'react';
import { UpdateBotSelectAlphasFooter } from './UpdateBotSelectAlphasFooter';
import { UpdateBotSelectAlphasHeader } from './UpdateBotSelectAlphasHeader';

const MainComponent = styled('div')(({ theme }) => ({
  background: '#F4F4F4',
  minHeight: '100vh',
  position: 'relative',
}));

export const ButtonAdd = styled(Button)(({ theme }) => ({
  height: '30px',
  borderRadius: '6px',
  [`&.${buttonBaseClasses.root}:before`]: {
    border: 'none !important',
    borderRadius: '6px !important',
  } as SxProps,
}));

const MainContainer = styled(AppContainer)(({ theme }) => ({
  paddingTop: 80,
  paddingBottom: 160,
  [theme.breakpoints.down('sm')]: {
    paddingTop: 140,
  } as SxProps,
}));

export function UpdateBotEditAlphasComponent({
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

  const {
    open: visibleModalReviewSelectAlpha,
    handleOpen: openModalReviewSelectAlpha,
    handleClose: closeModalReviewSelectAlpha,
  } = useVisible();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Hidden smDown>
            <Stack alignItems='center' justifyContent='space-between'>
              <Stack alignItems='center'>
                <ArrowBackIcon className='hv' onClick={handleCancel} />
                <Typography component='h3' variant='h3' ml={3}>
                  Edit bot
                </Typography>
              </Stack>
              <ButtonAdd
                onClick={() => handleUpdateState(UpdateBotState.ADD_MORE_ALPHA)}
                variant='outlined'
                size='small'
                className='custom'
              >
                + Add new alpha
              </ButtonAdd>
            </Stack>
          </Hidden>
          <AppGrid container spacing={2.5} mt={3}>
            <Hidden smDown>
              <AppGrid sm={3}>
                <FormSearchAlphas formik={formik} />
              </AppGrid>
            </Hidden>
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
        <UpdateBotSelectAlphasHeader
          handleUpdateState={handleUpdateState}
          onBack={handleCancel}
          formik={formik}
          sortValue={
            paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
          }
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
        />
      </Hidden>

      <UpdateBotSelectAlphasFooter
        onReview={openModalReviewSelectAlpha}
        onCancel={handleCancel}
      />
      <ModalReviewSelectAlpha
        open={visibleModalReviewSelectAlpha}
        onClose={closeModalReviewSelectAlpha}
        alphas={alphaMarketplace?.data}
      />
    </MainComponent>
  );
}
