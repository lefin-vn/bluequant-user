'use client';

import { CardWhiteShadow } from '@/components/Card';
import { profileOverviewData } from '@/data/profile-overview-data';
import { Typography } from '@mui/material';
import { Stack } from '@mui/system';
import { useTranslations } from 'next-intl';

export const ProfileInfoShare = () => {
  const t = useTranslations('index');

  return (
    <CardWhiteShadow sx={{ mt: 1 }}>
      <Stack direction='column' spacing={1.5}>
        <Typography variant={'title1Semi' as any}>
          {t('label_overview')}
        </Typography>
        <Typography variant={'body2' as any}>
          {profileOverviewData.content}
        </Typography>
      </Stack>
    </CardWhiteShadow>
  );
};
