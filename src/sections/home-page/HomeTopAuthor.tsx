'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { NavigationLink } from '@/components/NavigationLink';
import { TopAuthorTable } from '@/components/table/TopAuthorTable';
import { AppToggle } from '@/components/toggle/AppToggle';
import { TopAuthorToggleData } from '@/components/toggle/TopAuthorToggle';
import { ITopAuthorField } from '@/dto/user-dto/user.enum';
import { useFetchTopAuthor } from '@/hooks/fetch/use-top-author';
import { HomePageTitle } from '@/sections/home-page/HomeTypography';
import { Button, Stack, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';

export const HomeTopAuthor = () => {
  const t = useTranslations('index');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { handleFilter } = useFetchTopAuthor({
    orderBy: ITopAuthorField.currentAum,
  });

  return (
    <AppContainer sx={{ pt: isSmDown ? 10 : 32 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('top_author')}</HomePageTitle>
        <Stack my={3} justifyContent='space-between' gap={isSmDown ? 2 : 0}>
          <AppToggle
            width={isSmDown ? 181 : 297}
            data={TopAuthorToggleData(t)}
          />
          <NavigationLink href='/top-author'>
            <Button sx={{ width: 82 }} variant='outlined'>
              {t('see_all')}
            </Button>
          </NavigationLink>
        </Stack>

        <TopAuthorTable handleFilter={handleFilter} />
      </ChildPaddingContainer>
    </AppContainer>
  );
};
