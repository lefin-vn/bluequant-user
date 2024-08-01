'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { AppGrid } from '@/components/Grid';
import { ModalReviewSelectAlpha } from '@/components/modal/ModalReviewSelectAlpha';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/alpha.enum';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useVisible } from '@/hooks/use-visible';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { UpdateBotState } from '@/redux/slices/bot-slice';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { AlphaListTopWrap } from '@/sections/alpha-list/AlphaListTopWrap';
import { GenerateUtil } from '@/utils/generate';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Button,
  buttonBaseClasses,
  CircularProgress,
  Hidden,
  LinearProgress,
  Stack,
  styled,
  SxProps,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { UpdateBotSelectAlphasFooter } from './UpdateBotSelectAlphasFooter';
import { UpdateBotSelectAlphasHeader } from './UpdateBotSelectAlphasHeader';
import { ModalUpdateInformationAlpha } from '@/components/modal/ModalUpdateInformationAlpha';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { BlueEditIconSvg } from '@/components/svgs/BlueEditIcon';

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
  alphasChecked,
  setAlphasChecked,
  bot,
  setBot,
}: {
  handleUpdateState: (state: UpdateBotState) => void;
  handleCancel: () => void;
  alphasChecked: AlphaPerformanceDto[];
  setAlphasChecked: any;
  bot?: BotDto;
  setBot?: (bot: BotDto) => void;
}) {
  const {
    alphaMarketplace,
    loadingGetAlphaPStatsList,
    paramsGetAlphaMarketplace,
  } = useAppSelector(getAlphaSlice);

  const [alphasOld, setAlphasOld] = useState<AlphaPerformanceDto[]>([]);

  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useAppDispatch();
  const t = useTranslations('index');

  const { handleChangeSort, formik } = useFetchAlphaList({
    take: 10000,
    status: AlphaStatus.APPROVE,
    isSelling: true,
  });

  const {
    open: visibleModalReviewSelectAlpha,
    handleOpen: openModalReviewSelectAlpha,
    handleClose: closeModalReviewSelectAlpha,
  } = useVisible();
  const {
    open: visibleModalUpdateInformationAlpha,
    handleOpen: openModalUpdateInformationAlpha,
    handleClose: closeModalUpdateInformationAlpha,
  } = useVisible();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const onCheckAlpha = (alpha: AlphaPerformanceDto, isChecked) => {
    isChecked
      ? setAlphasChecked((alphasChecked) => [...alphasChecked, alpha])
      : setAlphasChecked((alphasChecked) =>
          alphasChecked.filter((a) => a.alpha?.id !== alpha?.alpha?.id)
        );
  };
  const handleUpdateBot = async () => {
    try {
      setIsLoading(true);
      const postData = {
        name: bot?.name,
        botAlphas: alphasChecked,
      };
      const response = await botAuthRequest.update(bot?.id, postData);
      setBot && setBot(response);
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'temporary_bot'));
      dispatch(
        setModalFullLayout({
          visible: false,
          modalLayout: ModalLayout.UPDATE_BOT,
        })
      );
      setIsLoading(false);
    } catch (error: any) {
      setIsLoading(false);
      toast.error(error.data.message);
    }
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
        (obj, index, self) =>
          index === self.findIndex((t) => t.alpha?.id === obj.alpha?.id)
      );
      setAlphasChecked(uniqueArray);
    } else {
      setAlphasChecked(alphasOld);
    }
  };
  // check alphas selected includes all alphas on select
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
      {isLoading ? (
        <Stack
          justifyContent='center'
          alignItems='center'
          height='100%'
          minHeight={'100vh'}
        >
          <CircularProgress />
        </Stack>
      ) : (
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
                  onClick={openModalUpdateInformationAlpha}
                  variant='outlined'
                  size='small'
                  className='custom'
                  startIcon={<BlueEditIconSvg />}
                >
                  {t('change_val', { value: 'Information' })}
                </ButtonAdd>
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
                    sortValue={
                      paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
                    }
                    totalAlpha={alphaMarketplace.meta?.itemCount || 0}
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
      )}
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
        onConfirm={handleUpdateBot}
        onDelete={handleDeleteBot}
      />
      <ModalReviewSelectAlpha
        open={visibleModalReviewSelectAlpha}
        onClose={closeModalReviewSelectAlpha}
        alphas={alphasChecked}
        handleSaveChange={setAlphasChecked}
      />

      <ModalUpdateInformationAlpha
        open={visibleModalUpdateInformationAlpha}
        onClose={closeModalUpdateInformationAlpha}
        bot={bot}
        setBot={setBot}
      />
    </MainComponent>
  );
}
