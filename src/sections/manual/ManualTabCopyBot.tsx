import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { ListItemContent, ManualImage, ManualList } from './Manual.style';

export const ManualCopyBot = () => {
  const t = useTranslations('index');
  return (
    <Box>
      <Typography variant='h5'>{t('copy_bot')}</Typography>
      <Box mt={2}>
        <Typography variant={'body' as any}>{`1. ${t('copy_bot')}`}</Typography>
        <ManualList>
          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('create_apikey_to_copy_bot', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='100%'
                src='/images/manual/create-apikey.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('fill_apikey', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage width='50%' src='/images/manual/fill-api-key.png' />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t('select_and_copy_bot')}
              </Typography>

              <ManualImage
                width='100%'
                src='/images/manual/select-copy-bot.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('manual_copy_bot', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage width='100%' src='/images/manual/copy-bot.png' />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('confirm_copy_bot', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='50%'
                src='/images/manual/confirm-copy-bot.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('manual_stop_invest_more', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='50%'
                src='/images/manual/stop-or-invest.png'
              />
            </ListItemContent>
          </li>
        </ManualList>
      </Box>
      <Box mt={2}>
        <Typography
          variant={'body' as any}
        >{`2. ${t('bot_usage_fee')}`}</Typography>
        <ManualList>
          <li>
            <Typography variant={'body1Medium' as any}>
              {t('usage_fee_monthly')}
            </Typography>
          </li>

          <li>
            <Typography variant={'body1Medium' as any}>
              {t('bot_usage_fee_value')}
            </Typography>
          </li>
          <li>
            <Typography variant={'body1Medium' as any}>
              {t('send_bill_fee')}
            </Typography>
          </li>
          <li>
            <Typography variant={'body1Medium' as any}>
              {t('not_make_payment')}
            </Typography>
          </li>
          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('bill_history', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='100%'
                src='/images/manual/track-bill-fee.png'
              />
            </ListItemContent>
          </li>
        </ManualList>
      </Box>
    </Box>
  );
};
