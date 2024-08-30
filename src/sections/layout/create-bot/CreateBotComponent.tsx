'use client';

import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useFetchAlgorithm } from '@/hooks/fetch/use-fetch-algorithm';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { CreateBotState } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { UserFormCreateBot } from '@/sections/user/modal-create-alpha/UserFormCreateBot';
import { GenerateUtil } from '@/utils/generate';
import { CircularProgress, Stack } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { CreateBotSelectAlphas } from './CreateBotSelectAlphas';
import { useIntlRouter } from '@/navigation';
import { CreateBotSetComposition } from './CreateBotSetComposition';
import { CompositionState } from '@/utils/composition';

export function CreateBotComponent({ onClose }: { onClose: any }) {
  useFetchAlgorithm();
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isShowChart, setIsShowChart] = useState(false);
  const router = useIntlRouter();

  const [stateComposition, setStateComposition] = useState<CompositionState[]>(
    []
  );

  const [alphasChecked, setAlphasChecked] = useState<AlphaDto[]>([]);
  const t = useTranslations('index');
  const [alphasOld, setAlphasOld] = useState<AlphaDto[]>([]);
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
      alphaIds: [],
      algorithmId: 1,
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
      await router.push('/my-profile?tab=BOT&botStatus=temporary_bot');
      onClose();
    } catch (error: any) {
      setErrorMessage(error.data.message);
      setIsLoading(false);
    }
  };

  const handleNext = (value?: any) => {
    if (createBotState === CreateBotState.SELECT_ALPHAS) {
      const defaultStateComposition: CompositionState[] = alphasChecked.map(
        (item) => ({
          id: item.id as number,
          percent: 100 / alphasChecked.length,
        })
      );
      setStateComposition(defaultStateComposition);
      setCreateBotState(CreateBotState.SET_COMPOSITION);
      return;
    }
    if (createBotState === CreateBotState.SET_COMPOSITION) {
      setCreateBotState(CreateBotState.FORM_INPUT);
      return;
    }
    if (createBotState === CreateBotState.FORM_INPUT) {
      const alphaIds = alphasChecked.map((i) => i.id);
      const compositions = stateComposition.map((i) => i.percent);
      const dataPost = {
        ...value,
        alphaIds,
        compositions,
      };
      handleCreateBot(dataPost);
    }
  };

  useEffect(() => {
    errorMessage && setErrorMessage('');
  }, [createBotState]);

  const onCheckSelect = (alpha: AlphaDto, isChecked) => {
    isChecked
      ? setAlphasChecked((alphasChecked) => [...alphasChecked, alpha])
      : setAlphasChecked((alphasChecked) =>
          alphasChecked.filter((a) => a.id !== alpha.id)
        );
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

  const handleRunBacktest = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsShowChart(true);
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      }, 200);
    }, 2000);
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
      case CreateBotState.SET_COMPOSITION:
        return (
          <CreateBotSetComposition
            handleCancel={() => handleCancel(CreateBotState.SELECT_ALPHAS)}
            handleUpdateState={handleNext}
            alphasChecked={alphasChecked}
            stateComposition={stateComposition}
            setStateComposition={setStateComposition}
          />
        );
      case CreateBotState.FORM_INPUT:
        return (
          <UserFormCreateBot
            handleBack={() => handleCancel(CreateBotState.SET_COMPOSITION)}
            handleSubmit={(value) => handleNext(value)}
            errorMessage={errorMessage}
            formik={formik}
            alphasChecked={alphasChecked}
            handleRunBacktest={handleRunBacktest}
            isShowChart={isShowChart}
            stateComposition={stateComposition}
          />
        );
      default:
        return <></>;
    }
  };

  return (
    <>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isLoading}
      >
        <Stack justifyContent='center' alignItems='center' height='100vh'>
          <CircularProgress />
        </Stack>
      </Backdrop>
      {renderMainContent()}
    </>
  );
}
