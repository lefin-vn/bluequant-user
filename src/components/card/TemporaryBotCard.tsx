'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { BotPnlChart } from '@/components/chart/BotPnlChart';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useIntlRouter } from '@/navigation';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { Avatar, Box, Button, Stack, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { IThemeCustom } from '../../sections/theme/theme';
import { NavigationLink } from '../NavigationLink';

const StyleBotCard = styled(CardWhiteShadow)(({ theme }) => ({})) as typeof Box;

const BotNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  maxWidth: 150,
})) as typeof Typography;

const OwnerNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

export const BotInfo = ({ bot }: { bot: BotDto }) => {
  const router = useIntlRouter();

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
            sx={{ cursor: 'pointer' }}
          >
            {bot?.name || `Bot Temporary ${bot.id}`}
          </BotNameTypography>
        </NavigationLink>
        <OwnerNameTypography component='h3'>
          {bot?.owner?.name || bot?.creator?.name || 'Owner name'}
        </OwnerNameTypography>
      </Box>
    </Stack>
  );
};

export function TemporaryBotCard({ bot }: { bot: BotDto }) {
  const botStatistic = bot.botStatistic;
  const t = useTranslations('index');
  const isRedMode = Number(botStatistic?.rOneYear) < 0;
  const router = useIntlRouter();
  return (
    <StyleBotCard>
      <BotInfo bot={bot} />
      <Stack direction='column' sx={{ mt: 3, mb: 1.5 }}>
        <Typography
          sx={{
            color: '#6F767E',
            fontWeight: 400,
            fontSize: 10,
            lineHeight: '11.73px',
          }}
        >
          {t('composition_val', { value: 50 })}
        </Typography>
        <Typography
          variant={'body' as any}
        >{`${bot?.compositions?.length} ${t('alpha')}`}</Typography>
      </Stack>
      <BotPnlChart
        isRedMode={isRedMode}
        dataFilePath={bot?.pnlPath}
        id={bot?.id}
        dob={bot?.dob}
      />
      <Stack justifyContent={'end'}>
        <Button
          sx={{ height: 36, mt: 1.5 }}
          className='custom'
          variant='contained'
          onClick={() => router.push(`/submit-bot/${bot.slug}_${bot?.id}`)}
        >
          {t('submit_bot')}
        </Button>
      </Stack>
    </StyleBotCard>
  );
}
