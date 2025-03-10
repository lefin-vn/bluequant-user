import { AppGrid } from '@/components/Grid';
import { CardWhiteShadow } from '@/components/card/Card';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import {
  Box,
  Button,
  Divider,
  Stack,
  styled,
  SxProps,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { ContainerDotted } from './Landing.style';
import { NavigationLink } from '@/components/NavigationLink';
import { LandingSimCore } from './LandingSimCore';
import { useTranslations } from 'next-intl';

const ContentCard = styled(CardWhiteShadow)(({ theme }) => ({
  height: '100%',
  boxShadow: '0px 4px 15px #93acef',
  [theme.breakpoints.down('sm')]: {} as SxProps,
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: 32,
  background: `linear-gradient(95.04deg, #4198FF 0%, #4198FF 33%, #0033C7 67%, #000086 99%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  lineHeight: '56px',
  [theme.breakpoints.down('sm')]: {
    fontWeight: 500,
    fontSize: 26,
    lineHeight: '44px',
  } as SxProps,
})) as typeof Typography;
export const LandingSolution = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const t = useTranslations('index');

  return (
    <AppContainer>
      <ChildPaddingContainer pt={isSmDown ? 5 : 10} pb={isSmDown ? 5 : 10}>
        <Stack gap={5} flexDirection={'column'}>
          <ContentCard padding={5}>
            <Title textAlign={'center'}>{t('do_you_know')}</Title>

            <Typography
              variant='body1'
              fontSize={isSmDown ? 18 : 20}
              mt={2}
              textAlign={'center'}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: t('known_as_alpha'),
                }}
              />
              <span style={{ color: '#000086' }}>
                {t('purchase_the_alphas')}
              </span>
            </Typography>
            <NavigationLink
              href={'/alpha-marketplace'}
              style={{
                display: 'flex',
                justifyContent: 'center',
                marginTop: 24,
                marginBottom: 24,
                textDecoration: 'none',
              }}
            >
              <Button className='custom' variant='contained'>
                {t('start_shopping_alphas')}
              </Button>
            </NavigationLink>
          </ContentCard>
        </Stack>
      </ChildPaddingContainer>
      <Divider />
      <Typography
        textAlign={'center'}
        pt={5}
        color={'#000'}
        fontSize={isSmDown ? 26 : 32}
        variant='h6'
      >
        {t('monetize_your_trading')} <br />
        <NavigationLink
          href='https://t.me/+JKfr4DvlCpkwZjI1'
          style={{
            WebkitTextFillColor: 'unset',
            textDecoration: 'unset',
            color: '#0137CB',
          }}
        >
          {t('join_us')}
        </NavigationLink>
      </Typography>
      <LandingSimCore />
    </AppContainer>
  );
};
