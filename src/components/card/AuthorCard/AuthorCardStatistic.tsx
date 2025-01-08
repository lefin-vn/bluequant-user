import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { UserStatisticDto } from '@/dto/user-dto/user-dto';
import { FormatUtil } from '@/utils/format';
import { Grid, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyleBoxStatistic } from './style';
import { PercentageChangeDisplay } from '@/common/PercentageChangeDisplay';

export const AuthorCardStatistic = ({
  userStatistic,
}: {
  userStatistic?: UserStatisticDto;
}) => {
  const t = useTranslations('index');

  return (
    <StyleBoxStatistic
      container
      spacing='16px'
      sx={{ display: 'flex', alignItems: 'center' }}
    >
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <AppTooltip
          title={`${userStatistic?.alphaAum} USDT`}
          className='primary'
          arrow
        >
          <Stack direction='row' justifyContent='center'>
            <Typography className='token ellipsis' sx={{ cursor: 'pointer' }}>
              {`${FormatUtil.formatShortCurrency(userStatistic?.alphaAum, 0, 2)}`}
            </Typography>
          </Stack>
        </AppTooltip>
        {t('alpha_aum')}
      </Grid>
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <AppTooltip
          title={`${userStatistic?.botAum} USDT`}
          className='primary'
          arrow
        >
          <Stack direction='row' justifyContent='center'>
            <Typography className='token ellipsis' sx={{ cursor: 'pointer' }}>
              {`${FormatUtil.formatShortCurrency(userStatistic?.botAum, 0, 2)}`}
            </Typography>
          </Stack>
        </AppTooltip>
        {t('bot_aum')}
      </Grid>
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <p className='percent'>
          <PercentageChangeDisplay
            percentage={userStatistic?.alphaAnnualizedReturn as number}
            variant='h7'
          />
        </p>
        {t('alpha_returns')}
      </Grid>
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <p className='percent'>
          <PercentageChangeDisplay
            percentage={userStatistic?.botAnnualizedReturn as number}
            variant='h7'
          />
        </p>
        {t('bot_returns')}
      </Grid>
    </StyleBoxStatistic>
  );
};
