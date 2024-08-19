import { AppModal } from '@/components/modal/AppModal';
import {
  Backdrop,
  CircularProgress,
  InputBase,
  Stack,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { getBotPStatsStart, getBotSlice } from '@/redux/slices/bot-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { FormatUtil } from '@/utils/format';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useContext } from 'react';
import { ServerSideContext } from '@/context/ServerSideContext';

const LabelAmount = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));
const LabelBalance = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));

const ButtonBack = styled(Button)(({ theme }) => ({
  width: 150,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
const ButtonConfirm = styled(Button)(({ theme }) => ({
  width: 150,
  color: '#FFFFFF',
}));

export function ModalStopBot({
  open,
  handleClose,
  bot,
  isOnDetail = false,
}: {
  open: boolean;
  handleClose: () => void;
  bot: BotDto;
  isOnDetail?: boolean;
}) {
  const t = useTranslations('index');
  const [isLoading, setIsLoading] = useState(false);
  const { usdtBalance } = useAppSelector(getWalletSlice);
  const { paramsGetBotPStatsList } = useAppSelector(getBotSlice);
  const { myProfile } = useAppSelector(getUserSlice);
  const { setBot } = useContext(ServerSideContext);
  const dispatch = useAppDispatch();
  const handleStop = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.updateBotTransaction(bot?.id, {
        status: BotTransactionStatus.STOPPED,
      });
      toast.success(t('successfully_val', { value: 'stop' }));

      if (isOnDetail) {
        const res = await botRequest.getDetail(bot?.id as number);
        setBot && setBot(res);
      } else {
        dispatch(getBotPStatsStart(paramsGetBotPStatsList));
      }
      setIsLoading(false);
      handleClose();
    } catch (e: any) {
      setIsLoading(false);
      await toast.error(e.data.message);
    }
  };

  const myBotTransaction = bot?.botUserStatistic?.find(
    (item) => item.userId === myProfile?.id
  );
  return (
    <AppModal open={open} onClose={handleClose}>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isLoading}
      >
        <Stack justifyContent='center' alignItems='center' height='100vh'>
          <CircularProgress />
        </Stack>
      </Backdrop>
      <Typography
        id='title'
        variant='h5'
        component='h1'
        style={{ textAlign: 'center' }}
      >
        <b>{t('stop_val', { value: 'bot' })}</b>
      </Typography>
      <Stack justifyContent='space-between'>
        <LabelAmount>
          <span>{`${t('bot_name')}: `}</span>
          <b>{bot?.name}</b>
        </LabelAmount>
        <LabelBalance>
          {t('balance_val', {
            value: FormatUtil.formatCurrency(myBotTransaction?.totalDeposit),
          })}
        </LabelBalance>
      </Stack>

      <Stack
        justifyContent='center'
        alignItems='center'
        spacing={2}
        style={{ marginTop: 24 }}
      >
        <ButtonBack onClick={handleClose}>{t('back')}</ButtonBack>
        <ButtonConfirm
          className='custom'
          variant='contained'
          onClick={handleStop}
        >
          {t('confirm')}
        </ButtonConfirm>
      </Stack>
    </AppModal>
  );
}
