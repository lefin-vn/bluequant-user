'use client';

import {
  Button,
  Hidden,
  InputBase,
  Theme,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { ContactBreadCrumbsNav } from './ContactBreadCrumbsNav';
import { AppGrid } from '@/components/Grid';

const TitleContactUs = styled('h1')(({ theme }) => ({
  marginTop: 80,
  marginBottom: 40,
  textAlign: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: 24,
    textAlign: 'left',
    marginLeft: 16,
    marginBottom: 0,
  },
}));
const BoxFirst = styled('div')(({ theme }) => ({
  borderRadius: 16,
  width: 1110,
  margin: 'auto',
  paddingBottom: 60,
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  },
}));
const Images1BoxSecond = styled('img')(({ theme }) => ({}));

const Images2BoxSecond = styled('img')(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
}));
const Boxthird = styled('div')(({ theme }) => ({
  width: 551,
  background: 'white',
  margin: 'auto',
  marginTop: 40,
  [theme.breakpoints.down('sm')]: {
    paddingLeft: 16,
    paddingRight: 16,
    width: '100%',
  },
}));

const LabelWhatDo = styled('div')(({ theme }) => ({
  width: '100%',
  background: 'white',
}));
const PlaceholderEnterName = styled(InputBase)(({ theme }) => ({
  width: '100%',
  marginTop: 0.6,
  '& input': { height: 36 },
}));
const LabelHowDo = styled('div')(({ theme }) => ({
  width: '100%',
  height: 25,
  marginTop: 24,
}));
const PlaceholderEnterEmail = styled(InputBase)(({ theme }) => ({
  width: '100%',
  marginTop: 0.6,
  '& input': { height: 36 },
}));
const LabelWhatProblems = styled('div')(({ theme }) => ({
  width: '100%',
  height: 25,
  background: 'white',
  marginTop: 24,
}));
const PlaceholderWriteSomething = styled(InputBase)(({ theme }) => ({
  width: '100%',
  marginTop: 0.6,
}));
const ButtonSend = styled(Button)(({ theme }) => ({
  margin: 'auto',
  display: 'block',
  marginTop: 79,
  width: 179,
  [theme.breakpoints.down('sm')]: {
    marginTop: 40,
  },
}));

export const ContactComponent = () => {
  const t = useTranslations('index');
  const isSmDOwn = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <DefaultLayout background={isSmDOwn ? '#ffffff' : ''}>
      <ContactBreadCrumbsNav />
      <TitleContactUs>{t('title_contact_us')}</TitleContactUs>
      <BoxFirst>
        <AppGrid container sx={{ background: 'white' }}>
          <Hidden smDown>
            <AppGrid xs={4} sx={{ position: 'relative' }}>
              <Images1BoxSecond
                src='/images/background/login-back-ground1.png'
                alt=''
              />
              <Images2BoxSecond
                src='/images/background/login-back-ground2.png'
                alt=''
              />
            </AppGrid>
          </Hidden>
          <AppGrid xs={12} sm={8}>
            <Boxthird>
              <LabelWhatDo>
                <b>{t('label_what_do')}</b>
              </LabelWhatDo>
              <PlaceholderEnterName placeholder={t('placeholder_enter_name')} />
              <LabelHowDo>
                <b>{t('label_how_do')}</b>
              </LabelHowDo>
              <PlaceholderEnterEmail
                placeholder={t('placeholder_enter_email')}
              />
              <LabelWhatProblems>
                <b> {t('label_what_problems')}</b>
              </LabelWhatProblems>
              <PlaceholderWriteSomething
                multiline
                rows={5}
                placeholder={t('placeholder_write_something')}
              />
              <ButtonSend className='custom' variant='contained'>
                {t('buttom_send')}
              </ButtonSend>
            </Boxthird>
          </AppGrid>
        </AppGrid>
      </BoxFirst>
    </DefaultLayout>
  );
};
