'use client';

import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import {
  changeAlphasChecked,
  CreateBotState,
  getBotSlice,
} from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { UserFormCreateBot } from '@/sections/user/modal-create-alpha/UserFormCreateBot';
import { useEffect, useState } from 'react';
import { CreateBotSelectAlphas } from './CreateBotSelectAlphas';

export function CreateBotComponent({ onClose }: { onClose: any }) {
  const { handleChangePage, handleChangeSort, formik } = useFetchAlphaList({
    take: 9,
  });

  const [createBotState, setCreateBotState] = useState<CreateBotState>(
    CreateBotState.SELECT_ALPHAS
  );

  const { alphasChecked } = useAppSelector(getBotSlice);
  const dispatch = useAppDispatch();

  const handleCancel = (value: CreateBotState) => {
    if (createBotState === CreateBotState.SELECT_ALPHAS) {
      onClose();
    }
    setCreateBotState(value);
  };

  const handleNext = (value?: any) => {
    if (createBotState === CreateBotState.SELECT_ALPHAS) {
      setCreateBotState(CreateBotState.FORM_INPUT);
      return;
    }
    const dataPost = {
      ...value,
      alphas: alphasChecked,
    };
    console.log('value123123', dataPost);
  };

  useEffect(() => {
    return () => {
      dispatch(changeAlphasChecked([]));
    };
  }, []);

  const renderMainContent = () => {
    switch (createBotState) {
      case CreateBotState.SELECT_ALPHAS:
        return (
          <CreateBotSelectAlphas
            handleCancel={() => handleCancel(CreateBotState.SELECT_ALPHAS)}
            handleUpdateState={handleNext}
            alphasChecked={alphasChecked}
            handleChangePage={handleChangePage}
            handleChangeSort={handleChangeSort}
            formik={formik}
          />
        );
      case CreateBotState.FORM_INPUT:
        return (
          <UserFormCreateBot
            handleBack={() => handleCancel(CreateBotState.SELECT_ALPHAS)}
            handleSubmit={(value) => handleNext(value)}
          />
        );
      default:
        return <></>;
    }
  };

  return renderMainContent();
}
