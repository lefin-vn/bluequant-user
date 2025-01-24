'use client';

import { NavigationLink } from '@/components/NavigationLink';
import { MainNavigation } from '@/components/card/AlphaCard/style';
import { CardWhiteShadow } from '@/components/card/Card';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import {
  BotDto,
  BotStatisticDto,
  BotUserStatistic,
} from '@/dto/bot-dto/bot-dto';
import { BotStatus, BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { IAppStatus } from '@/dto/common.dto';
import { useIntlRouter } from '@/navigation';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import {
  Avatar,
  Box,
  Button,
  Chip,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppGrid } from '../../components/Grid';
import { BotPnlChart } from '../../components/chart/BotPnlChart';
import { IThemeCustom } from '../theme/theme';
import { IconFavoriteBot } from './IconFarvoiteBot';
import { PercentageChangeDisplay } from '@/common/PercentageChangeDisplay';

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

export const BotInfo = ({ bot }: { bot?: BotDto }) => {
  const { myProfile } = useAppSelector(getUserSlice);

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
        <BotNameTypography
          title={bot?.name}
          className='ellipsis'
          component='h2'
        >
          {GenerateUtil.generateBotName(bot)}
        </BotNameTypography>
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
          <Chip
            label={bot?.owner?.name || bot?.creator?.name || 'Owner name'}
            color='primary'
            variant='outlined'
            sx={{
              height: '18px',
              fontSize: '11px',
              '& .MuiChip-label': {
                padding: '0 7px !important',
              },
            }}
          />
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
  botUserStatistic?: BotUserStatistic;
}) {
  console.log(bot);
  const t = useTranslations('index');
  const botStatistic = bot?.botStatistic as BotStatisticDto;

  const isRedMode = Number(botStatistic?.rOneYear) < 0;
  const { myProfile } = useAppSelector(getUserSlice);

  const router = useIntlRouter();

  const haveCopied = !!botUserStatistic;

  const haveOwned = bot?.creator?.id == myProfile?.id;
  // const botOwnedStatus = haveOwned
  //   ? bot?.approveStatus || BotTransactionStatus.STOPPED
  //   : bot?.approveStatus;
  const enableCopy =
    bot.status === BotStatus.REGULAR &&
    bot.approveStatus === IAppStatus.APPROVED;

  return (
    <MainNavigation href={`/bot/${bot.slug}_${bot.id}`}>
      <StyleBotCard className='cm-hv-card'>
        <Stack justifyContent='space-between'>
          <BotInfo bot={bot} />
          <IconFavoriteBot bot={bot} preventDefault />
        </Stack>
        <AppGrid mt={2} mb={1} container>
          <AppGrid
            xs={6}
            justifyContent={'space-between'}
            flexDirection={'column'}
            display={'flex'}
          >
            <PercentageChangeDisplay
              percentage={botStatistic?.rOneYear as number}
              variant='h6'
            />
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
              title={`${FormatUtil.formatCurrency(botStatistic?.aum, 0)} USDT`}
              arrow
              className='primary'
            >
              <BotValueTypography component='div'>
                {`${FormatUtil.formatShortCurrency(botStatistic?.aum, 0, 2)}`}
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
                <Typography
                  sx={{ fontWeight: 400, fontSize: '12px', color: 'black' }}
                >
                  {t('status')}
                </Typography>
                <Chip
                  label={bot?.approveStatus}
                  color={
                    bot?.approveStatus === 'PENDING' ? 'warning' : 'success'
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
                  sx={{
                    fontWeight: 400,
                    fontSize: '12px',
                    marginBottom: '2px',
                    color: 'black',
                  }}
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
        <BotPnlChart dataFilePath={bot.pnlPath} dob={bot.dob} />
        {enableCopy && (
          <Button
            sx={{
              height: 32,
              display: 'block',
              width: '80%',
              margin: 'auto',
              mt: 1.5,
            }}
            className='custom'
            variant='contained'
            onClick={() => router.push(`/bot/${bot?.id}`)}
          >
            {t('copy')}
          </Button>
        )}
      </StyleBotCard>
    </MainNavigation>
  );
}
