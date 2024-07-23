'use client';

import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import {
  UpdateBotState,
  changeUpdateBotState,
  getBotSlice,
} from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { UpdateBotEditAlphasComponent } from './UpdateBotEditAlphas';
import { UpdateBotAddMoreAlphaComponent } from './UpdateBotAddAlphas';
import { useState } from 'react';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';

export function UpdateBotComponent({ onClose }: { onClose: any }) {
  useFetchAlphaList({ take: 9 });

  const { updateBotState } = useAppSelector(getBotSlice);
  const [alphasChecked, setAlphasChecked] = useState<AlphaPerformanceDto[]>([]);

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
