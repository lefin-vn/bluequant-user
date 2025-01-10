'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { ModalReviewSelectAlpha } from '@/components/modal/ModalReviewSelectAlpha';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useVisible } from '@/hooks/use-visible';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { UpdateBotState } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { AlphaListTopWrap } from '@/sections/alpha-list/AlphaListTopWrap';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Hidden,
  LinearProgress,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { UpdateBotAddAlphasFooter } from './UpdateBotAddAlphasFooter';
import { UpdateBotAddAlphasHeader } from './UpdateBotAddAlphasHeader';
import { Sort } from '@/dto/common.dto';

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
  alphasChecked,
  setAlphasChecked,
}: {
  handleUpdateState: (state: UpdateBotState) => void;
  handleCancel?: () => void;
  alphasChecked?: AlphaDto[];
  setAlphasChecked?: (alphas: AlphaDto[]) => void;
}) {
  const { alphaMarketplace, loadingGetAlphaList, paramsGetAlphaMarketplace } =
    useAppSelector(getAlphaSlice);

  const [alphasCheckedTemporary, setAlphasCheckedTemporary] = useState<
    AlphaDto[]
  >([]);

  const { handleChangePage, handleChangeSort, formik } = useFetchAlphaList({
    ...paramsGetAlphaMarketplace,
    take: 1000,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    open: visibleModalReviewSelectAlpha,
    handleOpen: openModalReviewSelectAlpha,
    handleClose: closeModalReviewSelectAlpha,
  } = useVisible();

  const onCheckAlpha = (alpha: AlphaDto, isChecked) => {
    isChecked
      ? setAlphasCheckedTemporary((prev) => [...prev, alpha])
      : setAlphasCheckedTemporary((prev) =>
          prev.filter((a) => a.id !== alpha.id)
        );
  };

  const handleUpdateBot = async () => {
    // try {
    //   const postData = { ...botUpdate, botCompositions: alphasCheckedTemporary };
    //   await botAuthRequest.update(botUpdate.id, postData);
    //   dispatch(
    //     setModalFullLayout({
    //       visible: true,
    //       modalLayout: ModalLayout.UPDATE_BOT,
    //       botUpdate: { ...botUpdate, botCompositions: alphasCheckedTemporary },
    //     })
    //   );
    // } catch (error: any) {
    //   toast.error(error?.data?.message);
    // }
  };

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
                  orderBy={paramsGetAlphaMarketplace.orderBy as AlphaSort}
                  sortBy={paramsGetAlphaMarketplace.sortBy as Sort}
                  totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
                  callBackSortSelect={handleChangeSort}
                  enableCheckSelectAlpha
                />
              </Hidden>
              {loadingGetAlphaList && (
                <LinearProgress sx={{ marginBottom: 2 }} />
              )}
              <CardAlphaGridShare
                applyDefault
                alphas={alphaMarketplace?.data}
                alphaCardProps={{
                  enableCheckBox: true,
                  enableFollowHeart: false,
                  onCheckSelect: onCheckAlpha,
                }}
                alphasChecked={alphasCheckedTemporary}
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
          orderBy={paramsGetAlphaMarketplace.orderBy as AlphaSort}
          sortBy={paramsGetAlphaMarketplace.sortBy as Sort}
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
        />
      </Hidden>
      <UpdateBotAddAlphasFooter
        handleUpdateState={handleUpdateState}
        onReview={openModalReviewSelectAlpha}
        handleSaveChange={handleUpdateBot}
      />
      <ModalReviewSelectAlpha
        open={visibleModalReviewSelectAlpha}
        onClose={closeModalReviewSelectAlpha}
        alphas={alphasCheckedTemporary}
        handleSaveChange={handleUpdateBot}
      />
    </MainComponent>
  );
}
