'use client';

import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { useFetchAlgorithm } from '@/hooks/fetch/use-fetch-algorithm';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useIntlRouter } from '@/navigation';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import {
  CreateBotState,
  getBotTemporariesStart,
} from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { GenerateUtil } from '@/utils/generate';
import { CircularProgress, Stack } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { DefaultLayout } from '../DefaultLayout';
import { CreateBotSelectAlphas } from './CreateBotSelectAlphas';

export function CreateBotComponent() {
  useFetchAlgorithm();
  const [isLoading, setIsLoading] = useState(false);
  const router = useIntlRouter();
  const dispatch = useAppDispatch();

  const [alphasChecked, setAlphasChecked] = useState<AlphaDto[]>([]);
  const t = useTranslations('index');
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const {
    handleChangePage,
    handleChangeSort,
    formik: formikUseFetch,
  } = useFetchAlphaList({
    take: 1000,
    status: AlphaStatus.APPROVE,
  });

  const [createBotState, setCreateBotState] = useState<CreateBotState>(
    CreateBotState.SELECT_ALPHAS
  );

  const handleCancel = (value: CreateBotState) => {
    if (createBotState === CreateBotState.SELECT_ALPHAS) {
      router.push('/');
    }
    setCreateBotState(value);
  };

  const handleCreateBot = async (data?: any) => {
    try {
      setIsLoading(true);
      const res = await botAuthRequest.create(data);
      toast.success(GenerateUtil.CreateSuccessMsg(t, 'temporary_bot'));
      setIsLoading(false);
      router.push(`/submit-bot/${res.id}?isPrevCreate=true`);
      dispatch(
        getBotTemporariesStart({
          page: 0,
          take: 10,
          orderBy: 'createdAt',
          sortBy: Sort.DESC,
          status: BotStatus.TEMPORARY,
        })
      );
    } catch (error: any) {
      toast.error(error?.data?.message);
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    const alphaIds = alphasChecked.map((i) => i.id);
    const dataPost = {
      alphaIds,
    };
    handleCreateBot(dataPost);
    return;
  };

  const onCheckSelect = (alpha: AlphaDto, isChecked) => {
    setAlphasChecked((prev) =>
      isChecked ? [...prev, alpha] : prev.filter((item) => item.id !== alpha.id)
    );
  };

  /**
   * Hàm chọn tất cả Alpha có trong kết quả tìm kiếm và danh sách hiện tại
   */
  const handleSelectAll = (isSelected) => {
    if (isSelected) {
      const combinedArray = [...alphaMarketplace.data, ...alphasChecked];
      // Loại bỏ các Alpha trùng lặp dựa trên ID
      const uniqueArray = combinedArray.filter(
        (obj, index, self) => index === self.findIndex((t) => t.id === obj.id)
      );
      setAlphasChecked(uniqueArray);
    } else {
      setAlphasChecked([]);
    }
  };

  return (
    <DefaultLayout>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isLoading}
      >
        <Stack justifyContent='center' alignItems='center' height='100vh'>
          <CircularProgress />
        </Stack>
      </Backdrop>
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
    </DefaultLayout>
  );
}
