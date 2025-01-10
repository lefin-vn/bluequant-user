'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppGrid } from '@/components/Grid';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { ModalReviewSelectAlpha } from '@/components/modal/ModalReviewSelectAlpha';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaSort, AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useVisible } from '@/hooks/use-visible';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { UpdateBotState } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { AlphaListTopWrap } from '@/sections/alpha-list/AlphaListTopWrap';
import { GenerateUtil } from '@/utils/generate';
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
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { UpdateBotSelectAlphasFooter } from './UpdateBotSelectAlphasFooter';
import { UpdateBotSelectAlphasHeader } from './UpdateBotSelectAlphasHeader';
import { Sort } from '@/dto/common.dto';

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
    paddingTop: 58,
  } as SxProps,
}));

export function UpdateBotEditAlphasComponent({
  handleUpdateState,
  handleCancel,
  alphasChecked,
  setAlphasChecked,
  bot,
  setBot,
}: {
  handleUpdateState: (state: UpdateBotState) => void;
  handleCancel: () => void;
  alphasChecked: AlphaDto[];
  setAlphasChecked: any;
  bot?: BotDto;
  setBot?: (bot: BotDto) => void;
}) {
  const { alphaMarketplace, loadingGetAlphaList, paramsGetAlphaMarketplace } =
    useAppSelector(getAlphaSlice);

  const [alphasOld, setAlphasOld] = useState<AlphaDto[]>([]);
  const t = useTranslations('index');

  const { handleChangeSort, formik } = useFetchAlphaList({
    take: 10000,
    status: AlphaStatus.APPROVE,
  });

  const {
    open: visibleModalReviewSelectAlpha,
    handleOpen: openModalReviewSelectAlpha,
    handleClose: closeModalReviewSelectAlpha,
  } = useVisible();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const onCheckAlpha = (alpha: AlphaDto, isChecked) => {
    isChecked
      ? setAlphasChecked((alphasChecked) => [...alphasChecked, alpha])
      : setAlphasChecked((alphasChecked) =>
          alphasChecked.filter((a) => a.id !== alpha.id)
        );
  };

  const handleDeleteBot = () => {
    console.log('botID', bot?.id);
  };

  // save oldAlphasSelected before select all & save newalphasSlected = join all alphas searched & current selected in one array
  const handleSelectAll = (value) => {
    if (value) {
      setAlphasOld(alphasChecked);
      const combinedArray = [...alphaMarketplace.data, ...alphasChecked];
      const uniqueArray = combinedArray.filter(
        (obj, index, self) => index === self.findIndex((t) => t.id === obj.id)
      );
      setAlphasChecked(uniqueArray);
    } else {
      setAlphasChecked(alphasOld);
    }
  };
  // check alphas selected includes all alphas on select
  const isChecked = () => {
    if (!alphasChecked.length || !alphaMarketplace.data?.length) return false;
    const setArray1 = new Set(alphasChecked.map((obj) => obj.id));
    const isArray2InArray1 = alphaMarketplace.data.every((obj) =>
      setArray1.has(obj.id)
    );
    return isArray2InArray1;
  };
  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Hidden smDown>
            <Stack alignItems='center' justifyContent='space-between'>
              <Stack flexDirection='column'>
                <Typography component='p' variant='h3'>
                  {`${t('submit_bot')} - ${GenerateUtil.generateBotName(bot)}`}
                </Typography>
                <Typography
                  component='div'
                  variant={'title1Medium' as any}
                  sx={{ fontWeight: 400 }}
                >
                  {t('select_alphas')}
                </Typography>
              </Stack>
              {/* <ButtonAdd
                onClick={() => handleUpdateState(UpdateBotState.ADD_MORE_ALPHA)}
                variant='outlined'
                size='small'
                className='custom'
              >
                + Add new alpha
              </ButtonAdd> */}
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
                  orderBy={paramsGetAlphaMarketplace.orderBy as AlphaSort}
                  sortBy={paramsGetAlphaMarketplace.sortBy as Sort}
                  totalAlpha={alphaMarketplace.meta?.itemCount || 0}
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
                alphas={alphaMarketplace.data}
                alphaCardProps={{
                  enableCheckBox: true,
                  enableFollowHeart: false,
                  onCheckSelect: onCheckAlpha,
                  showBtnBuy: false,
                }}
                alphasChecked={alphasChecked}
              />
              {/* {!!alphaMarketplace?.meta?.itemCount && (
                <AppPagination
                  callbackChangePage={handleChangePage}
                  count={alphaMarketplace.meta.pageCount}
                  page={alphaMarketplace.meta.page + 1}
                />
              )} */}
            </AppGrid>
          </AppGrid>
        </ChildPaddingContainer>
      </MainContainer>
      <Hidden smUp>
        <UpdateBotSelectAlphasHeader
          handleUpdateState={handleUpdateState}
          onBack={handleCancel}
          formik={formik}
          orderBy={paramsGetAlphaMarketplace.orderBy as AlphaSort}
          sortBy={paramsGetAlphaMarketplace.sortBy as Sort}
          handleSelectAll={handleSelectAll}
          isChecked={isChecked()}
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
        />
      </Hidden>

      <UpdateBotSelectAlphasFooter
        onReview={openModalReviewSelectAlpha}
        onCancel={handleCancel}
        onConfirm={() => handleUpdateState(UpdateBotState.SET_COMPOSITION)}
        onDelete={handleDeleteBot}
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
