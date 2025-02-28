'use client';
import { Box } from '@mui/material';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BackgroundImageMove } from './Landing.style';
import { LandingBanner } from './LandingBanner';
import { LandingSolution } from './LandingSolution';

export function LandingComponent() {
  return (
    <DefaultLayout background='unset'>
      <Box
        sx={{
          height: '100%',
          position: 'relative',
        }}
      >
        <BackgroundImageMove src='/images/background.svg' alt='bg' />
        <LandingBanner />
        <LandingSolution />
        {/* <LandingInvestor /> */}
        {/* <LandingTrust /> */}
        {/* <LandingFeedback /> */}
        {/* <LandingAlphaResearch /> */}
        {/* <LandingBotAffiliate /> */}
      </Box>
    </DefaultLayout>
  );
}
