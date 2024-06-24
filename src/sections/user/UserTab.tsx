import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/InputSearch';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { SearchSvg } from '@/components/svgs/Search';
import { IUserPageTab } from '@/interface/user-interface/user-tab-interface';
import { TabContext } from '@mui/lab';
import { Stack } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';
import {
  SearchContainer,
  TabElement,
  TabsContainer,
  TabsList,
} from './styles/user-tab-style';

export const UserTab = ({
  children,
  updateTab,
  tab,
}: {
  children: ReactNode;
  tab: IUserPageTab;
  updateTab: (tab: IUserPageTab) => void;
}) => {
  const t = useTranslations('index');
  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down('sm'));

  const handleTab = (tab: IUserPageTab) => {
    updateTab(tab);
  };

  return (
    <Stack
      direction='column'
      sx={{
        background: '#FCFCFC',
        borderRadius: '8px',
        marginTop: isSmDown ? '-26px' : '-27px',
        position: 'relative',
      }}
    >
      <TabsContainer>
        <TabContext value={tab as any}>
          <TabsList
            TabIndicatorProps={{ children: <span /> }}
            onChange={(_, value) => handleTab(value)}
          >
            <TabElement label={t('overview')} value={IUserPageTab.OVERVIEW} />
            <TabElement label={t('bot')} value={IUserPageTab.BOT} />
            <TabElement label={t('alpha')} value={IUserPageTab.ALPHA} />
            <TabElement label={t('favorite')} value={IUserPageTab.FAVORITE} />
            <TabElement label={t('wallet')} value={IUserPageTab.WALLET} />
            <TabElement
              label={t('investment')}
              value={IUserPageTab.INVESTMENT}
            />
            <TabElement label={t('API')} value={IUserPageTab.API} />
          </TabsList>
        </TabContext>
        <SearchContainer>
          <InputSearch>
            <SearchIconWrapper>
              <AppSvgIcon width={24} height={24} icon={<SearchSvg />} />
            </SearchIconWrapper>
            <InputIconSearch
              placeholder={`${t('search')}...`}
              inputProps={{ 'aria-label': 'search' }}
            />
          </InputSearch>
        </SearchContainer>
      </TabsContainer>
      {children}
    </Stack>
  );
};
