'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalCopyBot } from '@/components/modal/ModalCopyBot';
import { NavigationLink } from '@/components/NavigationLink';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { BotDto, BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { useVisible } from '@/hooks/use-visible';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Avatar,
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
import { useState } from 'react';
import { BotPnlChart } from '../../components/chart/BotPnlChart';
import { AppGrid } from '../../components/Grid';
import { IThemeCustom } from '../theme/theme';
const StyleBotCard = styled(CardWhiteShadow)(({ theme }) => ({
  height: '100%',
})) as typeof Box;

const BotNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  maxWidth: 150,
})) as typeof Typography;

const OwnerNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const BotValueTypography = styled(Typography)(({ theme }) => ({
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

const BotValueDesTypography = styled(Typography)(({ theme }) => ({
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

export const BotInfo = ({ bot }: { bot?: BotDto }) => {
  const [owner, setOwner] = useState<UserDto>();

  // const getOwner = async (ownerId: number) => {
  //   const user = await userRequest.getInfoById(ownerId);
  //   setOwner(user);
  // };

  // useEffect(() => {
  //   if (bot?.ownerId && !bot?.owner) {
  //     getOwner(bot?.ownerId);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [bot?.ownerId]);
  const linkToDetail = bot?.slug
    ? `/bot/${bot?.slug}_${bot?.id}`
    : `/bot/${bot?.id}`;
  return (
    <Stack alignItems='center' spacing={1}>
      <Avatar
        src={GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage}
        sx={{
          width: 38,
          height: 38,
        }}
        alt='robot avatar'
      />
      <Box>
        <NavigationLink href={linkToDetail} style={{ textDecoration: 'none' }}>
          <BotNameTypography
            title={bot?.name}
            className='ellipsis'
            component='h2'
          >
            {bot?.name || 'Bot Name'}
          </BotNameTypography>
        </NavigationLink>
        <OwnerNameTypography component='h3'>
          {bot?.owner?.name || bot?.creator?.name || 'Owner name'}
        </OwnerNameTypography>
      </Box>
    </Stack>
  );
};

export function BotCard({
  bot,
  haveCopied = false,
  isOverview = false,
}: {
  bot: BotDto;
  haveCopied?: boolean;
  isOverview?: boolean;
}) {
  const t = useTranslations('index');
  const botPStatistic = bot?.botPerformance as BotPStatisticDto;
  const {
    open: visibleModalCopyBot,
    handleOpen: openModalCopyBot,
    handleClose: closeModalCopyBot,
  } = useVisible();
  const { checkLogin } = useVerifyLogin();

  const isRedMode = Number(botPStatistic?.rOneYear) < 0;

  const dispatch = useAppDispatch();

  return (
    <StyleBotCard className='cm-hv-card'>
      <Stack justifyContent='space-between'>
        <BotInfo bot={bot} />
        {!isOverview && (
          <AppSvgIcon
            width={24}
            height={24}
            icon={<HeartBorderSvg />}
            onClick={checkLogin(() => {
              dispatch(
                setSnackBarMessage({
                  visible: true,
                  snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                })
              );
            })}
          />
        )}
        {/* <AppSvgIcon width={24} height={24} icon={<HeartFillSvg />} /> */}
      </Stack>
      <AppGrid mt={2} mb={1} container>
        <AppGrid xs={6}>
          <BotValueTypography
            className={isRedMode ? 'red' : 'green'}
            component='div'
          >
            {botPStatistic?.rOneYear || 0}%
          </BotValueTypography>
          <BotValueDesTypography component='label'>
            {t('monthly_returns')}
          </BotValueDesTypography>
        </AppGrid>
        <AppGrid xs={6}>
          <BotValueTypography component='div'>
            {(FormatUtil.formatCurrency(botPStatistic?.currentAum), 0)} USDT
          </BotValueTypography>
          <BotValueDesTypography component='label'>
            {t('estimated_monthly_earnings')}
          </BotValueDesTypography>
        </AppGrid>
      </AppGrid>
      <BotPnlChart isRedMode={isRedMode} dataFilePath={''} />
      {!isOverview && (
        <>
          {haveCopied ? (
            <HaveOwnerBox>
              <Stack alignItems='center' spacing={0.5}>
                <CheckCircleIcon />
                <Typography variant='body2' component='span'>
                  Have copied
                </Typography>
              </Stack>
            </HaveOwnerBox>
          ) : (
            <Stack justifyContent='end' sx={{ width: '100%', mt: 1.8 }}>
              {/* <Typography variant={'body' as any} component='div'>
            <span>{t('price')}: </span>
            {FormatUtil.formatCurrency(bot?.price)} USDT
          </Typography> */}

              <Button
                sx={{ height: 30 }}
                className='custom'
                variant='contained'
                onClick={checkLogin(openModalCopyBot)}
              >
                {t('copy')}
              </Button>
            </Stack>
          )}
        </>
      )}

      <ModalCopyBot
        totalAlpha={0}
        open={visibleModalCopyBot}
        handleClose={closeModalCopyBot}
        bot={bot}
      />
    </StyleBotCard>
  );
}
