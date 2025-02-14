import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { ListItemContent, ManualImage, ManualList } from './Manual.style';

export const ManualCreateBotAndAlpha = () => {
  const t = useTranslations('index');
  return (
    <Box>
      <Typography variant='h5'>{t('manual_create_new_alpha')}</Typography>
      <Box mt={2}>
        <Typography
          variant={'body' as any}
        >{`1. ${t('create_trading_bot_title')}`}</Typography>
        <ManualList>
          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('create_trading_bot', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage width='100%' src='/images/manual/create-bot.png' />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t('selects_alpha_to_create_bot')}
              </Typography>

              <ManualImage width='100%' src='/images/manual/select-alpha.png' />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('save_and_next_create_bot', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='100%'
                src='/images/manual/bot-algorithm.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('run_back_test_bot', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage width='100%' src='/images/manual/run-backtest.png' />
            </ListItemContent>
          </li>
        </ManualList>
      </Box>
      <Box mt={2}>
        <Typography
          variant={'body' as any}
        >{`2. ${t('create_new_alpha')}`}</Typography>
        <ManualList>
          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('submit_alpha_items', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage width='100%' src='/images/manual/create-alpha.png' />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t.rich('upload_config_and_code_alpha', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='60%'
                src='/images/manual/upload-alpha-file.png'
                alt=''
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent flexDirection={'column'} gap={2}>
              <Typography variant={'body1Medium' as any}>
                {t('noti_after_submit')}
              </Typography>

              <ManualImage
                width='100%'
                src='/images/manual/noti_alpha_simulation.png'
                alt=''
              />
            </ListItemContent>
          </li>
        </ManualList>
        <Box>
          <Typography variant={'h5' as any}>{t('note')}</Typography>

          <ManualList>
            <li>
              <Typography variant={'body1Medium' as any} fontWeight={600}>
                {t('note_submit_alpha_first')}
              </Typography>
            </li>
            <li>
              <Typography variant={'body1Medium' as any} fontWeight={600}>
                {t('note_submit_alpha_second')}
              </Typography>
            </li>
          </ManualList>
        </Box>
      </Box>
    </Box>
  );
};
