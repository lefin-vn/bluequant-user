'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { IAlphaCardProps } from '@/components/card/AlphaCard';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { AppGrid } from '@/components/Grid';
import { ModalReviewSelectAlpha } from '@/components/modal/ModalReviewSelectAlpha';
import { AppPagination } from '@/components/Pagination';
import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import { useVisible } from '@/hooks/use-visible';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import {
  AlphaListTopWrap,
  IAlphaListTopWarp,
} from '@/sections/alpha-list/AlphaListTopWrap';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Hidden,
  LinearProgress,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { CreateBotSelectAlphasFooter } from './CreateBotSelectAlphasFooter';
import { CreateBotSelectAlphasHeader } from './CreateBotSelectAlphasHeader';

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

export function CreateBotSelectAlphas({
  handleUpdateState,
  handleCancel,
  alphasChecked,
  setAlphasChecked,
  handleChangePage,
  handleChangeSort,
  formik,
  onCheckSelect,
  handleSelectAll,
}: {
  handleUpdateState: () => void;
  handleCancel: () => void;
  alphasChecked: AlphaPerformanceDto[];
  setAlphasChecked: (value: AlphaPerformanceDto[]) => void;
  handleChangePage: (value: number) => void;
  handleChangeSort: (value: GetAlphaPStatisticsSort) => void;
  formik: any;
  handleSelectAll: IAlphaListTopWarp['callBackSelect'];
  onCheckSelect: IAlphaCardProps['onCheckSelect'];
}) {
  const { alphaMarketplace, loadingGetAlphaPStatsList } =
    useAppSelector(getAlphaSlice);

  const { paramsGetAlphaMarketplace } = useAppSelector(getAlphaSlice);

  const {
    open: visibleModalReviewSelectAlpha,
    handleOpen: openModalReviewSelectAlpha,
    handleClose: closeModalReviewSelectAlpha,
  } = useVisible();

  const onSaveBot = () => {
    handleUpdateState();
    // router.push('/bot-detail?bot_temporary=example');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const t = useTranslations('index');

  // check alphas selected includes all alphas on search
  const isChecked = () => {
    if (!alphasChecked.length || !alphaMarketplace.data?.length) return false;
    const setArray1 = new Set(alphasChecked.map((obj) => obj.alpha?.id));
    const isArray2InArray1 = alphaMarketplace.data.every((obj) =>
      setArray1.has(obj.alpha?.id)
    );
    return isArray2InArray1;
  };

  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Hidden smDown>
            <Stack alignItems='center' spacing={3}>
              <ArrowBackIcon className='hv' onClick={handleCancel} />
              <Typography component='div' variant='h3'>
                {t('select_alphas')}
              </Typography>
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
                  callBackSelect={handleSelectAll}
                  isChecked={isChecked()}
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
                  onCheckSelect,
                  showBtnBuy: false,
                }}
                alphasChecked={alphasChecked}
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
        <CreateBotSelectAlphasHeader
          onBack={handleCancel}
          formik={formik}
          sortValue={
            paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
          }
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
        />
      </Hidden>
      <CreateBotSelectAlphasFooter
        onSave={onSaveBot}
        onCancel={handleCancel}
        onReview={openModalReviewSelectAlpha}
      />
      <ModalReviewSelectAlpha
        open={visibleModalReviewSelectAlpha}
        onClose={closeModalReviewSelectAlpha}
        alphas={alphasChecked}
        handleSaveChange={setAlphasChecked}
      />
    </MainComponent>
  );
}
