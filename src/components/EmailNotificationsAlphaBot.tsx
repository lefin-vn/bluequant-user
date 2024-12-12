import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';
import { NavigationLink } from '@/components/NavigationLink';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
export const EmailNotificationsAlphaBot = () => {
  const { myProfile } = useAppSelector(getUserSlice);
  const t = useTranslations('index');

  return (
    <Box>
      {myProfile?.email && myProfile.isEmailVerify ? (
        t('email_notification_process_completed')
      ) : (
        <Stack alignItems='center'>
          {t('enter_email_notification_process_completed')}
          <NavigationLink
            href={
              myProfile?.email && !myProfile.isEmailVerify
                ? '/my-profile?openVerifyEmail=true'
                : '/my-profile?openEditProfile=true'
            }
            style={{
              textDecoration: 'none',
              color: '#ffffff',
            }}
          >
            {myProfile?.email && !myProfile.isEmailVerify ? (
              <Typography
                sx={{
                  color: '#1976d2',
                  fontSize: '14px',
                  marginLeft: '5px',
                  fontWeight: 600,
                }}
              >
                {t('click_verify_email')}
              </Typography>
            ) : (
              <Typography
                sx={{
                  color: '#1976d2',
                  fontSize: '14px',
                  marginLeft: '5px',
                  fontWeight: 600,
                }}
              >
                {t('add_email')}
              </Typography>
            )}
          </NavigationLink>
        </Stack>
      )}
    </Box>
  );
};
