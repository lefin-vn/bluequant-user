import { PayloadName } from '@/dto/common.dto';
import { ModalLayout, SnackBarMessage } from '../slices/layout-slice';
import { BotDto } from '@/dto/bot-dto/bot-dto';

export type OpenModalFullLayout = Record<
  PayloadName,
  {
    modalLayout: ModalLayout;
    visible: boolean;
    isHideMainContent?: boolean;
    botUpdate?: BotDto;
  }
>;

export type OpenSnackBarMessage = Record<
  PayloadName,
  {
    snackbarMessage: SnackBarMessage;
    visible: boolean;
  }
>;
