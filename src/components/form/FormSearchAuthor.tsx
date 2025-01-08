import { CardWhiteShadow } from '@/components/card/Card';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/input/InputSearch';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { SearchSvg } from '@/components/svgs/Search';
import { IThemeCustom } from '@/sections/theme/theme';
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
  FormHelperText,
} from '@mui/material';
import { FormikProps } from 'formik';
import { useTranslations } from 'next-intl';
import { AppScroll } from '../Scroll';
import { CloseSquareSvg } from '../svgs/CloseFilter';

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
              {t('filter')}
            </Typography>
          </Stack>
          <Hidden smUp>
            <CloseBtn onClick={toggleBtnFilter}>
              <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
              {t('close')}
            </CloseBtn>
          </Hidden>
        </Stack>
        <DividerFilter />
        <InputSearch>
          <SearchIconWrapper>
            <AppSvgIcon height={24} width={24} icon={<SearchSvg />} />
          </SearchIconWrapper>
          <FormikInputField
            name='name'
            placeholder={'Search by author name'}
            formik={formik}
            inputField={InputIconSearch}
          />
        </InputSearch>
        {formik.touched.name && formik.errors.name && (
          <FormHelperText error id='helper-text-name'>
            {String(formik.errors.name)}
          </FormHelperText>
        )}
        <DividerFilter />
        <ScrollSearchAuthor>
          <Box>
            <TypeFilterLabel component='label'>
              {t('asset_under_management_usdt')}
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>Bot AUM</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='fromBotAum'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='toBotAum'
                  placeholder={t('to')}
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
                  name='fromAlphaAum'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='toAlphaAum'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>
              {`${t('withdraw')} (USDT)`}{' '}
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>Total user withdrawal</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='withdrawFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='withdrawTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>
              {`${t('deposit_val', { value: '' })} (USDT)`}
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>Total user deposit</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='depositFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='depositTo'
                  placeholder={t('to')}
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
                  name='fromFee'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='toFee'
                  placeholder={t('to')}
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
              <FilterLabel component='label'>{t('since_dob')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='rSinceDOBFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='rSinceDOBTo'
                  placeholder={t('to')}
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
              <FilterLabel component='label'>{t('since_dob')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='sSinceDOBFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='sSinceDOBTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
        </ScrollSearchAuthor>
        <DividerFilter />
        <Stack spacing={2}>
          <ClearBtn
            onClick={() => {
              formik.resetForm();
              toggleBtnFilter && toggleBtnFilter();
            }}
            className={
              !(formik.isValid && formik.dirty) ? 'disabled-pointer ' : ''
            }
            fullWidth
            variant='outlined'
          >
            <AppSvgIcon width={22} height={16} icon={<FilterSvg />} />
            {t('clear')}
          </ClearBtn>
          <Button
            fullWidth
            className='custom'
            variant='contained'
            onClick={debounce(() => {
              formik.handleSubmit();
              toggleBtnFilter && toggleBtnFilter();
            }, 300)}
          >
            {t('apply')}
          </Button>
        </Stack>
      </form>
    </CardWhiteShadow>
  );
};
