'use client';
import { Box, Button, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

// const ContentLeft = styled(Stack)(({ theme }) => ({
//   gap: `13px`,
//   [theme.breakpoints.down('sm')]: {
//     marginLeft: `7px`,
//     gap: `13px`,
//     marginBottom: `80px`,
//   } as SxProps,
// }));

const Underline = styled('div')(({ theme }) => ({
  width: 458,
  marginTop: 24,
  border: `1px solid #F4F4F4`,
  height: 1,
  [theme.breakpoints.down('sm')]: {
    width: `100% `,
    paddingLeft: 32,
    marginTop: 40,
  } as SxProps,
}));

const Description = styled(Typography)({
  fontWeight: 500,
  color: '#000000',
  lineHeight: `24px`,
});

export function FaqContentLeft() {
  const t = useTranslations('index');
  return (
    <Box>
      <Underline />
      <Stack mt={{ sm: 3, xs: 6.4 }} alignItems={'center'} gap={1.5}>
        <Description>{t('did_not_find_your_problem')}</Description>
        <Button className='custom' variant='contained'>
          {t('contact_us')}
        </Button>
      </Stack>
    </Box>
  );
}
