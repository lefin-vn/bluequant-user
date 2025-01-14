import { AppModal } from '@/components/modal/AppModal';
import { ServerSideContext } from '@/context/ServerSideContext';
import { useFetchAlgorithm } from '@/hooks/fetch/use-fetch-algorithm';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { GenerateUtil } from '@/utils/generate';
import {
  Box,
  Button,
  FormControl,
  MenuItem,
  Select,
  Stack,
  styled,
} from '@mui/material';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { AppBackdrop } from '../AppBackdrop';
const LabelAlgorithm = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 30,
}));
const ButtonCancel = styled(Button)(({ theme }) => ({
  width: 100,
}));

const ButtonSave = styled(Button)(({ theme }) => ({
  width: 121,
}));
export function ModalBackTest({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: any;
}) {
  useFetchAlgorithm();
  const { bot, setBot } = useContext(ServerSideContext);
  const { algorithms } = useAppSelector(getBotSlice);
  const [algorithm, setAlgorithm] = useState<any>(bot?.algorithmId || 1);
  const t = useTranslations('index');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      const response = await botAuthRequest.update(bot?.id, {
        algorithmId: algorithm,
      });
      setBot && setBot({ ...bot, ...response });
      toast.success(GenerateUtil.CreateSuccessMsg(t, 'run_backtest'));
      onClose();
    } catch (e: any) {
      toast.error(e?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppModal open={open} onClose={onClose}>
      <AppBackdrop isLoading={isLoading} />
      <Typography
        id='title'
        variant='h5'
        component='h1'
        style={{ textAlign: 'center', fontSize: 40 }}
      >
        <b> {t('backtest')}</b>
      </Typography>
      <Box className='main-modal-content'>
        <LabelAlgorithm>
          <b>{t('algorithm')}</b>
        </LabelAlgorithm>
        <FormControl fullWidth>
          <Select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as number)}
            MenuProps={{
              className: 'over-header app-select',
            }}
            sx={{
              '& .MuiSelect-select': { backgroundColor: '#fff' },
              mt: 1.5,
            }}
          >
            {React.Children.toArray(
              algorithms.map((item) => (
                <MenuItem value={item.id}>{item.name}</MenuItem>
              ))
            )}
          </Select>
        </FormControl>
      </Box>
      <Stack
        justifyContent='center'
        alignItems='center'
        spacing={2}
        style={{ marginTop: 24, padding: '9px 16px ' }}
      >
        <ButtonCancel variant='outlined' onClick={onClose}>
          {t('cancel')}
        </ButtonCancel>
        <ButtonSave
          className='custom'
          variant='contained'
          style={{ padding: 0 }}
          onClick={handleSubmit}
        >
          {t('run_backtest')}
        </ButtonSave>
      </Stack>
    </AppModal>
  );
}
