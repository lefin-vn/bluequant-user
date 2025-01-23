'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormikInputField } from '@/components/formik/FormikInputField';
import {
  Box,
  FormHelperText,
  InputBase,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import * as Yup from 'yup';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';
import { BlogEditor } from './BlogEditor';
const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;

export const BlogEditorComponent = () => {
  const t = useTranslations('index');

  const formik = useFormik<any>({
    initialValues: {
      title: '',
    },
    validationSchema: Yup.object({
      // title: Yup.string().required(GenerateUtil.requireMsg(t, 'title')),
    }),
    onSubmit: () => {},
    validateOnBlur: false,
  });

  return (
    <DefaultLayout background='#FFFFFF'>
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <Typography variant='h2'>Blog Editor</Typography>
          <Box marginY={3}>
            <FilterLabel component='label'>Title</FilterLabel>
            <Stack spacing={1}>
              <FormikInputField
                name='title'
                type='text'
                placeholder='Enter title...'
                formik={formik}
                inputField={InputBase}
              />
            </Stack>
            {formik.touched.name && formik.errors.name && (
              <FormHelperText error id='helper-text-name'>
                {String(formik.errors.title)}
              </FormHelperText>
            )}
          </Box>
          <Box>
            <FilterLabel component='label'>{t('content')}</FilterLabel>
            <BlogEditor />
          </Box>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
