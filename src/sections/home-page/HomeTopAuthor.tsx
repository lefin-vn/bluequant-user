'use client';

import { AppContainer, ChildPaddingContainer } from '@/common/Container';
import { NavigationLink } from '@/common/NavigationLink';
import { TopAuthorTable } from '@/common/table/TopAuthorTable';
import { TopAuthorToggle } from '@/common/toggle/TopAuthorToggle';
import { HomePageTitle } from '@/common/Typography';
import { Button, Stack, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';

export const HomeTopAuthor = () => {
  const t = useTranslations('index');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <AppContainer sx={{ pt: isSmDown ? 10 : 32 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('title')}</HomePageTitle>
        <Stack my={3} justifyContent='space-between'>
          <TopAuthorToggle width={isSmDown ? 181 : 297} />
          <NavigationLink href='/top-author'>
            <Button sx={{ width: 82 }} variant='outlined'>
              {t('btn_see_all')}
            </Button>
          </NavigationLink>
        </Stack>

        <TopAuthorTable />
      </ChildPaddingContainer>
    </AppContainer>
  );
};
