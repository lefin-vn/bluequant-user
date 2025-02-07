import { CardWhiteShadow } from '@/components/card/Card';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/input/InputSearch';
import { FormikInputDate } from '@/components/formik/FormikInputDate';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { SearchSvg } from '@/components/svgs/Search';
import { useVisible } from '@/hooks/use-visible';
import { IThemeCustom } from '@/sections/theme/theme';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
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

export const ClearBtn = styled(Button)(({ theme }) => ({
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

const ScrollSearchAlpha = styled(AppScroll)(({ theme }) => ({
  maxHeight: 350,
  overflowY: 'hidden',
  scrollbarGutter: 'stable',
  [`${theme.breakpoints.down('sm')}`]: {
    overflowY: 'auto',
    maxHeight: 'calc(100vh - 250px)',
  },
}));

export const FormSearchAlphas = ({
  formik,
  toggleBtnFilter,
  isOnProfile,
}: {
  formik: FormikProps<any>;
  toggleBtnFilter?: any;
  isOnProfile?: boolean;
}) => {
  const t = useTranslations('index');

  const { open: returnAll, handleToggle: toggleBtnReturnMore } = useVisible();
  const { open: sharpeAll, handleToggle: toggleBtnSharpeMore } = useVisible();
  const { open: drawdown, handleToggle: toggleBtnDrawdownMore } = useVisible();
  const { open: turnoverAll, handleToggle: toggleBtnTurnoverMore } =
    useVisible();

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
            name='alphaName'
            placeholder={t('search_alpha_name')}
            formik={formik}
            inputField={InputIconSearch}
          />
        </InputSearch>
        {formik.touched.alphaName && formik.errors.alphaName && (
          <FormHelperText error id='helper-text-name'>
            {String(formik.errors.alphaName)}
          </FormHelperText>
        )}
        <DividerFilter />
        <ScrollSearchAlpha>
          <Stack alignItems='center'>
            <FormControl>
              <Checkbox
                checked={formik.values.isSelling}
                onChange={(e) =>
                  formik.setFieldValue('isSelling', e.target.checked)
                }
                aria-label='Is Selling'
              />
            </FormControl>
            <FilterLabel component='label' sx={{ margin: 0 }}>
              {t('is_for_sale')}
            </FilterLabel>
          </Stack>
          <Stack alignItems='center'>
            <FormControl>
              <Checkbox
                checked={formik.values.isMinted}
                onChange={(e) =>
                  formik.setFieldValue('isMinted', e.target.checked)
                }
                aria-label='Is Minted'
              />
            </FormControl>
            <FilterLabel component='label' sx={{ margin: 0 }}>
              {t('is_minted')}
            </FilterLabel>
          </Stack>
          {isOnProfile && (
            <Fragment>
              <Stack alignItems='center'>
                <FormControl>
                  <Checkbox
                    checked={formik.values.isMinted}
                    onChange={(e) =>
                      formik.setFieldValue('isMinted', e.target.checked)
                    }
                    aria-label='Is Minted'
                  />
                </FormControl>
                <FilterLabel component='label' sx={{ margin: 0 }}>
                  {t('alpha_is_minted')}
                </FilterLabel>
              </Stack>
            </Fragment>
          )}
          <DividerFilter />

          <Box>
            <TypeFilterLabel component='label'>
              {t('returns')} (%)
            </TypeFilterLabel>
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
            <Box>
              <FilterLabel component='label'>{t('one_week')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='rOneWeekFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='rOneWeekTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
            {returnAll && (
              <Fragment>
                <Box>
                  <FilterLabel component='label'>{t('one_month')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='rOneMonthFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='rOneMonthTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>
                    {t('three_months')}
                  </FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='rThreeMonthsFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='rThreeMonthsTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('one_year')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='rOneYearFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='rOneYearTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
              </Fragment>
            )}
            <Button
              onClick={toggleBtnReturnMore}
              sx={{ mt: 2 }}
              fullWidth
              className='custom'
              variant='outlined'
            >
              {returnAll ? `- ${t('hide')}` : `+ ${t('more')}`}
            </Button>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>
              {t('sharpe')} (%)
            </TypeFilterLabel>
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
            <Box>
              <FilterLabel component='label'>{t('one_week')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='sOneWeekFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='sOneWeekTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
            {sharpeAll && (
              <Fragment>
                <Box>
                  <FilterLabel component='label'>{t('one_month')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='sOneMonthFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='sOneMonthTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>
                    {t('three_months')}
                  </FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='sThreeMonthsFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='sThreeMonthsTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('one_year')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='sOneYearFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='sOneYearTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
              </Fragment>
            )}
            <Button
              onClick={toggleBtnSharpeMore}
              sx={{ mt: 2 }}
              fullWidth
              className='custom'
              variant='outlined'
            >
              {sharpeAll ? `- ${t('hide')}` : `+ ${t('more')}`}
            </Button>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>
              {t('turnover')} (%)
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>{t('since_dob')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='tSinceDOBFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='tSinceDOBTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
            <Box>
              <FilterLabel component='label'>{t('one_week')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='tOneWeekFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='tOneWeekTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
            {turnoverAll && (
              <Fragment>
                <Box>
                  <FilterLabel component='label'>{t('one_month')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='tOneMonthFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='tOneMonthTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>
                    {t('three_months')}
                  </FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='tThreeMonthsFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='tThreeMonthsTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('one_year')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='tOneYearFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='tOneYearTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
              </Fragment>
            )}
            <Button
              onClick={toggleBtnTurnoverMore}
              sx={{ mt: 2 }}
              fullWidth
              className='custom'
              variant='outlined'
            >
              {turnoverAll ? `- ${t('hide')}` : `+ ${t('more')}`}
            </Button>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>
              {t('drawdown')} (%)
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>{t('since_dob')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='ddSinceDOBFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='ddSinceDOBTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
            <Box>
              <FilterLabel component='label'>{t('one_week')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='ddOneWeekFrom'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='ddOneWeekTo'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
            {drawdown && (
              <Fragment>
                <Box>
                  <FilterLabel component='label'>{t('one_month')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='ddOneMonthFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='ddOneMonthTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>
                    {t('three_months')}
                  </FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='ddThreeMonthsFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='ddThreeMonthsTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('one_year')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='ddOneYearFrom'
                      placeholder={t('from')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                    <FormikInputField
                      name='ddOneYearTo'
                      placeholder={t('to')}
                      type='number'
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
              </Fragment>
            )}

            <Button
              onClick={toggleBtnDrawdownMore}
              sx={{ mt: 2 }}
              fullWidth
              className='custom'
              variant='outlined'
            >
              {drawdown ? `- ${t('hide')}` : `+ ${t('more')}`}
            </Button>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>
              {t('days_since_date_of_birth')}
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>{t('since_dob')}</FilterLabel>
              <Stack direction='column' spacing={1}>
                <FormikInputDate
                  name='sinceDOBFrom'
                  placeholder={t('from')}
                  formik={formik}
                />
                <FormikInputDate
                  name='sinceDOBTo'
                  placeholder={t('to')}
                  formik={formik}
                />
              </Stack>
            </Box>
          </Box>
          <DividerFilter />
          <Box>
            <TypeFilterLabel component='label'>
              {t('asset_under_management_usdt')}
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>{t('current_aum')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='fromAum'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='toAum'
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
              {t('price_usd')}
            </TypeFilterLabel>
            <Box>
              <FilterLabel component='label'>{t('current_price')}</FilterLabel>
              <Stack spacing={1}>
                <FormikInputField
                  name='fromPrice'
                  placeholder={t('from')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
                <FormikInputField
                  name='toPrice'
                  placeholder={t('to')}
                  type='number'
                  formik={formik}
                  inputField={InputBase}
                />
              </Stack>
            </Box>
          </Box>
        </ScrollSearchAlpha>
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
