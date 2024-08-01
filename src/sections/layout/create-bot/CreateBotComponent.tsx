'use client';

import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { CreateBotState } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { UserFormCreateBot } from '@/sections/user/modal-create-alpha/UserFormCreateBot';
import { GenerateUtil } from '@/utils/generate';
import { CircularProgress, Stack } from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { CreateBotSelectAlphas } from './CreateBotSelectAlphas';

export function CreateBotComponent({ onClose }: { onClose: any }) {
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [alphasChecked, setAlphasChecked] = useState<AlphaPerformanceDto[]>([]);
  const t = useTranslations('index');
  const [alphasOld, setAlphasOld] = useState<AlphaPerformanceDto[]>([]);
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const {
    handleChangePage,
    handleChangeSort,
    formik: formikUseFetch,
  } = useFetchAlphaList({
    take: 1000,
    status: AlphaStatus.APPROVE,
    isSelling: true,
  });

  const [createBotState, setCreateBotState] = useState<CreateBotState>(
    CreateBotState.SELECT_ALPHAS
  );

  const formik = useFormik<BotDto>({
    initialValues: {
      name: '',
      description: '',
      price: 0,
      botAlphas: [],
    },
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')),
      price: Yup.string().required(GenerateUtil.requireMsg(t, 'price')),
    }),
    onSubmit: (values) => {},
    validateOnBlur: false,
  });

  const handleCancel = (value: CreateBotState) => {
    if (createBotState === CreateBotState.SELECT_ALPHAS) {
      onClose();
    }
    setCreateBotState(value);
  };

  const handleCreateBot = async (data?: any) => {
    try {
      setIsLoading(true);
      await botAuthRequest.create(data);
      await toast.success(GenerateUtil.CreateSuccessMsg(t, 'temporary_bot'));
      setIsLoading(false);
      onClose();
    } catch (error: any) {
      setErrorMessage(error.data.message);
      setIsLoading(false);
    }
  };

  const handleNext = (value?: any) => {
    if (createBotState === CreateBotState.SELECT_ALPHAS) {
      setCreateBotState(CreateBotState.FORM_INPUT);
      return;
    }
    if (createBotState === CreateBotState.FORM_INPUT) {
      const dataPost = {
        ...value,
        botAlphas: alphasChecked,
      };
      handleCreateBot(dataPost);
    }
  };

  useEffect(() => {
    errorMessage && setErrorMessage('');
  }, [createBotState]);

  const onCheckSelect = (alpha: AlphaPerformanceDto, isChecked) => {
    isChecked
      ? setAlphasChecked((alphasChecked) => [...alphasChecked, alpha])
      : setAlphasChecked((alphasChecked) =>
          alphasChecked.filter((a) => a.alpha?.id !== alpha.alpha?.id)
        );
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

  const renderMainContent = () => {
    switch (createBotState) {
      case CreateBotState.SELECT_ALPHAS:
        return (
          <CreateBotSelectAlphas
            handleCancel={() => handleCancel(CreateBotState.SELECT_ALPHAS)}
            handleUpdateState={handleNext}
            alphasChecked={alphasChecked}
            setAlphasChecked={setAlphasChecked}
            handleChangePage={handleChangePage}
            handleChangeSort={handleChangeSort}
            formik={formikUseFetch}
            onCheckSelect={onCheckSelect}
            handleSelectAll={handleSelectAll}
          />
        );
      case CreateBotState.FORM_INPUT:
        return (
          <UserFormCreateBot
            handleBack={() => handleCancel(CreateBotState.SELECT_ALPHAS)}
            handleSubmit={(value) => handleNext(value)}
            errorMessage={errorMessage}
            formik={formik}
            alphasChecked={alphasChecked}
          />
        );
      default:
        return <></>;
    }
  };

  return (
    <>
      {isLoading ? (
        <Stack justifyContent='center' alignItems='center' height='100vh'>
          <CircularProgress />
        </Stack>
      ) : (
        renderMainContent()
      )}
    </>
  );
}
