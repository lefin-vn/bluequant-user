import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { Stack, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { PercentageChangeDisplay } from '../PercentageChangeDisplay';

export const ValueDirectionMonthLabelShare = ({
  percentage,
}: {
  percentage: number;
}) => {
  const t = useTranslations('index');

  return (
    <Stack alignItems='center' spacing={0.5}>
      {percentage >= 0 ? (
        <ArrowUpwardIcon sx={{ color: '#0F8A6F' }} fontSize='small' />
      ) : (
        <ArrowDownwardIcon sx={{ color: '#D2311B' }} fontSize='small' />
      )}
      <Typography variant={'sub' as any} align='center'>
        <PercentageChangeDisplay percentage={percentage} variant='h7' />
        <span style={{ marginLeft: '3px' }}>{t('this_month')}</span>
      </Typography>
    </Stack>
  );
};
