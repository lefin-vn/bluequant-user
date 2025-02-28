import { ChildPaddingContainer } from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import { Stack, styled, Typography } from '@mui/material';

const MainCard = styled(Stack)(({ theme }) => ({
  padding: '16px 24px',
  justifyContent: 'center',
  gap: 16,
  flexDirection: 'column',
  background: '#ffffff',
  borderRadius: 12,
  height: '100%',
}));

const TitleCard = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.h6,
  textAlign: 'center',
  lineHeight: 1.2,
}));
export const LandingBotAffiliate = () => {
  return (
    <ChildPaddingContainer>
      <AppGrid container spacing={3} mt={20} pb={20}>
        <AppGrid xs={12} md={6}>
          <Stack
            justifyContent={'center'}
            alignItems={'center'}
            height={'100%'}
          >
            <Typography variant='h4' color={'primary'} paddingX={12}>
              Functions for the Bot Development & Affiliate Team
            </Typography>
          </Stack>
        </AppGrid>
        <AppGrid xs={12} md={6}>
          <MainCard>
            <TitleCard>Bot - Affiliate</TitleCard>
            <Typography variant='body1'>
              Here is a sample text used to illustrate the actual content. The
              main content will be added later to complete it.Here is a sample
              text used to illustrate the actual content. The main content will
              be added later to complete it.Here is a sample text used to
              illustrate the actual content. The main content will be added
              later to complete it.
            </Typography>
          </MainCard>
        </AppGrid>
        <AppGrid xs={12} md={6}>
          <MainCard>
            <TitleCard>Affiliate with alpha buy/sell trades</TitleCard>
            <Typography variant='body1'>
              Here is a sample text used to illustrate the actual content. The
              main content will be added later to complete it.Here is a sample
              text used to illustrate the actual content. The main content will
              be added later to complete it.Here is a sample text used to
              illustrate the actual content. The main content will be added
              later to complete it.
            </Typography>
          </MainCard>
        </AppGrid>
        <AppGrid xs={12} md={6}>
          <MainCard>
            <TitleCard>Introduce new users to copy bots</TitleCard>
            <Typography variant='body1'>
              Here is a sample text used to illustrate the actual content. The
              main content will be added later to complete it.Here is a sample
              text used to illustrate the actual content. The main content will
              be added later to complete it.Here is a sample text used to
              illustrate the actual content. The main content will be added
              later to complete it.
            </Typography>
          </MainCard>
        </AppGrid>
      </AppGrid>
    </ChildPaddingContainer>
  );
};
