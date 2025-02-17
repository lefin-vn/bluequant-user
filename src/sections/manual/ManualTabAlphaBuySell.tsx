import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  ListItemContent,
  ManualImage,
  ManualList,
  TitleDocument,
  TitleSection,
} from './Manual.style';

export const ManualAlphaBuySell = () => {
  const t = useTranslations('index');
  return (
    <Box>
      <TitleDocument variant='h4'>{t('document')}</TitleDocument>
      <Box mt={2}>
        <TitleSection>{`1. ${t('sell_alpha')}`}</TitleSection>
        <ManualList>
          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('enable_for_sale', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='50%'
                src='/images/manual/edit-alpha-information.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('mint_to_sale_alpha', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage width='100%' src='/images/manual/mint-alpha.png' />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t('approve_the_transaction')}
              </Typography>

              <ManualImage
                width='40%'
                src='/images/manual/approve-transaction.png'
              />
            </ListItemContent>
          </li>
        </ManualList>
      </Box>
    </Box>
  );
};
