'use client';

import { CardWhiteShadow } from '@/components/Card';
import { NavigationLink } from '@/components/NavigationLink';
import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { IThemeCustom } from '@/sections/theme/theme';
import { FormatUtil } from '@/utils/format';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Avatar,
  Box,
  Button,
  Chip,
  Stack,
  SxProps,
  Typography,
  styled,
  svgIconClasses,
  typographyClasses,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AppCheckbox } from '../Checkbox';
import { AppGrid } from '../Grid';
import { AlphaPnlChart } from '../chart/AlphaPnlChart';
import { AppSvgIcon } from '../icon/SvgIcon';
import { HeartBorderSvg } from '../svgs/HeartBorder';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { AlphaStatus } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useParams, useSearchParams } from 'next/navigation';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';

const StyleAlphaCard = styled(CardWhiteShadow)(({ theme }) => ({
  background: '#ffffff',
  borderRadius: 12,
  boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
  height: '100%',
})) as typeof Box;

const AlphaNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  maxWidth: 150,
})) as typeof Typography;

const CreatorNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const AlphaValueTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Semi,
  letterSpacing: '-0.5px',
  color: (theme as IThemeCustom).palette.body,
  '&.green': {
    color: (theme as IThemeCustom).palette.green,
  },
  '&.red': {
    color: (theme as IThemeCustom).palette.error.main,
  },
})) as typeof Typography;

const AlphaValueDesTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: 10,
  color: (theme as IThemeCustom).palette.neutral[400],
  display: 'block',
})) as typeof Typography;

const HaveOwnerBox = styled(Stack)(({ theme }) => ({
  flexDirection: 'column',
  flex: '1',
  alignItems: 'center',
  [`& .${typographyClasses.root}`]: {
    color: '#0F8A6F',
  } as SxProps,

  [`& .${svgIconClasses.root}`]: {
    fontSize: 16,
    color: '#0F8A6F',
  } as SxProps,
}));

const AlphaInfo = ({ alpha }: { alpha?: AlphaDto }) => {
  const [creator, setCreator] = useState<UserDto>();

  // const getCreator = async (creatorId: number) => {
  //   const user = await userRequest.getInfoById(creatorId);
  //   setCreator(user);
  // };

  // useEffect(() => {
  //   console.log('alpha?.creatorId: ', alpha?.creatorId);
  //   if (alpha?.creatorId) {
  //     getCreator(alpha.creatorId);
  //   }
  // }, [alpha?.creatorId]);

  return (
    <Stack alignItems='center' spacing={1}>
      <Avatar
        src={GenerateUtil.url(alpha?.avatar) || Constants.defaultAlphaImage}
        sx={{
          width: 38,
          height: 38,
        }}
        alt='robot avatar'
      />
      <Box>
        <NavigationLink
          href={`/alpha/${alpha?.id}`}
          style={{ textDecoration: 'none' }}
        >
          <AlphaNameTypography
            title={alpha?.name}
            className='ellipsis'
            component='h2'
          >
            {alpha?.name}
          </AlphaNameTypography>
        </NavigationLink>
        <CreatorNameTypography component='h3'>
          {creator?.name || alpha?.creator?.name || ''}
        </CreatorNameTypography>
      </Box>
    </Stack>
  );
};

export interface IAlphaCardProps {
  enableCheckBox?: boolean;
  enableFollowHeart?: boolean;
  isChecked?: boolean;
  showBtnBuy?: boolean;
  haveOwned?: boolean;
  haveCreated?: boolean;
  openModalBuyAlpha?: () => void;
  handleBuyAlpha?: (alpha: AlphaPerformanceDto) => void;
}

