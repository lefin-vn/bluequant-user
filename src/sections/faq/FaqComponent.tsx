'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { TitleDocumentPage } from '@/components/typography';
import { Stack, SxProps, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { FaqContentRight } from './FaqContentRight';

const MainContainer = styled(AppContainer)(({ theme }) => ({
  marginTop: 80,
  [theme.breakpoints.down('sm')]: {
    marginTop: 40,
  } as SxProps,
}));

export function FaqComponent() {
  const t = useTranslations('index');
  return (
    <>
      <DefaultLayout background='#ffffff'>
        <BreadCrumbsNav />
        <MainContainer maxWidth='xl'>
          <ChildPaddingContainer>
            <TitleDocumentPage>
              {t('FAQ')} - {t('what_you_need_to_know')}
            </TitleDocumentPage>
            {/* <TitleMainLeft>
              <SearchInputWrap>
                <InputSearch>
                  <SearchIconWrapper>
                    <AppSvgIcon height={24} width={24} icon={<SearchSvg />} />
                  </SearchIconWrapper>
                  <InputIconSearch
                    name='alphaName'
                    placeholder={t('search_by_keyword')}
                  />
                </InputSearch>
              </SearchInputWrap>
            </TitleMainLeft> */}
            <Stack
              marginTop={10}
              direction={{ sm: 'row', xs: 'column-reverse' }}
              justifyContent={{ sm: 'space-between' }}
              sx={{ marginTop: '40px' }}
            >
              {/* <FaqContentLeft /> */}
              <FaqContentRight />
            </Stack>
          </ChildPaddingContainer>
        </MainContainer>
      </DefaultLayout>
    </>
  );
}
