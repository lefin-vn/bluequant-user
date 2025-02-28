import { ChildPaddingContainer } from '@/components/card/Container';
import { Box, Stack, Typography } from '@mui/material';
import { ContainerDotted } from './Landing.style';
import styled from '@emotion/styled';
import { CardWhiteShadow } from '@/components/card/Card';

const TitleCard = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.h6,
}));
export const LandingTrust = () => {
  return (
    <ChildPaddingContainer>
      <Typography mt={20} variant='h4' textAlign={'center'} color='primary'>
        Your Trust, Our Priority
      </Typography>
      <Typography variant='h6' textAlign={'center'} color={'gray'}>
        Secure, Risk-Free, and Transparent Asset Management
      </Typography>
      <Stack gap={3} flexDirection={'column'} mt={5} alignItems={'center'}>
        <CardWhiteShadow width={'60%'}>
          <Stack gap={5} alignItems={'center'}>
            <ContainerDotted
              flex={'0 0 80px'}
              height={'80px'}
            ></ContainerDotted>
            <Box>
              <TitleCard>Security</TitleCard>
              <Typography variant='body1' mt={1}>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.
              </Typography>
            </Box>
          </Stack>
        </CardWhiteShadow>
        <CardWhiteShadow width={'60%'}>
          <Stack gap={5} alignItems={'center'}>
            <ContainerDotted
              flex={'0 0 80px'}
              height={'80px'}
            ></ContainerDotted>
            <Box>
              <TitleCard>Risk management</TitleCard>
              <Typography variant='body1' mt={1}>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.
              </Typography>
            </Box>
          </Stack>
        </CardWhiteShadow>
        <CardWhiteShadow width={'60%'}>
          <Stack gap={5} alignItems={'center'}>
            <ContainerDotted
              flex={'0 0 80px'}
              height={'80px'}
            ></ContainerDotted>
            <Box>
              <TitleCard>Transparency</TitleCard>
              <Typography variant='body1' mt={1}>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.
              </Typography>
            </Box>
          </Stack>
        </CardWhiteShadow>
      </Stack>
    </ChildPaddingContainer>
  );
};
