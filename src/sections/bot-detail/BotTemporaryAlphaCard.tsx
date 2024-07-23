'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AlphaPnlChart } from '@/components/chart/AlphaPnlChart';
import { AppCheckbox } from '@/components/input/Checkbox';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { NavigationLink } from '@/components/NavigationLink';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { IThemeCustom } from '@/sections/theme/theme';
import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { userRequest } from '@/request/user.request';
import { FormatUtil } from '@/utils/format';
import {
  Avatar,
  Box,
  Button,
  Divider,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';

const StyleAlphaCard = styled(CardWhiteShadow)(
  ({ theme }) => ({})
) as typeof Box;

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

const AlphaInfo = ({ alpha }: { alpha: AlphaDto }) => {
  const [creator, setCreator] = useState<UserDto>();

  const getCreator = async (creatorId: number) => {
    const user = await userRequest.getInfoById(creatorId);
    setCreator(user);
  };

  useEffect(() => {
    if (alpha.creatorId) {
      getCreator(alpha.creatorId);
    }
  }, [alpha.creatorId]);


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
          href={`/alpha/${alpha.slug + '_' + alpha.id}`}
          style={{
            textDecoration: 'none',
          }}
        >
          <AlphaNameTypography
            title={alpha.name}
            className='ellipsis'
            component='h2'
          >
            {alpha.name}
          </AlphaNameTypography>
        </NavigationLink>
        <CreatorNameTypography component='h3'>
          {creator?.name}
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
}

export function BotTemporaryAlphaCard({
  alphaPerformance,
  enableCheckBox = false,
  enableFollowHeart = true,
  showBtnBuy = true,
  isChecked,
}: { alphaPerformance: AlphaPerformanceDto } & IAlphaCardProps) {
  const isRedMode = (alphaPerformance?.rOneYear as number) < 0;
  const t = useTranslations('index');

  const dispatch = useAppDispatch();

  console.log('alphaPerformance: ', alphaPerformance);
  return (
    <StyleAlphaCard>
      <Stack justifyContent='space-between'>
        {alphaPerformance?.alpha && (
          <AlphaInfo alpha={alphaPerformance.alpha} />
        )}
        {enableCheckBox && <AppCheckbox noMarginRight isChecked={isChecked} />}
        {enableFollowHeart && (
          <AppSvgIcon
            height={24}
            width={24}
            icon={<HeartBorderSvg />}
            onClick={() => {
              dispatch(
                setSnackBarMessage({
                  visible: true,
                  snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                })
              );
            }}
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
      <Stack justifyContent='space-between' sx={{ width: '100%', mt: 1.8 }}>
        <Typography variant={'body' as any} component='div'>
          <span>{t('price')}: </span>
          {FormatUtil.formatCurrency(alphaPerformance.currentPrice)} USDT
        </Typography>
        {showBtnBuy && (
          <NavigationLink
            href={`/alpha/${alphaPerformance.alpha?.slug}_${alphaPerformance?.id}`}
          >
            <Button sx={{ height: 30 }} className='custom' variant='contained'>
              {t('buy')}
            </Button>
          </NavigationLink>
        )}
      </Stack>
      <Divider sx={{ my: 1.5 }} />
      <Stack>
        <Box
          sx={{ width: '6px', borderRadius: '2px', background: '#B1BCFF' }}
        />
        <Typography variant={'body' as any} sx={{ pl: 1 }}>
          {t('structure_val', { value: 12 })}
        </Typography>
      </Stack>
    </StyleAlphaCard>
  );
}
