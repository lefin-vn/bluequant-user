'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { profileOverviewData } from '@/data/profile-overview-data';
import { UserDto } from '@/dto/user-dto/user-dto';
import { Typography } from '@mui/material';
import { Stack } from '@mui/system';
import { useTranslations } from 'next-intl';

export const ProfileInfoShare = ({ userInfo }: { userInfo: UserDto }) => {
  const t = useTranslations('index');

  return (
    <CardWhiteShadow sx={{ mt: 1 }}>
      <Stack direction='column' spacing={1.5}>
        <Typography variant={'title1Semi' as any}>{t('overview')}</Typography>
        <Typography
          variant={'body2' as any}
          sx={{ wordWrap: 'break-word' }}
          dangerouslySetInnerHTML={{
            __html: userInfo?.bio ? userInfo.bio.replace(/\n/g, '<br />') : '',
          }}
        />
      </Stack>
    </CardWhiteShadow>
  );
};
