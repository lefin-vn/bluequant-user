import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import { ModalBlog } from '@/components/modal/ModalBlog';
import { DownloadIcon } from '@/components/svgs/Download';
import { ListMemberTeam } from '@/data/about-listmembers';
import { useVisible } from '@/hooks/use-visible';
import { Box, Button, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { IThemeCustom } from '../theme/theme';

const MainInformation = styled(Stack)(({ theme }) => ({
  marginTop: 120,
  padding: '0 40px',
  borderRadius: 16,
  backgroundColor: 'rgba(232, 238, 252, 1)',
  justifyContent: 'space-between',
  [theme.breakpoints.down('sm')]: {
    margin: '60px 0',
    padding: '0 12px',
    flexDirection: 'column',
  } as SxProps,
}));

const MainImageInformation = styled(Box)(({ theme }) => ({
  position: 'relative',
  paddingTop: 60,
  [theme.breakpoints.down('sm')]: {
    marginTop: 30,
  } as SxProps,
}));
const ImageFileDownload = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '12%',
  left: '18%',
  [theme.breakpoints.down('sm')]: {
    marginTop: 20,
    img: {
      width: 55,
    },
  } as SxProps,
}));
const TitleTeam = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.h2,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
  } as SxProps,
}));
const MainMembers = styled(Stack)(({ theme }) => ({
  gap: 0.5,
  flexDirection: 'column',
  alignItems: 'center',
}));
const LabelNameMember = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.h5,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.title2Semi,
  } as SxProps,
}));
const ContainerGrid = styled(AppGrid)(({ theme }) => ({
  justifyContent: 'center',
  marginTop: 24,
}));
const OnMouse = styled('div')(({ theme }) => ({}));

export function AboutOurTeam() {
  const {
    open: OpenModal,
    handleOpen: handleOpenModal,
    handleClose: handleCloseModal,
  } = useVisible();
  const t = useTranslations('index');
  return (
    <AppContainer maxWidth='xl' sx={{ position: 'relative' }}>
      <ChildPaddingContainer paddingY={{ sm: 15, xs: 5 }}>
        <TitleTeam>Our Team</TitleTeam>
        <ContainerGrid container spacing={{ sm: 3, xs: 2 }}>
          {React.Children.toArray(
            ListMemberTeam.map((item) => (
              <AppGrid sm={3} xs={6}>
                <OnMouse onClick={handleOpenModal}>
                  <Box mb={3} paddingX={{ sm: 3, xs: 1 }}>
                    <img src={item.img} alt='' width='100%' />
                  </Box>
                </OnMouse>
                <MainMembers>
                  <LabelNameMember>{item.name}</LabelNameMember>
                  <Typography variant={'body2' as any}>{item.role}</Typography>
                </MainMembers>
              </AppGrid>
            ))
          )}
        </ContainerGrid>
        <MainInformation>
          <Box pt={5}>
            <Typography variant={'h5' as any} marginBottom={1}>
              {t('more_information')}
            </Typography>
            <Typography variant={'body2' as any}>
              {t('to_better_information_bluequant_suggest')}
            </Typography>
            <Button
              className='custom'
              variant='contained'
              startIcon={<DownloadIcon />}
              sx={{ marginTop: 3 }}
            >
              {t('download_file')}
            </Button>
          </Box>
          <MainImageInformation>
            <ImageFileDownload>
              <img src='/images/about-file-download.png' width={88} />
            </ImageFileDownload>
            <img src='/images/about-more-information.png' width='100%' />
          </MainImageInformation>
        </MainInformation>
      </ChildPaddingContainer>
      <ModalBlog open={OpenModal} handleClose={handleCloseModal} />
    </AppContainer>
  );
}
