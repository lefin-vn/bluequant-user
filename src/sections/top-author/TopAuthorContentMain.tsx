'use client';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/input/InputSearch';
import { AppPagination } from '@/components/Pagination';
import { SearchSvg } from '@/components/svgs/Search';
import { TopAuthorTable } from '@/components/table/TopAuthorTable';
import { AppToggle } from '@/components/toggle/AppToggle';
import { TopAuthorToggleData } from '@/components/toggle/TopAuthorToggle';
import { ITopAuthorField } from '@/dto/user-dto/user.enum';
import { useFetchTopAuthor } from '@/hooks/fetch/use-top-author';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { HomePageTitle } from '@/sections/home-page/HomeTypography';
import {
  Box,
  Stack,
  SxProps,
  Theme,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

const HeaderContent = styled(Stack)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 1)',
  padding: '16px 24px',
  borderRadius: '8px 8px 0px 0px',
}));

const InputSearchMain = styled(InputSearch)(({ theme }) => ({
  width: 260,
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  } as SxProps,
}));

import debounce from 'lodash.debounce';

export function TopAuthorContentMain() {
  const t = useTranslations('index');
  const [searchValue, setSearchValue] = useState('');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { handleChangePage, handleFilter } = useFetchTopAuthor({
    orderBy: ITopAuthorField.currentAum,
  });

  const { topAuthorList } = useAppSelector(getUserSlice);

  const handleSearch = debounce((value) => {
    handleFilter({ name: value });
  }, 1500);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    handleSearch(value);
  };

  return (
    <AppContainer
      sx={{ pt: isSmDown ? 10 : 10, paddingBottom: '160px' }}
      maxWidth='xl'
    >
      <ChildPaddingContainer>
        <HomePageTitle sx={{ marginBottom: '40px' }}>
          {t('top_author')}
        </HomePageTitle>
        <Box>
          <HeaderContent
            justifyContent='space-between'
            direction={{ xs: 'column', sm: 'row' }}
            gap={1.5}
          >
            <AppToggle
              width={isSmDown ? 181 : 297}
              data={TopAuthorToggleData(t)}
            />
            <InputSearchMain>
              <SearchIconWrapper>
                <AppSvgIcon height={24} width={24} icon={<SearchSvg />} />
              </SearchIconWrapper>
              <InputIconSearch
                name='userName'
                placeholder='Search by username'
                value={searchValue}
                onChange={handleInputChange}
              />
            </InputSearchMain>
          </HeaderContent>
        </Box>
        <TopAuthorTable handleFilter={handleFilter} />
        <AppPagination
          callbackChangePage={handleChangePage}
          count={topAuthorList?.meta?.pageCount}
          page={(topAuthorList?.meta?.page as number) + 1}
        />
      </ChildPaddingContainer>
    </AppContainer>
  );
}
