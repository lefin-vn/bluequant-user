import { AppModal } from '@/components/modal/AppModal';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { botAuthRequest } from '@/request/bot.request';
import { IThemeCustom } from '@/sections/theme/theme';
import { GenerateUtil } from '@/utils/generate';
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { Formik } from 'formik';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { FormGroup } from '../form/FormGroup';
const CloseBtn = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  '& svg': {
    border: '1px solid #7F85964D',
    borderRadius: 8,
  } as SxProps,
}));

export function ModalUpdateInformationAlpha({
  open,
  onClose,
  bot,
  setBot,
}: {
  open: boolean;
  onClose?: any;
  bot?: BotDto;
  setBot?: any;
}) {
  const t = useTranslations('index');
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')),
    price: Yup.string().required(GenerateUtil.requireMsg(t, 'price')),
  });
  if (!open) {
    return <></>;
  }
  const handleSubmit = async (value) => {
    try {
      setIsLoading(true);
      const postData = { ...bot, ...value };
      const response = await botAuthRequest.update(bot?.id, postData);
      setBot && setBot(response);
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'temporary_bot'));
      setIsLoading(false);
      onClose();
    } catch (error: any) {
      setIsLoading(false);
      toast.error(error.data.message);
    }
  };
  return (
    <AppModal width={500} open={open} onClose={onClose}>
      {isLoading ? (
        <Stack
          justifyContent='center'
          alignItems='center'
          height='100%'
          minHeight={220}
        >
          <CircularProgress />
        </Stack>
      ) : (
        <>
          <Stack justifyContent='space-between' alignItems='center'>
            <Typography variant={'h6' as any}>{t('edit_alpha')}</Typography>
            {/* <CloseBtn onClick={onClose}>
          <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
        </CloseBtn> */}
          </Stack>
          <Box mt={3}>
            <Formik
              initialValues={{
                name: bot?.name,
                description: bot?.description,
                price: bot?.price,
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {(formik) => (
                <Box
                  sx={{
                    width: '100%',
                  }}
                >
                  <Grid container spacing={2}>
                    <FormGroup
                      formik={formik}
                      formFields={[
                        {
                          name: 'name',
                          label: t('name'),
                          gridItemProps: { xs: 12 },
                        },
                        {
                          name: 'description',
                          label: t('description'),
                          gridItemProps: { xs: 12 },
                        },
                        {
                          name: 'price',
                          label: t('price'),
                          type: 'number',
                          gridItemProps: { xs: 12 },
                        },
                      ]}
                    />
                  </Grid>
                  <Stack
                    justifyContent='center'
                    alignItems='center'
                    spacing={2}
                    sx={{
                      marginTop: 3,
                      width: '100%',
                    }}
                  >
                    <Button onClick={onClose} variant='outlined' size='small'>
                      {t('cancel')}
                    </Button>
                    <Button
                      onClick={() => formik.handleSubmit()}
                      variant='outlined'
                      size='small'
                      className='custom'
                    >
                      {t('confirm')}
                    </Button>
                  </Stack>
                </Box>
              )}
            </Formik>
          </Box>
        </>
      )}
    </AppModal>
  );
}
