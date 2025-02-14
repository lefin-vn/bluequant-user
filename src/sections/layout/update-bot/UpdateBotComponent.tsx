'use client';

import NotFoundPage from '@/app/[locale]/[...notFound]/page';
import { AppBackdrop } from '@/components/AppBackdrop';
import { ServerSideContext } from '@/context/ServerSideContext';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { useFetchAlgorithm } from '@/hooks/fetch/use-fetch-algorithm';
import { useIntlRouter } from '@/navigation';
import {
  UpdateBotState,
  changeUpdateBotState,
  getBotSlice,
  getBotTemporariesStart,
} from '@/redux/slices/bot-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botCompositionRequest } from '@/request/bot-composition.request';
import { botAuthRequest } from '@/request/bot.request';
import { useSearchParams } from 'next/navigation';
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { DefaultLayout } from '../DefaultLayout';
import { UpdateBotEditAlphasComponent } from './UpdateBotEditAlphas';
import { UpdateBotSetComposition } from './UpdateBotSetComposition';

export function UpdateBotComponent() {
  const { updateBotState } = useAppSelector(getBotSlice);
  const { myProfile } = useAppSelector(getUserSlice);

  const { bot, setBot } = useContext(ServerSideContext);
  const [alphasChecked, setAlphasChecked] = useState<AlphaDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useIntlRouter();
  const search = useSearchParams();
  const isPrevCreate = search?.get('isPrevCreate');

  useFetchAlgorithm();

  useEffect(() => {
    if (isPrevCreate) {
      dispatch(changeUpdateBotState(UpdateBotState.SET_COMPOSITION));
    }
  }, [isPrevCreate]);

  useEffect(() => {
    if (bot?.compositions) {
      setAlphasChecked(bot.compositions.map((i) => i.alpha) as AlphaDto[]);
    } else {
      fetchBotCompositions();
    }
  }, [bot]);

  const dispatch = useAppDispatch();

  const handleUpdateState = (state: UpdateBotState) => {
    if (state === UpdateBotState.SET_COMPOSITION) {
      handleSaveAlphaIds();
    }
    dispatch(changeUpdateBotState(state));
  };

  const handleCancel = () => {
    updateBotState === UpdateBotState.UPDATE_LIST_ALPHAS
      ? router.back()
      : dispatch(changeUpdateBotState(UpdateBotState.UPDATE_LIST_ALPHAS));
  };

  const fetchBotCompositions = async () => {
    try {
      setIsLoading(true);
      const compositions = await botCompositionRequest.getBotComposition(
        bot?.id || 0
      );
      setBot((prev) => ({ ...prev, compositions }));
    } catch (error: any) {
      toast.error(error?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveAlphaIds = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.updateBotTemporary(bot?.id, {
        alphaIds: alphasChecked.map((i) => i.id),
      });
      dispatch(getBotTemporariesStart());
      // toast.success(t('update_successfully_common', { field: 'alphaIds' }));
    } catch (error: any) {
      toast.error(error?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };
  const renderMainContent = () => {
    switch (updateBotState) {
      case UpdateBotState.UPDATE_LIST_ALPHAS:
        return (
          <UpdateBotEditAlphasComponent
            handleCancel={handleCancel}
            handleUpdateState={handleUpdateState}
            alphasChecked={alphasChecked}
            setAlphasChecked={setAlphasChecked}
            bot={bot}
            setBot={setBot}
          />
        );
      case UpdateBotState.SET_COMPOSITION:
        return (
          <UpdateBotSetComposition
            handleCancel={handleCancel}
            handleUpdateState={handleUpdateState}
            alphasChecked={alphasChecked}
            bot={bot}
            setBot={setBot}
            setIsLoading={setIsLoading}
          />
        );
      default:
        return <></>;
    }
  };

  if (!myProfile || myProfile.id !== bot?.creator?.id) return <NotFoundPage />;

  return (
    <DefaultLayout>
      <AppBackdrop isLoading={isLoading} />
      {renderMainContent()}
    </DefaultLayout>
  );
}
