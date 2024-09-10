'use client';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/input/InputSearch';
import { AppPagination } from '@/components/Pagination';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { SearchSvg } from '@/components/svgs/Search';
import { TopAuthorTable } from '@/components/table/TopAuthorTable';
import { AppToggle } from '@/components/toggle/AppToggle';
import { TopAuthorToggleData } from '@/components/toggle/TopAuthorToggle';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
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
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { useFetchTopAuthor } from '@/hooks/fetch/use-top-author';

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

export function TopAuthorContentMain() {
  const t = useTranslations('index');
  const { formik } = useFetchAlphaList({});
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const { topAuthorList } = useAppSelector(getUserSlice);
  const { handleChangePage } = useFetchTopAuthor({});
  return (
    <AppContainer
      sx={{ pt: isSmDown ? 10 : 10, paddingBottom: '160px' }}
      maxWidth='xl'
    >
      <ChildPaddingContainer>
        <HomePageTitle sx={{ marginBottom: '40px' }}>Top Authors</HomePageTitle>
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
              <FormikInputField
                name='alphaName'
                placeholder='Search by keyword'
                formik={formik}
                inputField={InputIconSearch}
              />
            </InputSearchMain>
          </HeaderContent>
        </Box>
        <TopAuthorTable />
        <AppPagination
          callbackChangePage={handleChangePage}
          count={topAuthorList?.meta?.pageCount}
          page={(topAuthorList?.meta?.page as number) + 1}
        />
      </ChildPaddingContainer>
    </AppContainer>
  );
}
