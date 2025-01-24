import { AppModal } from '@/components/modal/AppModal';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { useFetchAlgorithm } from '@/hooks/fetch/use-fetch-algorithm';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { GenerateUtil } from '@/utils/generate';
import {
  Box,
  Button,
  FormControl,
  InputBase,
  MenuItem,
  Select,
  Stack,
  styled,
} from '@mui/material';
import Typography from '@mui/material/Typography';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { AppBackdrop } from '../AppBackdrop';
import { FormikInputField } from '../formik/FormikInputField';
const LabelBotName = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 30,
}));

const InputBox = styled(Box)(({ theme }) => ({
  width: '100%',
  marginTop: 6,
  '& input': { height: 38 },
}));
const LabelAlgorithm = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 12,
}));
const LabelDescrible = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 12,
}));
const ButtonCancel = styled(Button)(({ theme }) => ({
  border: '1px solid rgba(127, 133, 150, 0.3)',
  width: 100,
  color: 'black',
}));
const ButtonSave = styled(Button)(({ theme }) => ({
  width: 121,
}));

export function ModalSubmitBot({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: any;
}) {
  useFetchAlgorithm();
  const { bot, setBot } = useContext(ServerSideContext);
  const [isLoading, setIsLoading] = useState(false);
  const { algorithms } = useAppSelector(getBotSlice);
  const t = useTranslations('index');

  const formik = useFormik<BotDto>({
    initialValues: {
      name: bot?.name,
      description: bot?.description,
      price: bot?.price || 0,
      algorithmId: bot?.algorithmId,
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required(GenerateUtil.requireMsg(t, 'bot_name'))
        .max(50),
      price: Yup.string().required(GenerateUtil.requireMsg(t, 'price')).min(1),
      description: Yup.string().max(200),
    }),
    onSubmit: (values) => handleSubmit(values),
    validateOnBlur: false,
  });

  const handleSubmit = async (value) => {
    try {
      setIsLoading(true);
      const data = {
        ...value,
        status: BotStatus.REGULAR,
      };
      const response = await botAuthRequest.update(bot?.id, data);
      setBot && setBot({ ...bot, ...response });
      toast.success(t('submit_success_val', { value: 'bot' }));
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
        <b> {t('submit_bot')}</b>
      </Typography>
      <Box className='main-modal-content'>
        <LabelBotName>
          <b>{t('bot_name')}</b>
        </LabelBotName>
        <InputBox>
          <FormikInputField
            name='name'
            type='text'
            formik={formik}
            inputField={InputBase}
            placeholder={t('placeholder_common', { field: t('bot_name') })}
          />
        </InputBox>
        {/* <Typography marginTop={1.5} variant='body2'>
        <b>{t('price')}</b>
      </Typography>
      <InputBox>
        <FormikInputField
          name='price'
          type='number'
          formik={formik}
          inputField={InputBase}
          placeholder={t('placeholder_common', { field: t('price') })}
        />
      </InputBox> */}
        <LabelAlgorithm>
          <b>{t('algorithm')}</b>
        </LabelAlgorithm>
        <InputBox>
          <FormControl fullWidth>
            <Select
              value={formik.values.algorithmId}
              onChange={formik.handleChange}
              name='algorithmId'
              MenuProps={{
                className: 'over-header app-select',
              }}
              sx={{
                '& .MuiSelect-select': { backgroundColor: '#fff' },
                borderRadius: 1.5,
              }}
            >
              {React.Children.toArray(
                algorithms.map((item) => (
                  <MenuItem value={item.id}>{item.name}</MenuItem>
                ))
              )}
            </Select>
          </FormControl>
        </InputBox>
        <LabelDescrible>
          <b>{t('describe')}</b>
        </LabelDescrible>
        <InputBox>
          <FormikInputField
            name='description'
            type='text'
            multiline
            rows={4}
            formik={formik}
            inputField={InputBase}
            placeholder={t('write_something') + '...'}
          />
        </InputBox>
      </Box>
      <Stack
        justifyContent='center'
        alignItems='center'
        spacing={2}
        style={{ marginTop: 24, padding: '9px 16px ' }}
      >
        <ButtonCancel className='outlined' onClick={onClose}>
          {t('cancel')}
        </ButtonCancel>
        <ButtonSave
          className='custom'
          variant='contained'
          style={{ padding: 0 }}
          onClick={() => formik.handleSubmit()}
        >
          {t('submit_bot')}
        </ButtonSave>
      </Stack>
    </AppModal>
  );
}
