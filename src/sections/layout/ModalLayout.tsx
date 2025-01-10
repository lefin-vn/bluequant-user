/* eslint-disable react/no-unescaped-entities */
'use client';

import { ModalVerifyLogin } from '@/components/modal/ModalVerifyLogin';
import { useModalLayout } from '@/hooks/use-modal-layout';
import { ModalLayout } from '@/redux/slices/layout-slice';
import { CreateBotComponent } from './create-bot/CreateBotComponent';
import { UpdateBotComponent } from './update-bot/UpdateBotComponent';
import { ModalNotificationEmail } from '@/components/modal/ModalNotificationEmail';

export function ModalFullLayout() {
  const { visibleModalLayout, modalLayout, handleClose } = useModalLayout();

  if (!visibleModalLayout) {
    return <></>;
  }
  switch (modalLayout) {
    case ModalLayout.CREATE_BOT:
      return <CreateBotComponent />;
    case ModalLayout.UPDATE_BOT:
      return <UpdateBotComponent />;
    case ModalLayout.SUGGEST_LOGIN:
      return (
        <ModalVerifyLogin onClose={handleClose(ModalLayout.SUGGEST_LOGIN)} />
      );
    case ModalLayout.NOTIFICATION_EMAIL:
      return (
        <ModalNotificationEmail
          onClose={handleClose(ModalLayout.NOTIFICATION_EMAIL)}
        />
      );

    default:
      return <></>;
  }
}
