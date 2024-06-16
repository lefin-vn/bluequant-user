import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { Stack, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

export const ValueDirectionMonthLabelShare = ({
  percentage,
}: {
  percentage: number;
}) => {
  const t = useTranslations('index');

  return (
    <Fragment>
      {percentage >= 0 ? (
        <Stack alignItems='center' spacing={0.5}>
          <ArrowUpwardIcon sx={{ color: '#0F8A6F' }} fontSize='small' />
          <Typography variant={'sub' as any} align='center'>
            <span style={{ color: '#0F8A6F' }}>{`${percentage}% `}</span>
            <span>{t('span_this_month')}</span>
          </Typography>
        </Stack>
      ) : (
        <Stack alignItems='center' spacing={0.5}>
          <ArrowDownwardIcon sx={{ color: '#D2311B' }} fontSize='small' />
          <Typography variant={'sub' as any} align='center'>
            <span style={{ color: '#D2311B' }}>{`${percentage}% `}</span>
            <span>{t('span_this_month')}</span>
          </Typography>
        </Stack>
      )}
    </Fragment>
  );
};
