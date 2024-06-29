'use client';

import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import {
  CreateBotState,
  getBotSlice,
  updateCreateBotState,
} from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { CreateBotSelectAlphas } from './CreateBotSelectAlphas';

export function CreateBotComponent({ onClose }: { onClose: any }) {
  useFetchAlphaList({ take: 9 });

  const { createBotState } = useAppSelector(getBotSlice);

  const dispatch = useAppDispatch();

  const handleUpdateState = (state: CreateBotState) => {
    dispatch(updateCreateBotState(state));
  };

  const handleCancel = () => {
    handleUpdateState(CreateBotState.SELECT_ALPHAS);
    onClose();
  };

  const renderMainContent = () => {
    switch (createBotState) {
      case CreateBotState.SELECT_ALPHAS:
        return (
          <CreateBotSelectAlphas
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