export function AlphaCard({
  alphaPerformance,
  enableCheckBox = false,
  enableFollowHeart = true,
  showBtnBuy = true,
  isChecked,
  haveOwned = false,
  haveCreated = false,
  openModalBuyAlpha = () => {},
  handleBuyAlpha = (alpha: AlphaPerformanceDto) => {},
}: { alphaPerformance: AlphaPerformanceDto } & IAlphaCardProps) {
  const isRedMode = (alphaPerformance?.rOneYear as number) < 0;
  const t = useTranslations('index');
  const { checkLogin } = useVerifyLogin();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  const handleBuyAlphaFC = () => {
    handleBuyAlpha(alphaPerformance);
    openModalBuyAlpha();
  };

  return (
    <StyleAlphaCard className='alpha-card'>
      <Stack justifyContent='space-between'>
        <AlphaInfo alpha={alphaPerformance?.alpha} />
        {enableCheckBox && <AppCheckbox noMarginRight isChecked={isChecked} />}
        {enableFollowHeart && (
          <AppSvgIcon
            onClick={checkLogin(() => {
              dispatch(
                setSnackBarMessage({
                  visible: true,
                  snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                })
              );
            })}
            height={24}
            width={24}
            icon={<HeartBorderSvg />}
          />
        )}
        {/* <AppSvgIcon height={24} width={24} icon={<HeartFillSvg />} /> */}
      </Stack>
      <AppGrid mt={2} mb={1} container>
        <AppGrid xs={6}>
          <AlphaValueTypography
            className={isRedMode ? 'red' : 'green'}
            component='div'
          >
            {alphaPerformance.rOneYear}%
          </AlphaValueTypography>
          <AlphaValueDesTypography component='label'>
            {t('monthly_returns')}
          </AlphaValueDesTypography>
        </AppGrid>
        <AppGrid xs={6}>
          <AlphaValueTypography component='div'>
            {FormatUtil.formatCurrency(alphaPerformance.currentAum)} USDT
          </AlphaValueTypography>
          <AlphaValueDesTypography component='label'>
            {t('estimated_monthly_earnings')}
          </AlphaValueDesTypography>
        </AppGrid>
      </AppGrid>
      <AlphaPnlChart
        isRedMode={true}
        dataFilePath={alphaPerformance?.alpha?.pnlUrl}
      />

      {(haveOwned || haveCreated) && !!searchParams?.get('tab') && (
        <HaveOwnerBox>
          {alphaPerformance?.alpha?.isForSale ? (
            <Chip
              label={t('alpha_is_on_sale ')}
              color='primary'
              variant='outlined'
              sx={{
                marginTop: 1.8,
                width: '100%',
                borderRadius: 1,
                '&.MuiChip-colorPrimary': {
                  color: 'linear-gradient(to right, #00B9FF, #0045DB, #0033C7)',
                },
              }}
            />
          ) : (
            <Chip
              label={t('alphas_not_yet_for_sale')}
              color='warning'
              variant='outlined'
              sx={{ marginTop: 1.8, width: '100%', borderRadius: 1 }}
            />
          )}
        </HaveOwnerBox>
      )}
      {haveCreated && !haveOwned && (
        <Chip
          label={t('others_owner')}
          color='warning'
          variant='outlined'
          sx={{ marginTop: 1.8, width: '100%', borderRadius: 1 }}
        />
      )}
      {!haveCreated && !haveOwned && (
        <Stack justifyContent='space-between' sx={{ width: '100%', mt: 1.8 }}>
          <Typography variant={'body' as any} component='div'>
            <span>{t('price')}: </span>
            {FormatUtil.formatCurrency(alphaPerformance.currentPrice)} USDT
          </Typography>
          {showBtnBuy && (
            <Button
              sx={{ height: 30 }}
              className='custom'
              variant='contained'
              onClick={checkLogin(() => handleBuyAlphaFC())}
            >
              {t('buy')}
            </Button>
          )}
        </Stack>
      )}

      {alphaPerformance?.alpha?.status === AlphaStatus.PENDING && (
        <Chip
          label={t('alpha_is_awaiting_approval')}
          color='warning'
          variant='outlined'
          sx={{ marginTop: 1.5, width: '100%', borderRadius: 1 }}
        />
      )}
    </StyleAlphaCard>
  );
}
