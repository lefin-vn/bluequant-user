import { IUserPageTab } from '@/dto/user-dto/user.enum';
import { TabContext } from '@mui/lab';
import { Stack } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslations } from 'next-intl';
import { TabElement, TabsContainer, TabsList } from './styles/user-tab-style';

export const UserTab = ({
  changeTab,
  tab,
  isMyProfile,
}: {
  tab: IUserPageTab;
  changeTab: (tab: IUserPageTab) => void;
  isMyProfile?: boolean;
}) => {
  const t = useTranslations('index');
  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down('sm'));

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
            onChange={(_, value) => changeTab(value)}
          >
            <TabElement label={t('overview')} value={IUserPageTab.OVERVIEW} />
            <TabElement label={t('bot')} value={IUserPageTab.BOT} />
            <TabElement label={t('alpha')} value={IUserPageTab.ALPHA} />
            {isMyProfile && (
              <TabElement label={t('favorite')} value={IUserPageTab.FAVORITE} />
            )}
            {isMyProfile && (
              <TabElement label={t('wallet')} value={IUserPageTab.WALLET} />
            )}
            {isMyProfile && (
              <TabElement
                label={t('investment')}
                value={IUserPageTab.INVESTMENT}
              />
            )}
            {isMyProfile && (
              <TabElement label={t('API')} value={IUserPageTab.API} />
            )}
            {isMyProfile && (
              <TabElement label={t('history')} value={IUserPageTab.HISTORY} />
            )}
            {isMyProfile && (
              <TabElement label={t('billing')} value={IUserPageTab.BILLING} />
            )}
          </TabsList>
        </TabContext>
        {/* <SearchContainer>
          <InputSearch>
            <SearchIconWrapper>
              <AppSvgIcon width={24} height={24} icon={<SearchSvg />} />
            </SearchIconWrapper>
            <InputIconSearch
              placeholder={`${t('search')}...`}
              inputProps={{ 'aria-label': 'search' }}
            />
          </InputSearch>
        </SearchContainer> */}
      </TabsContainer>
      {/* {children} */}
    </Stack>
  );
};
