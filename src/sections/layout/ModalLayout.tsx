/* eslint-disable react/no-unescaped-entities */
'use client';

import { ModalVerifyLogin } from '@/components/modal/ModalVerifyLogin';
import { useModalLayout } from '@/hooks/use-modal-layout';
import { ModalLayout } from '@/redux/slices/layout-slice';
import { CreateBotComponent } from './create-bot/CreateBotComponent';
import { UpdateBotComponent } from './update-bot/UpdateBotComponent';

export function ModalFullLayout() {
  const { visibleModalLayout, modalLayout, handleClose } = useModalLayout();

  if (!visibleModalLayout) {
    return <></>;
  }
  switch (modalLayout) {
    case ModalLayout.CREATE_BOT:
      return (
        <CreateBotComponent onClose={handleClose(ModalLayout.CREATE_BOT)} />
      );
    case ModalLayout.UPDATE_BOT:
      return (
        <UpdateBotComponent onClose={handleClose(ModalLayout.UPDATE_BOT)} />
      );
    case ModalLayout.SUGGEST_LOGIN:
      return (
        <ModalVerifyLogin onClose={handleClose(ModalLayout.SUGGEST_LOGIN)} />
      );

    default:
      return <></>;
  }
}
