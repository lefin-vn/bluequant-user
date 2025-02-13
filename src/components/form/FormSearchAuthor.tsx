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
  FormControlLabel,
  Checkbox,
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
              {t('user_creator_alpha_or_bot')}
            </TypeFilterLabel>

            <Stack flexDirection={{ xs: 'row', sm: 'column' }}>
              <Box mt={{ xs: 0, sm: 1 }} flex={1}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formik.values.isCreatorAlpha}
                      onChange={formik.handleChange}
                      name='isCreatorAlpha'
                      sx={{
                        paddingY: 0,
                      }}
                    />
                  }
                  label={
                    <Typography
                      variant={'body2Semi' as any}
                      color='textPrimary'
                    >
                      {t('val_creator', { val: 'Alpha' })}
                    </Typography>
                  }
                />
              </Box>
              <Box mt={{ xs: 0, sm: 1 }} flex={1}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formik.values.isCreatorBot}
                      onChange={formik.handleChange}
                      name='isCreatorBot'
                      sx={{
                        paddingY: 0,
                      }}
                    />
                  }
                  label={
                    <Typography
                      variant={'body2Semi' as any}
                      color='textPrimary'
                    >
                      {t('val_creator', { val: 'Bot' })}
                    </Typography>
                  }
                />
              </Box>
            </Stack>
          </Box>
          <DividerFilter />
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
              {t('returns')} (%)
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>
                {t('alpha_annualized_return')}
              </FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='alphaAnnualizedReturnFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='alphaAnnualizedReturnTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>

            <Box>
              <FilterLabel component='label'>
                {t('bot_annualized_return')}
              </FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='botAnnualizedReturnFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='botAnnualizedReturnTo'
                  placeholder={t('to')}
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
