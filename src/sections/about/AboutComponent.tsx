'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { Box, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';
import { AboutOurTeam } from './AboutOurTeam';
import { AboutUsDifferent } from './AboutUsDifferent';

const TitleSlogan = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: 86,
  lineHeight: '86px',
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h3,
  } as SxProps,
}));
const MainSlogan = styled(Stack)(({ theme }) => ({
  flexDirection: 'column',
  gap: 40,
  width: '65%',
  [theme.breakpoints.down('sm')]: {
    gap: 24,
    width: '100%',
  } as SxProps,
}));
const SubTitleSlogan = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
  } as SxProps,
}));

export function AboutComponent() {
  const t = useTranslations('index');
  return (
    <DefaultLayout background='#ffffff'>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer paddingY={{ sm: 10, xs: 5 }}>
          <Stack gap={{ sm: 10, xs: 4 }} flexDirection='column'>
            <MainSlogan>
              <TitleSlogan>
                {t('award_winning_consultants_architect_team')}
              </TitleSlogan>
              <Typography variant={'body2' as any} width={{ sm: '65%' }}>
                {`Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.`}
              </Typography>
            </MainSlogan>
            <Box>
              <img src='/images/about-team.png' alt='my team' width='100%' />
            </Box>
            <Stack
              gap={{ sm: 8, xs: 3 }}
              flexDirection={{ xs: 'column', sm: 'row' }}
            >
              <SubTitleSlogan variant={'h2' as any} flex={1}>
                {t('helping_you')} <br /> {t('grow_in_very_stage')}
              </SubTitleSlogan>
              <Box flex={1}>
                <Typography variant={'body2' as any} component='p'>
                  {`K’Sante wipes his forehead, his bloodied fingers catching
                  sweat and dirt. He stands with his back hunched, and wounds
                  fresh, but still towers over the tensome attackers surrounding
                  him. Beside them, fallen bodies lie baking in the Shuriman
                  heat—all crazed followers of the Ascended who’ve been seeking
                  K’Sante’s death.`}
                </Typography>
                <br></br>
                <Typography variant={'body2' as any} component='p'>
                  {` The remaining zealots raise their swords. K’Sante sees glints
                  of light on their blades. He knows the sun is watching
                  overhead, its gaze awaiting his next move. He entertains the
                  thought of dying here and spits on the ground. It was a simple
                  ambush. He hadn’t become the Pride of Nazumah just to perish
                  in the very savanna where his ancestors had overcome even
                  grander foes. These were raiders at best—lost in some deranged
                  sorcerer’s delusions of conquest.`}
                </Typography>
                <br></br>
                <Typography variant={'body2' as any} component='p'>
                  {`The zealots holler and charge, shrublands echoing the rumble
                  of their feet. K’Sante watches their movements. There’s no
                  strategy here—only bloodlust. He grits his teeth, and, despite
                  his battered legs, a bruised chest, and the taste of`}
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
      <Box sx={{ backgroundColor: '#f4f4f4' }}>
        <AboutUsDifferent />
      </Box>
      <AboutOurTeam />
    </DefaultLayout>
  );
}
