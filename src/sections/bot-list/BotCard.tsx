'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { ChipInvestmentStatus } from '@/components/chip/AppChip';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalCopyBot } from '@/components/modal/ModalCopyBot';
import { NavigationLink } from '@/components/NavigationLink';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import {
  BotDto,
  BotStatisticDto,
  BotUserStatistics,
} from '@/dto/bot-dto/bot-dto';
import { BotStatus, BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVisible } from '@/hooks/use-visible';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import CheckIcon from '@mui/icons-material/Check';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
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
import { BotPnlChart } from '../../components/chart/BotPnlChart';
import { AppGrid } from '../../components/Grid';
import { IThemeCustom } from '../theme/theme';
import { IconFavoriteBot } from './IconFarvoiteBot';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { useIntlRouter } from '@/navigation';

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

const ChipStatus = styled(ChipInvestmentStatus)(({ theme }) => ({
  borderRadius: 4,
}));

export const BotInfo = ({ bot }: { bot?: BotDto }) => {
  const [owner, setOwner] = useState<UserDto>();
  const { myProfile } = useAppSelector(getUserSlice);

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
        <NavigationLink
          href={
            GenerateUtil.isMyProfile(
              myProfile?.id,
              bot?.owner?.id || bot?.creator?.id
            )
              ? `/my-profile`
              : GenerateUtil.genUserUrl(bot?.owner || bot?.creator)
          }
          style={{
            textDecoration: 'none',
            color: 'unset',
          }}
        >
          <OwnerNameTypography component='h3'>
            {bot?.owner?.name || bot?.creator?.name || 'Owner name'}
          </OwnerNameTypography>
        </NavigationLink>
      </Box>
    </Stack>
  );
};

export function BotCard({
  bot,
  isOverview = false,
  isMyProfile,
  botUserStatistic,
}: {
  bot: BotDto;
  isOverview?: boolean;
  isMyProfile?: boolean;
  botUserStatistic?: BotUserStatistics;
}) {
  const t = useTranslations('index');
  const botStatistic = bot?.botStatistic as BotStatisticDto;
  const {
    open: visibleModalCopyBot,
    handleOpen: openModalCopyBot,
    handleClose: closeModalCopyBot,
  } = useVisible();

  const isRedMode = Number(botStatistic?.rOneYear) < 0;
  const { myProfile } = useAppSelector(getUserSlice);

  const dispatch = useAppDispatch();
  const router = useIntlRouter();

  const haveCopied = !!botUserStatistic;

  const haveOwned = bot?.creator?.id == myProfile?.id;

  const botOwnedStatus = haveOwned
    ? botUserStatistic?.status || BotTransactionStatus.STOPPED
    : botUserStatistic?.status;

  return (
    <StyleBotCard className='cm-hv-card'>
      <Stack justifyContent='space-between'>
        <BotInfo bot={bot} />
        <IconFavoriteBot id={bot.id} />
      </Stack>
      <AppGrid mt={2} mb={1} container>
        <AppGrid
          xs={6}
          justifyContent={'space-between'}
          flexDirection={'column'}
          display={'flex'}
        >
          <BotValueTypography
            className={isRedMode ? 'red' : 'green'}
            component='div'
          >
            {`${FormatUtil.formatPercentage(botStatistic?.rOneYear)} %`}
          </BotValueTypography>
          <BotValueDesTypography component='label'>
            {t('monthly_returns')}
          </BotValueDesTypography>
        </AppGrid>
        <AppGrid
          xs={6}
          justifyContent={'space-between'}
          flexDirection={'column'}
          display={'flex'}
        >
          <AppTooltip
            title={`${FormatUtil.formatCurrency(botStatistic?.currentAum, 0)} USDT`}
            arrow
            className='primary'
          >
            <BotValueTypography component='div'>
              {`${FormatUtil.formatShortCurrency(botStatistic?.currentAum, 0, 2)}`}
            </BotValueTypography>
          </AppTooltip>

          <BotValueDesTypography component='label'>
            {t('current_aum')}
          </BotValueDesTypography>
        </AppGrid>
      </AppGrid>

      {(haveOwned || haveCopied) && isMyProfile && !isOverview && (
        <AppGrid mb={2} container>
          <AppGrid xs={6}>
            <Box>
              <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                {t('status')}
              </Typography>
              <Chip
                label={botOwnedStatus}
                color={
                  botOwnedStatus === BotTransactionStatus.STOPPED
                    ? 'error'
                    : 'primary'
                }
                variant='outlined'
                sx={{
                  cursor: 'pointer',
                  fontSize: 10,
                  height: 15,
                  marginTop: '2px',
                  borderRadius: 1,
                  '& .MuiChip-label': {
                    padding: '0 5px',
                  },
                }}
              />
            </Box>
          </AppGrid>

          <AppGrid xs={6}>
            <Box
              sx={{
                display: 'inline-block',
              }}
            >
              <Typography
                sx={{ fontWeight: 400, fontSize: '12px', marginBottom: '2px' }}
              >
                {FormatUtil.capitalizeFirstLetter(t('push_for_sale'))}
              </Typography>
              <Stack justifyContent={'center'}>
                {bot?.status === BotStatus.REGULAR ? (
                  <CheckIcon sx={{ color: '#66aee3', fontSize: '15px' }} />
                ) : (
                  <CloseIcon sx={{ color: '#ff00009e', fontSize: '15px' }} />
                )}
              </Stack>
            </Box>
          </AppGrid>
        </AppGrid>
      )}
      <BotPnlChart
        isRedMode={isRedMode}
        dataFilePath={bot.pnlPath}
        id={bot.id}
        dob={bot.dob}
      />
      {!isOverview && (
        <>
          {haveCopied && !haveOwned && (
            <HaveOwnerBox>
              <Stack alignItems='center' spacing={0.5}>
                <CheckCircleIcon />
                <Typography variant='body2' component='span'>
                  Have copied
                </Typography>
              </Stack>
            </HaveOwnerBox>
          )}
          {!haveCopied && !haveOwned && (
            <Stack justifyContent='end' sx={{ width: '100%', mt: 1.8 }}>
              {/* <Typography variant={'body' as any} component='div'>
            <span>{t('price')}: </span>
            {FormatUtil.formatCurrency(bot?.price)} USDT
          </Typography> */}

              <Button
                sx={{ height: 30 }}
                className='custom'
                variant='contained'
                onClick={() => router.push(`/bot/${bot?.id}`)}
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
