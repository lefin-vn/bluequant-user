'use client';

import { CardWhiteShadow } from '@/components/Card';
import { NavigationLink } from '@/components/NavigationLink';
import { HeartBorderSvg } from '../svgs/HeartBorder';
import { IThemeCustom } from '@/sections/theme/theme';
import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVisible } from '@/hooks/UseVisible';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import userRequest from '@/request/user.request';
import { FormatUtils } from '@/utils/format';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Box,
  Button,
  Stack,
  SxProps,
  Typography,
  styled,
  svgIconClasses,
  typographyClasses,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { AppGrid } from '../Grid';
import { AlphaPnlChart } from '../chart/AlphaPnlChart';
import { AppCheckbox } from '../Checkbox';
import { AppSvgIcon } from '../icon/SvgIcon';
import { ModalBuyAlpha } from '../modal/ModalBuyAlpha';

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

const HaveOwnerBox = styled(Box)(({ theme }) => ({
  width: 'max-content',
  margin: 'auto',
  marginTop: 20,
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

  const getCreator = async (creatorId: number) => {
    const user = await userRequest.getInfoById(creatorId);
    setCreator(user);
  };

  useEffect(() => {
    console.log('alpha?.creatorId: ', alpha?.creatorId);
    if (alpha?.creatorId) {
      getCreator(alpha.creatorId);
    }
  }, [alpha?.creatorId]);

  return (
    <Stack alignItems='center' spacing={1}>
      <img
        src='/images/robot-avatar.png'
        width={38}
        height={38}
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
}

export function AlphaCard({
  alphaPerformance,
  enableCheckBox = false,
  enableFollowHeart = true,
  showBtnBuy = true,
  isChecked,
  haveOwned = false,
}: { alphaPerformance: AlphaPerformanceDto } & IAlphaCardProps) {
  const isRedMode = (alphaPerformance?.rOneYear as number) < 0;
  const t = useTranslations('index');

  const dispatch = useAppDispatch();
  const {
    open: visibleModalBuyAlpha,
    handleOpen: openModalBuyAlpha,
    handleClose: closeModalBuyAlpha,
  } = useVisible();

  return (
    <StyleAlphaCard className='alpha-card'>
      <Stack justifyContent='space-between'>
        <AlphaInfo alpha={alphaPerformance?.alpha} />
        {enableCheckBox && <AppCheckbox noMarginRight isChecked={isChecked} />}
        {enableFollowHeart && (
          <AppSvgIcon
            onClick={() => {
              dispatch(
                setSnackBarMessage({
                  visible: true,
                  snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                })
              );
            }}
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
            {t('label_monthly_returns')}
          </AlphaValueDesTypography>
        </AppGrid>
        <AppGrid xs={6}>
          <AlphaValueTypography component='div'>
            {FormatUtils.formatCurrency(alphaPerformance.currentAum)} USDT
          </AlphaValueTypography>
          <AlphaValueDesTypography component='label'>
            {t('label_estimated_monthly_earnings')}
          </AlphaValueDesTypography>
        </AppGrid>
      </AppGrid>
      <AlphaPnlChart
        isRedMode={true}
        dataFilePath={alphaPerformance?.alpha?.pnlUrl}
      />
      {haveOwned ? (
        <HaveOwnerBox>
          <Stack alignItems='center' spacing={0.5}>
            <CheckCircleIcon />
            <Typography variant='body2' component='span'>
              Have owned
            </Typography>
          </Stack>
        </HaveOwnerBox>
      ) : (
        <Stack justifyContent='space-between' sx={{ width: '100%', mt: 1.8 }}>
          <Typography variant={'body' as any} component='div'>
            <span>{t('label_price')}: </span>
            {FormatUtils.formatCurrency(alphaPerformance.currentPrice)} USDT
          </Typography>
          {showBtnBuy && (
            <Button
              sx={{ height: 30 }}
              className='custom'
              variant='contained'
              onClick={openModalBuyAlpha}
            >
              {t('button_buy')}
            </Button>
          )}
        </Stack>
      )}
      <ModalBuyAlpha
        open={visibleModalBuyAlpha}
        handleClose={closeModalBuyAlpha}
      />
    </StyleAlphaCard>
  );
}
