import { NavigationLink } from '@/components/NavigationLink';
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
import { useTranslations } from 'next-intl';

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: 32,
  background: `linear-gradient(95.04deg, #4198FF 0%, #4198FF 33%, #0033C7 67%, #000086 99%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  lineHeight: '46px',
  [theme.breakpoints.down('sm')]: {
    fontWeight: 500,
    fontSize: 26,
    lineHeight: '44px',
  } as SxProps,
})) as typeof Typography;

const TextContent = styled(Typography)(({ theme }) => ({
  marginTop: 12,
  [theme.breakpoints.down('sm')]: {
    fontSize: 16,
  } as SxProps,
})) as typeof Typography;

export const LandingBanner = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const t = useTranslations('index');
  return (
    <Box>
      <Stack
        padding={isSmDown ? '30px 0' : '60px 150px'}
        direction={'column'}
        justifyContent={'space-between'}
        height={'100%'}
      >
        <Stack
          justifyContent={'space-between'}
          flexDirection={isSmDown ? 'column' : 'row'}
        >
          <Box paddingLeft={isSmDown ? 2 : 5}>
            <Title>
              {t('title_landing_one')} <br />
            </Title>
            <TextContent variant='h6'>
              <div
                dangerouslySetInnerHTML={{
                  __html: t('content_banner_investor'),
                }}
              />
            </TextContent>
          </Box>

          <Box paddingLeft={isSmDown ? 2 : 5} marginTop={isSmDown ? 5 : 0}>
            <Title>
              {t('title_landing_two')}
              <br />
            </Title>
            <TextContent variant='h6'>
              <div
                dangerouslySetInnerHTML={{
                  __html: t('content_banner_bluequant'),
                }}
              />
            </TextContent>
          </Box>
        </Stack>
        <Stack
          justifyContent={'center'}
          gap={3}
          alignItems={'center'}
          marginTop={isSmDown ? 5 : 10}
        >
          <NavigationLink href={'/bot-list'}>
            <Button className='custom' variant='contained' sx={{ paddingX: 6 }}>
              {t('start_now')}
            </Button>
          </NavigationLink>
          {/* <Divider
            orientation='vertical'
            flexItem
            sx={{
              border: '4px solid #4198FF',
              borderRadius: 4,
            }}
          />
          <NavigationLink
            href={'/'}
            style={{
              textDecoration: 'none',
            }}
          >
            {t('learn_more')}
          </NavigationLink> */}
        </Stack>
      </Stack>
      <Divider />
    </Box>
  );
};
