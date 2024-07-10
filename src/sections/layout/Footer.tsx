/* eslint-disable react/no-unescaped-entities */
'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { NavigationLink } from '@/components/NavigationLink';
import { FacebookSvg } from '@/components/svgs/Facebook';
import { IconSvg } from '@/components/svgs/Icon';
import { InstagramSvg } from '@/components/svgs/Instagram';
import { LinkedinSvg } from '@/components/svgs/Linkedin';
import { TwitterSvg } from '@/components/svgs/Twitter';
import {
  Grid,
  Stack,
  SxProps,
  Typography,
  styled,
  svgIconClasses,
} from '@mui/material';
import { IThemeCustom } from '../theme/theme';

const NavLinkTypo = styled(NavigationLink)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  color: (theme as IThemeCustom).palette.body,
  display: 'block',
  textDecoration: 'unset',
  marginTop: 12,
}));

const LogoDescription = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  marginTop: 20,
  width: '80%',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  } as SxProps,
})) as typeof Typography;

const TitleColumn = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title2Semi,
  marginBottom: 24,
  [theme.breakpoints.down('sm')]: {
    marginBottom: 12,
    marginTop: 40,
  } as SxProps,
})) as typeof Typography;

export function Footer() {
  return (
    <footer style={{ background: '#F9F9F9' }}>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Grid pt={8} pb={10} container spacing={1.5}>
            <Grid item xs={12} md={5}>
              <img
                src='/images/logo-horizontal.png'
                alt='logo-horizontal'
                width={170}
                height={40}
              />

              <LogoDescription component='p'>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book (short
                introduce). h1. Heading
              </LogoDescription>
            </Grid>
            <Grid item xs={12} md={2}>
              <TitleColumn component='h4'>About us</TitleColumn>
              <NavLinkTypo href='/about'>Our team</NavLinkTypo>
              <NavLinkTypo href='/'>Our advisor</NavLinkTypo>
              <NavLinkTypo href='/'>Our community</NavLinkTypo>
            </Grid>
            <Grid item xs={12} md={3}>
              <TitleColumn component='h4'>Help center</TitleColumn>
              <NavLinkTypo href='/faq'>FAQ</NavLinkTypo>
              <NavLinkTypo href='/'>Earn more with BlueQuant</NavLinkTypo>
              <NavLinkTypo href='/term-policy'>Terms & policy</NavLinkTypo>
              <NavLinkTypo href='/'>Risk notice</NavLinkTypo>
            </Grid>
            <Grid item xs={12} md={2}>
              <TitleColumn component='h4'>Follow us</TitleColumn>
              <Stack spacing={3}>
                <AppSvgIcon width={27} height={27} icon={<FacebookSvg />} />
                <AppSvgIcon width={27} height={27} icon={<LinkedinSvg />} />
                <AppSvgIcon width={27} height={27} icon={<TwitterSvg />} />
                <AppSvgIcon width={27} height={27} icon={<InstagramSvg />} />
              </Stack>
            </Grid>
          </Grid>
          <Stack
            direction='row'
            alignItems='center'
            justifyContent='space-between'
            pb={5}
          >
            <Typography variant={'body1Medium' as any} component='p'>
              Copyright © 2023 BlueQuant
            </Typography>
            <Stack alignItems='center' spacing={1}>
              <img
                src='/images/english-flag.png'
                alt='logo-horizontal'
                width={24}
                height={24}
              />
              <Stack
                alignItems='center'
                spacing={3}
                sx={(theme) => ({
                  [`& .${svgIconClasses.root}`]: {
                    [theme.breakpoints.down('sm')]: {
                      marginLeft: `8px`,
                    } as SxProps,
                  },
                })}
              >
                <span style={{ fontSize: 16 }}>EN</span>
                <AppSvgIcon
                  sx={{
                    marginBottom: 40,
                  }}
                  width={16}
                  height={16}
                  icon={<IconSvg />}
                />
              </Stack>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </footer>
  );
}
