import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { ListItemContent, ManualImage, ManualList } from './Manual.style';

export const ManualSignUp = () => {
  const t = useTranslations('index');
  return (
    <Box>
      <Typography variant='h5'>{t('sign_up_for_an_account')}</Typography>
      <Box mt={2}>
        <Typography
          variant={'body' as any}
          component={'p'}
        >{`1 ${t('sign_up_for_an_account')}`}</Typography>
        <ManualList>
          <li>
            <ListItemContent>
              <Typography variant={'body1Medium' as any} component={'p'}>
                {t.rich('register_an_account', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='100%'
                src='/images/manual/connect-wallet.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent>
              <Typography variant={'body1Medium' as any} component={'p'}>
                {t('selects_the_wallet')}
              </Typography>

              <ManualImage
                width='50%'
                src='/images/manual/connect-metamask.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent>
              <Typography variant={'body1Medium' as any} component={'p'}>
                {t('allows_login')}
              </Typography>

              <ManualImage width='35%' src='/images/manual/allow-login.png' />
            </ListItemContent>
          </li>
        </ManualList>
      </Box>
      <Box mt={2}>
        <Typography
          variant={'body' as any}
        >{`2. ${t('update_information')}`}</Typography>
        <ManualList>
          <li>
            <ListItemContent>
              <Typography variant={'body1Medium' as any} component={'p'}>
                {t.rich('select_update_information', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>

              <ManualImage
                width='35%'
                src='/images/manual/update-information.png'
              />
            </ListItemContent>
          </li>

          <li>
            <ListItemContent>
              <Typography variant={'body1Medium' as any} component={'p'}>
                {t.rich('edit_personal_information', {
                  strong: (chunks) => (
                    <Typography component='span' fontWeight='bold'>
                      {chunks}
                    </Typography>
                  ),
                })}
              </Typography>
              <ManualImage width='50%' src='/images/manual/edit-personal.png' />
            </ListItemContent>
          </li>
        </ManualList>
      </Box>
    </Box>
  );
};
