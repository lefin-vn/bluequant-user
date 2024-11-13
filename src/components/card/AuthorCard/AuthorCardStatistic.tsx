import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { UserStatisticDto } from '@/dto/user-dto/user-dto';
import { FormatUtil } from '@/utils/format';
import { Grid, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyleBoxStatistic } from './style';
import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';

export const AuthorCardStatistic = ({
  userStatistic,
}: {
  userStatistic?: UserStatisticDto;
}) => {
  const t = useTranslations('index');
  const currentAum = FormatUtil.formatCurrency(userStatistic?.currentAum, 0);

  return (
    <StyleBoxStatistic
      container
      spacing='16px'
      sx={{ display: 'flex', alignItems: 'center' }}
    >
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <AppTooltip title={`${currentAum} USDT`} className='primary' arrow>
          <Stack direction='row' justifyContent='center'>
            <Typography className='token ellipsis' sx={{ cursor: 'pointer' }}>
              {`${FormatUtil.formatShortCurrency(userStatistic?.currentAum, 0, 2)}`}
            </Typography>
          </Stack>
        </AppTooltip>
        {t('AUM')}
      </Grid>
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <p className='percent'>
          {userStatistic?.rSinceDOB || 0 >= 0 ? (
            <Typography variant={'h7' as any} sx={{ color: '#0F8A6F' }}>
              {`+${userStatistic?.rSinceDOB || 0}%`}
            </Typography>
          ) : (
            <Typography variant={'h7' as any} sx={{ color: '#D2311B' }}>
              {`${userStatistic?.rSinceDOB || 0}%`}
            </Typography>
          )}
        </p>
        {t('return_since_dob')}
      </Grid>
    </StyleBoxStatistic>
  );
};
