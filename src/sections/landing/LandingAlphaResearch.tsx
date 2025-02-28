import { ChildPaddingContainer } from '@/components/card/Container';
import { Box, Stack, styled, Typography } from '@mui/material';

const MainText = styled(Stack)(({ theme }) => ({
  position: 'relative',
  height: '90vh',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 160,
}));

const ContentItem = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  justifyContent: 'center',
  flexDirection: 'column',
  width: '35%',
  gap: 16,
  background: '#ffffff',
  padding: '16px 24px',
  borderRadius: 12,
  boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
  animation: 'shake 2.5s ease-in-out infinite',

  '@keyframes shake': {
    '0%': {
      transform: 'translateY(0)',
    },
    '50%': {
      transform: 'translateY(10px)',
    },
    '100%': {
      transform: 'translateY(0)',
    },
  },
}));

const TitleCard = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.h6,
  textAlign: 'center',
  paddingRight: 16,
  paddingLeft: 16,
  lineHeight: 1.2,
}));

const BoxTitle = styled(Stack)(({ theme }) => ({
  width: 280,
  height: 280,
  borderRadius: '50%',
  alignItems: 'center',
  textAlign: 'center',
  boxShadow: '0px 6px 20px rgba(0, 72, 255, 0.4)',
  backgroundImage: 'linear-gradient(to right, #00B9FF, #0045DB, #0033C7)',
}));
export const LandingAlphaResearch = () => {
  return (
    <ChildPaddingContainer>
      <MainText>
        <BoxTitle>
          <Typography variant={'h2'} color={'#ffffff'} alignSelf={'center'}>
            Alpha Research
          </Typography>
        </BoxTitle>

        <ContentItem sx={{ top: '10%', left: '7%' }}>
          <TitleCard>Leveraging Alpha Value for Strategic Insights</TitleCard>
          <Typography variant={'body1'}>
            Here is a sample text used to illustrate the actual content. The
            main content will be added later to complete it.
          </Typography>
        </ContentItem>
        <ContentItem sx={{ top: '25%', right: '40px' }}>
          <TitleCard>Create and test Alpha on simulation system</TitleCard>
          <Typography variant={'body1'}>
            Here is a sample text used to illustrate the actual content. The
            main content will be added later to complete it.
          </Typography>
        </ContentItem>
        <ContentItem sx={{ bottom: '5%', left: '20%' }}>
          <TitleCard>
            How the simulation system supports alpha research
          </TitleCard>
          <Typography variant={'body1'}>
            Here is a sample text used to illustrate the actual content. The
            main content will be added later to complete it.
          </Typography>
        </ContentItem>
      </MainText>
    </ChildPaddingContainer>
  );
};
