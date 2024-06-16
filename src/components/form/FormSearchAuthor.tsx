import { CardWhiteShadow } from '@/components/Card';
import { FormikInputDate } from '@/components/formik/FormikInputDate';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/InputSearch';
import { CloseSquareSvg } from '../svgs/CloseFilter';
import { FilterSvg } from '@/components/svgs/Filter';
import { SearchSvg } from '@/components/svgs/Search';
import { IThemeCustom } from '@/sections/theme/theme';
import { useVisible } from '@/hooks/UseVisible';
import {
  Box,
  Button,
  Divider,
  Hidden,
  InputBase,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { FormikProps } from 'formik';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { AppScroll } from '../Scroll';

const debounce = require('lodash.debounce');

const DividerFilter = styled(Divider)(({ theme }) => ({
  marginTop: 16,
  marginBottom: 16,
}));

const TypeFilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
  marginBottom: '4px',
  display: 'block',
})) as typeof Typography;

const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;

const ClearBtn = styled(Button)(({ theme }) => ({
  '& svg': {
    marginRight: 6,
    marginTop: 5,
  } as SxProps,
}));

const CloseBtn = styled(Button)(({ theme }) => ({
  '& svg': {
    border: '1px solid #7F85964D',
    borderRadius: 8,
    marginRight: 8,
  } as SxProps,
}));

const ScrollSearchAuthor = styled(AppScroll)(({ theme }) => ({
  maxHeight: 350,
  overflowY: 'hidden',
  scrollbarGutter: 'stable',
  [`${theme.breakpoints.down('sm')}`]: {
    overflowY: 'auto',
    maxHeight: 'calc(100vh - 250px)',
  },
}));

export const FormSearchAuthor = ({
  formik,
  toggleBtnFilter,
}: {
  formik: FormikProps<any>;
  toggleBtnFilter?: any;
}) => {
  const t = useTranslations('index');

  return (
    <CardWhiteShadow>
      <form noValidate onSubmit={formik.handleSubmit}>
        <Stack justifyContent='space-between' alignItems='center'>
          <Stack spacing={1} alignItems='center'>
            <AppSvgIcon height={16} width={22} icon={<FilterSvg />} />
            <Typography variant={'body' as any} component='span'>
              {t('label_filter')}
            </Typography>
          </Stack>
          <Hidden smUp>
            <CloseBtn onClick={toggleBtnFilter}>
              <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
              {t('button_close')}
            </CloseBtn>
          </Hidden>
        </Stack>
        <DividerFilter />
        <InputSearch>
          <SearchIconWrapper>
            <AppSvgIcon height={24} width={24} icon={<SearchSvg />} />
          </SearchIconWrapper>
          <FormikInputField
            name='alphaName'
            placeholder={'Search by author name'}
            formik={formik}
            inputField={InputIconSearch}
          />
        </InputSearch>
        <DividerFilter />
        <ScrollSearchAuthor>
          <Box>
            <TypeFilterLabel component='label'>
              Asset under Managment (USDT)
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>Bot AUM</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='rSinceDOBFrom'
                  placeholder={t('label_from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='rSinceDOBTo'
                  placeholder={t('label_to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
            <Box>
              <FilterLabel component='label'>Alpha AUM</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='rOneWeekFrom'
                  placeholder={t('label_from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='rOneWeekTo'
                  placeholder={t('label_to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>Earnings (USDT)</TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>Current Earnings</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='sSinceDOBFrom'
                  placeholder={t('label_from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='sSinceDOBTo'
                  placeholder={t('label_to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>Returns (%)</TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>
                {t('label_since_dob')}
              </FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='tSinceDOBFrom'
                  placeholder={t('label_from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='tSinceDOBTo'
                  placeholder={t('label_to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>Sharpe (%)</TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>
                {t('label_since_dob')}
              </FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='ddSinceDOBFrom'
                  placeholder={t('label_from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='ddSinceDOBTo'
                  placeholder={t('label_to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
          <DividerFilter />
        </ScrollSearchAuthor>
        <DividerFilter />
        <Stack spacing={2}>
          <ClearBtn
            onClick={() => formik.resetForm()}
            className={
              !(formik.isValid && formik.dirty) ? 'disabled-pointer ' : ''
            }
            fullWidth
            variant='outlined'
          >
            <AppSvgIcon width={22} height={16} icon={<FilterSvg />} />
            {t('button_clear')}
          </ClearBtn>
          <Button
            fullWidth
            className='custom'
            variant='contained'
            onClick={debounce(() => formik.handleSubmit(), 300)}
          >
            {t('button_apply')}
          </Button>
        </Stack>
      </form>
    </CardWhiteShadow>
  );
};
