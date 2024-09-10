import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { UserStatisticDto } from '@/dto/user-dto/user-dto';
import { FormatUtil } from '@/utils/format';
import { Grid, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StyleBoxStatistic } from './style';

export const AuthorCardStatistic = ({
  userStatistic,
}: {
  userStatistic?: UserStatisticDto;
}) => {
  const t = useTranslations('index');
  const currentAum = userStatistic?.currentAum
    ? FormatUtil.formatCurrency(userStatistic.currentAum)
    : '0';

  return (
    <StyleBoxStatistic container spacing='16px'>
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <AppTooltip title={`${currentAum} USDT`} className='primary' arrow>
          <Stack direction='row' justifyContent='center'>
            <Typography className='token ellipsis' sx={{ cursor: 'pointer' }}>
              {`${currentAum}`}
            </Typography>
            <Typography className={'token'}>$</Typography>
          </Stack>
        </AppTooltip>
        {t('AUM')}
      </Grid>
      <Grid item xs={6} sx={{ textAlign: 'center' }}>
        <p className='percent'>{`+${userStatistic?.rSinceDOB || '0'}%`}</p>
        {t('return_since_dob')}
      </Grid>
    </StyleBoxStatistic>
  );
};
