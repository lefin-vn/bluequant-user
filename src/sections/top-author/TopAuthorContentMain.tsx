'use client';
import { TopAuthorToggle } from '@/components/toggle/TopAuthorToggle';
import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/InputSearch';
import { AppPagination } from '@/components/Pagination';
import { SearchSvg } from '@/components/svgs/Search';
import { TopAuthorTable } from '@/components/table/TopAuthorTable';

import { HomePageTitle } from '@/sections/home-page/HomeTypography';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import {
  Box,
  Stack,
  SxProps,
  Theme,
  inputBaseClasses,
  styled,
  useMediaQuery,
} from '@mui/material';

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
  const { formik } = useFetchAlphaList({});
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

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
            <TopAuthorToggle width={isSmDown ? 181 : 297} />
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
        <AppPagination callbackChangePage={null} count={4} page={1} />
      </ChildPaddingContainer>
    </AppContainer>
  );
}
