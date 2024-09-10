import { AppModal } from '@/components/modal/AppModal';
import {
  Avatar,
  Backdrop,
  CircularProgress,
  Stack,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

import { BalanceLabelValue } from '@/common/info/BalanceLabelValue';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { LivePnlChart } from '../chart/LivePnlChart';

const BoxBotName = styled(Stack)(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  border: '1px solid #F4F4F4',
  background: '#F4F4F4',
  marginTop: 24,
  padding: '12px 16px',
}));
const LabelBotName = styled('div')(({ theme }) => ({
  fontSize: 20,
  alignSelf: 'center',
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
  totalInvest = 0,
}: {
  open: boolean;
  handleClose: () => void;
  bot: BotDto;
  isOnDetail?: boolean;
  totalInvest?: number;
}) {
  const t = useTranslations('index');
  const [isLoading, setIsLoading] = useState(false);
  const { usdtBalance } = useAppSelector(getWalletSlice);
  const { paramsGetBotTransaction } = useAppSelector(getBotSlice);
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
        dispatch(getBotTransactionStart(paramsGetBotTransaction));
      }
      setIsLoading(false);
      handleClose();
    } catch (e: any) {
      setIsLoading(false);
      await toast.error(e.data.message);
    }
  };

  return (
    <AppModal open={open} onClose={handleClose} width={'900px'}>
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
      <Stack
        flexDirection={'column'}
        gap={2}
        overflow={'auto'}
        maxHeight={'80vh'}
      >
        <BoxBotName spacing={2}>
          <Avatar
            src={GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage}
            sx={{
              width: 38,
              height: 38,
            }}
            alt='robot avatar'
          />
          <LabelBotName>
            <b>{bot?.name}</b>
          </LabelBotName>
        </BoxBotName>
        <BalanceLabelValue
          balance={totalInvest}
          label={t('total_investment')}
          fontSizeLabel={18}
          fontSize={22}
        />
        <BalanceLabelValue
          balance={totalInvest}
          fontSizeLabel={18}
          fontSize={22}
        />
        <LivePnlChart id={bot?.id as number} />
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
