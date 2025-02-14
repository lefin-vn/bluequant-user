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
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';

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
  botUserStatistic?: BotUserStatistic;
}) {
  const t = useTranslations('index');
  const botStatistic = bot?.botStatistic as BotStatisticDto;

  const isRedMode = Number(botStatistic?.rOneMonth) < 0;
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

  const titleStatusTooltip = (status) => {
    switch (status) {
      case 'PENDING':
        return t('bot_is_awaiting_approval');
    }
  };

  const colorStatus = (status: string) => {
    switch (status) {
      case 'REJECTED':
        return 'error';
      case 'PENDING':
        return 'warning';
      case 'FAIL':
        return 'error';
      case 'APPROVE':
        return 'success';
    }
  };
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
              percentage={botStatistic?.rOneMonth as number}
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
          <AppGrid mb={1} container>
            <AppGrid xs={6}>
              <CustomTooltip title={titleStatusTooltip(bot?.approveStatus)}>
                <Chip
                  label={bot?.approveStatus}
                  color={colorStatus(bot?.approveStatus as string)}
                  sx={{
                    fontWeight: '600',
                    height: 'unset',
                    color: '#fff',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: 10,
                    marginTop: '2px',
                    padding: '1px 0',
                  }}
                />
              </CustomTooltip>
            </AppGrid>
          </AppGrid>
        )}
        <BotPnlChart
          dataFilePath={bot.pnlPath}
          dob={bot.dob}
          isRedMode={isRedMode}
        />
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
