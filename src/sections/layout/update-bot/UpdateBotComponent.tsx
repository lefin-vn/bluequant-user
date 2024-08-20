'use client';

import { ServerSideContext } from '@/context/ServerSideContext';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import {
  UpdateBotState,
  changeUpdateBotState,
  getBotSlice,
} from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useContext, useEffect, useState } from 'react';
import { UpdateBotAddMoreAlphaComponent } from './UpdateBotAddAlphas';
import { UpdateBotEditAlphasComponent } from './UpdateBotEditAlphas';
import { useFetchAlgorithm } from '@/hooks/fetch/use-fetch-algorithm';

export function UpdateBotComponent({ onClose }: { onClose: any }) {
  const { updateBotState } = useAppSelector(getBotSlice);
  const { bot, setBot } = useContext(ServerSideContext);
  useFetchAlgorithm();
  const [alphasChecked, setAlphasChecked] = useState<AlphaDto[]>([]);

  useEffect(() => {
    if (bot) {
      const alphas = (bot?.botCompositions?.map((i) => i?.alpha) ||
        []) as AlphaDto[];
      setAlphasChecked(alphas);
    }
  }, [bot]);

  const dispatch = useAppDispatch();

  const handleUpdateState = (state: UpdateBotState) => {
    dispatch(changeUpdateBotState(state));
    updateBotState === UpdateBotState.ADD_MORE_ALPHA && handleSubmit();
  };

  const handleCancel = () => {
    updateBotState === UpdateBotState.UPDATE_LIST_ALPHAS
      ? onClose()
      : dispatch(changeUpdateBotState(UpdateBotState.UPDATE_LIST_ALPHAS));
  };

  const handleSubmit = () => {
    // todo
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
      case UpdateBotState.ADD_MORE_ALPHA:
        return (
          <UpdateBotAddMoreAlphaComponent
            handleCancel={handleCancel}
            handleUpdateState={handleUpdateState}
            alphasChecked={alphasChecked}
            setAlphasChecked={setAlphasChecked}
          />
        );
      default:
        return <></>;
    }
  };

  return renderMainContent();
}
