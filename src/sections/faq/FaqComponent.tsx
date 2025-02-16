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
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { SearchSvg } from '@/components/svgs/Search';
import { Stack, SxProps, inputBaseClasses, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { FaqContentLeft } from './FaqContentLeft';
import { FaqContentRight } from './FaqContentRight';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';

const TitleFaq = styled('h2')(({ theme }) => ({
  color: '#29292E',
  borderRadius: 4,
  fontSize: 48,
  lineHeight: `48px`,
  textAlign: 'center',
  letterSpacing: `-2px`,
  margin: `120px 0 100px 0`,
  [theme.breakpoints.down('sm')]: {
    fontSize: 24,
    lineHeight: `36px`,
    margin: `40px 0 10px 0`,
  } as SxProps,
}));

const TitleMainLeft = styled('div')(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    display: 'flex',
    flexDirection: 'column',
  } as SxProps,
}));

const SearchInputWrap = styled(InputSearch)(({ theme }) => ({
  maxWidth: 458,
  width: '100%',
  [theme.breakpoints.down('sm')]: {
    maxWidth: 'unset',
  } as SxProps,

  [`& .${inputBaseClasses.input}`]: {
    height: 44,
  } as SxProps,
}));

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
            <TitleFaq>
              {t('FAQ')} - {t('what_you_need_to_know')}
            </TitleFaq>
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
              direction={{ sm: 'row', xs: 'column-reverse' }}
              justifyContent={{ sm: 'space-between' }}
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
