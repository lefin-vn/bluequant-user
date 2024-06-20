import { Avatar, Box, Stack } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  TypographyBody,
  TypographySub,
} from '../../sections/home-page/HomeTypography';
import { Router } from 'next/router';
import { useIntlRouter } from '@/navigation';

export const AvatarNameFollower = ({
  title,
  numOfFollower,
}: {
  title: string;
  numOfFollower: number;
}) => {
  const t = useTranslations('index');
  const router = useIntlRouter();

  return (
    <Stack
      alignItems='center'
      spacing={1}
      sx={{ minWidth: 136, maxWidth: 136, width: '100%' }}
    >
      <Avatar
        sx={{ width: 38, height: 38 }}
        alt='Remy Sharp'
        src='/static/images/avatar/1.jpg'
      />
      <Box>
        <TypographyBody
          sx={{ lineHeight: '20px', cursor: 'pointer' }}
          component='h5'
          onClick={() => router.push('/author/example')}
        >
          {title}
        </TypographyBody>
        <TypographySub component='span'>
          {t('followers_val', { value: numOfFollower })}
        </TypographySub>
      </Box>
    </Stack>
  );
};
