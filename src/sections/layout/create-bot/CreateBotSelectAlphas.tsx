'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { IAlphaCardProps } from '@/components/card/AlphaCard/interface';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { ModalReviewSelectAlpha } from '@/components/modal/ModalReviewSelectAlpha';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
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
  useMediaQuery,
  Theme,
  Alert,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { CreateBotSelectAlphasFooter } from './CreateBotSelectAlphasFooter';
import { CreateBotSelectAlphasHeader } from './CreateBotSelectAlphasHeader';
import { DefaultLayout } from '../DefaultLayout';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { useFetchBotTemporary } from '@/hooks/fetch/use-fetch-bot-temporary';
import { NavigationLink } from '@/components/NavigationLink';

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
  alphasChecked: AlphaDto[];
  setAlphasChecked: (value: AlphaDto[]) => void;
  handleChangePage: (value: number) => void;
  handleChangeSort: (value: GetAlphaPStatisticsSort) => void;
  formik: any;
  handleSelectAll: IAlphaListTopWarp['callBackSelect'];
  onCheckSelect: IAlphaCardProps['onCheckSelect'];
}) {
  const { alphaMarketplace, loadingGetAlphaList } =
    useAppSelector(getAlphaSlice);
  const { botTemporaries } = useFetchBotTemporary();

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
    const setArray1 = new Set(alphasChecked.map((obj) => obj.id));
    const isArray2InArray1 = alphaMarketplace.data.every((obj) =>
      setArray1.has(obj.id)
    );
    return isArray2InArray1;
  };

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <>
      <AppContainer sx={{ mt: isSmDown ? 10.5 : 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <Hidden smDown>
            <Stack flexDirection={'column'}>
              <Typography component='p' variant='h3'>
                {t('submit_bot')}
              </Typography>
              <Typography
                component='div'
                variant={'title1Medium' as any}
                sx={{ fontWeight: 400 }}
              >
                {t('select_alphas')}
              </Typography>
              {botTemporaries.length >= 3 && (
                <Alert severity='warning' variant='filled'>
                  {`${t('warning_max_temporary')} `}
                  <NavigationLink href='/bot-detail?bot_temporary=example'>
                    {t('click_back_home')}
                  </NavigationLink>
                </Alert>
              )}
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
              {loadingGetAlphaList && (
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
                isLazyLoad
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
      </AppContainer>
      <Hidden smUp>
        <CreateBotSelectAlphasHeader
          onBack={handleCancel}
          formik={formik}
          sortValue={
            paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
          }
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
          handleSelectAll={handleSelectAll}
          isChecked={isChecked()}
        />
      </Hidden>
      <CreateBotSelectAlphasFooter
        onSave={onSaveBot}
        onCancel={handleCancel}
        onReview={openModalReviewSelectAlpha}
        disabledNext={alphasChecked.length === 0}
      />
      <ModalReviewSelectAlpha
        open={visibleModalReviewSelectAlpha}
        onClose={closeModalReviewSelectAlpha}
        alphas={alphasChecked}
        handleSaveChange={setAlphasChecked}
      />
    </>
  );
}
