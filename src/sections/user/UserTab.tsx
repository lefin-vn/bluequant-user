import { AppSvgIcon } from '@/components/icon/SvgIcon';
import {
  InputIconSearch,
  InputSearch,
  SearchIconWrapper,
} from '@/components/InputSearch';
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
      }}
    >
      <TabsContainer>
        <TabContext value={tab as any}>
          <TabsList
            TabIndicatorProps={{ children: <span /> }}
            onChange={(_, value) => handleTab(value)}
          >
            <TabElement
              label={t('tab_overview_label')}
              value={IUserPageTab.OVERVIEW}
            />
            <TabElement label={t('tab_bot_label')} value={IUserPageTab.BOT} />
            <TabElement
              label={t('tab_alpha_label')}
              value={IUserPageTab.ALPHA}
            />
            <TabElement
              label={t('tab_favorite_label')}
              value={IUserPageTab.FAVORITE}
            />
            <TabElement
              label={t('tab_wallet_label')}
              value={IUserPageTab.WALLET}
            />
            <TabElement
              label={t('tab_investment_label')}
              value={IUserPageTab.INVESTMENT}
            />
            <TabElement label={t('tab_api_label')} value={IUserPageTab.API} />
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
      {children}
    </Stack>
  );
};
