import { AppGrid } from '@/components/Grid';
import { CardWhiteShadow } from '@/components/card/Card';
import styled from '@emotion/styled';
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';
import { Box, Stack, Typography } from '@mui/material';
import { ContainerDotted } from './Landing.style';

const TitleCard = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: 20,
  textAlign: 'center',
}));

const ContentCard = styled(CardWhiteShadow)(({ theme }) => ({
  height: '100%',
}));

export const LandingInvestor = () => {
  return (
    <Box pt={8} pb={8} sx={{ background: 'rgba(171, 208, 251, 0.3)' }}>
      <AppGrid container spacing={3} paddingX={12}>
        <AppGrid xs={12} sm={4}>
          <ContentCard>
            <TitleCard variant='h6' textAlign={'center'}>
              Track bots
            </TitleCard>

            <Stack gap={3} alignItems={'center'} mt={2}>
              <ContainerDotted
                flex={'0 0 80px'}
                height={'80px'}
                display={'inline-block'}
              ></ContainerDotted>
              <Typography variant='body1'>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.Here is a sample
                text used to illustrate the actual content.
              </Typography>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid
          xs={12}
          sm={4}
          display={'flex'}
          justifyContent={'center'}
          alignItems={'center'}
        >
          <Stack gap={2} flexDirection={'column'} padding={3}>
            <Stack gap={3} alignItems={'center'}>
              <DoneOutlineIcon color='primary' />
              <Typography variant='h6' color='primary'>
                Automatic
              </Typography>
            </Stack>
            <Stack gap={3} alignItems={'center'}>
              <DoneOutlineIcon color='primary' />
              <Typography variant='h6' color='primary'>
                Simple and effective
              </Typography>
            </Stack>
            <Stack gap={3} alignItems={'center'}>
              <DoneOutlineIcon color='primary' />
              <Typography variant='h6' color='primary'>
                Safe
              </Typography>
            </Stack>
            <Stack gap={3} alignItems={'center'}>
              <DoneOutlineIcon color='primary' />
              <Typography variant='h6' color='primary'>
                Optimize profit and value
              </Typography>
            </Stack>
          </Stack>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard>
            <TitleCard>Alpha trading</TitleCard>

            <Stack gap={3} alignItems={'center'} mt={2}>
              <ContainerDotted
                flex={'0 0 80px'}
                height={'80px'}
                display={'inline-block'}
              ></ContainerDotted>
              <Typography variant='body1'>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.Here is a sample
                text used to illustrate the actual content.
              </Typography>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard>
            <TitleCard>Safety and security</TitleCard>

            <Stack gap={3} alignItems={'center'} mt={2}>
              <ContainerDotted
                flex={'0 0 80px'}
                height={'80px'}
                display={'inline-block'}
              ></ContainerDotted>
              <Typography variant='body1'>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.Here is a sample
                text used to illustrate the actual content.
              </Typography>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard>
            <TitleCard>
              Automatically buy and sell according to Alpha signals
            </TitleCard>

            <Stack
              gap={3}
              alignItems={'center'}
              mt={2}
              flexDirection={'column'}
            >
              <ContainerDotted
                width={'100%'}
                height={'80px'}
                display={'inline-block'}
              ></ContainerDotted>
              <Typography variant='body1'>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.
              </Typography>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard>
            <TitleCard>Follow top alpha/ top author</TitleCard>

            <Stack gap={3} alignItems={'center'} mt={2}>
              <ContainerDotted
                flex={'0 0 80px'}
                height={'80px'}
                display={'inline-block'}
              ></ContainerDotted>
              <Typography variant='body1'>
                Here is a sample text used to illustrate the actual content. The
                main content will be added later to complete it.Here is a sample
                text used to illustrate the actual content.
              </Typography>
            </Stack>
          </ContentCard>
        </AppGrid>
      </AppGrid>
    </Box>
  );
};
