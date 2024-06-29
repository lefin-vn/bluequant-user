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

export function UpdateBotComponent({ onClose }: { onClose: any }) {
  useFetchAlphaList({ take: 9 });

  const { updateBotState } = useAppSelector(getBotSlice);

  const dispatch = useAppDispatch();

  const handleUpdateState = (state: UpdateBotState) => {
    dispatch(changeUpdateBotState(state));
  };

  const handleCancel = () => {
    handleUpdateState(UpdateBotState.UPDATE_LIST_ALPHAS);
    onClose();
  };

  const renderMainContent = () => {
    switch (updateBotState) {
      case UpdateBotState.UPDATE_LIST_ALPHAS:
        return (
          <UpdateBotEditAlphasComponent
            handleCancel={handleCancel}
            handleUpdateState={handleUpdateState}
          />
        );
      case UpdateBotState.ADD_MORE_ALPHA:
        return (
          <UpdateBotAddMoreAlphaComponent
            handleCancel={handleCancel}
            handleUpdateState={handleUpdateState}
          />
        );
      default:
        return <></>;
    }
  };

  return renderMainContent();
}
