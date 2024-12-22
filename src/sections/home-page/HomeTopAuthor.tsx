'use client';

import { NavigationLink } from '@/components/NavigationLink';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { ITopAuthorField } from '@/dto/user-dto/user.enum';
import { useFetchTopAuthor } from '@/hooks/fetch/use-fetch-top-author';
import { HomePageTitle } from '@/sections/home-page/HomeTypography';
import { TopAuthorTable } from '@/components/table/TopAuthorTable';
import { Button, Stack, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';

export const HomeTopAuthor = () => {
  const t = useTranslations('index');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { handleFilter } = useFetchTopAuthor({
    orderBy: ITopAuthorField.alphaAum,
  });

  return (
    <AppContainer sx={{ pt: isSmDown ? 10 : 32 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('top_author')}</HomePageTitle>
        <Stack my={3} justifyContent='end' gap={isSmDown ? 2 : 0}>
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
