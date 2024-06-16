import { AppSvgIcon } from '@/components/icon/SvgIcon';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/InputSearch';
import { SearchSvg } from '@/components/svgs/Search';
import { AuthorPageTabName } from '@/interface/author-interface/author-tab-interface';
import { TabContext, TabList } from '@mui/lab';
import { Stack, SxProps, Tab, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const SearchContainer = styled(Stack)(({ theme }) => ({
  marginLeft: 'auto',
  alignItems: 'center',
  background: 'white',
  border: 'none',
  width: '260px',
  [theme.breakpoints.down('sm')]: {
    marginLeft: 0,
    width: '100%',
    padding: '24px 16px',
  } as SxProps,
}));

const TabsContainer = styled(Stack)(({ theme }) => ({
  width: '100%',
  background: '#FCFCFC',
  alignItems: 'center',
  borderRadius: '8px',
  justifyContent: 'space-between',
  paddingRight: '30px',
  paddingLeft: '9px',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    borderRadius: 0,
    width: '100vw',
    paddingRight: 0,
    paddingLeft: 0,
    height: '100%',
    marginLeft: -16,
  } as SxProps,
}));

const TabsList = styled(TabList)(({ theme }) => ({
  justifyContent: 'spaceBetween',
  alignItems: 'center',
  height: '100%',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  } as SxProps,
  '.MuiTabs-indicator': {
    height: '3px',
    borderRadius: '6px 6px 0px 0px',
  },
}));

const TabElement = styled(Tab)(({ theme }) => ({
  color: '#272B30',
  width: '150px',
  padding: 0,
  textTransform: 'capitalize',
  fontSize: '16px',
  fontWeight: '500',
  height: '56px',
  '&:hover': {
    color: '#336AEA',
  },
  '&::after': {
    color: '#336AEA',
  },
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    minWidth: 'none',
    fontSize: '14px',
    fontWeight: '400',
  } as SxProps,
}));

export const AuthorTab = ({ updateTabName, tabName }) => {
  const t = useTranslations('index');

  const handleTabName = (tabName: AuthorPageTabName) => {
    updateTabName(tabName);
  };

  return (
    <TabsContainer>
      <TabContext value={tabName}>
        <TabsList
          TabIndicatorProps={{ children: <span /> }}
          onChange={(_, value) => handleTabName(value)}
        >
          <TabElement
            sx={(theme) => ({
              [theme.breakpoints.down('sm')]: {
                maxWidth: '30%',
              },
            })}
            label={t('tab_overview')}
            value={AuthorPageTabName.OVERVIEW}
          />
          <TabElement
            sx={(theme) => ({
              [theme.breakpoints.down('sm')]: {
                maxWidth: '35%',
              },
            })}
            label={t('tab_created_bot')}
            value={AuthorPageTabName.CREATED_BOT}
          />

          <TabElement
            sx={(theme) => ({
              [theme.breakpoints.down('sm')]: {
                maxWidth: '35%',
              },
            })}
            label={t('tab_created_alpha')}
            value={AuthorPageTabName.CREATED_ALPHA}
          />
        </TabsList>
      </TabContext>

      <SearchContainer>
        <InputSearch>
          <SearchIconWrapper>
            <AppSvgIcon width={24} height={24} icon={<SearchSvg />} />
          </SearchIconWrapper>
          <InputIconSearch
            placeholder={t('placeholder_search')}
            inputProps={{ 'aria-label': 'search' }}
          />
        </InputSearch>
      </SearchContainer>
    </TabsContainer>
  );
};
