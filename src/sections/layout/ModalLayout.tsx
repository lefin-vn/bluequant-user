/* eslint-disable react/no-unescaped-entities */
'use client';

import { useModalLayout } from '@/hooks/use-modal-layout';
import { ModalLayout } from '@/redux/slices/layout-slice';
import { CreateBotComponent } from './create-bot/CreateBotComponent';
import { UpdateBotComponent } from './update-bot/UpdateBotComponent';

export function ModalFullLayout() {
  const { modalLayout, handleClose } = useModalLayout();

  switch (modalLayout) {
    case ModalLayout.CREATE_BOT:
      return (
        <CreateBotComponent onClose={handleClose(ModalLayout.CREATE_BOT)} />
      );
    case ModalLayout.UPDATE_BOT:
      return (
        <UpdateBotComponent onClose={handleClose(ModalLayout.UPDATE_BOT)} />
      );

    default:
      return <></>;
  }
}
