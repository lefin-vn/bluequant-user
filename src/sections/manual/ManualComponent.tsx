'use client';
import { a11yProps, TabPanel } from '@/common/menu/TabPanel';
import { Box, Tab, Tabs } from '@mui/material';
import React from 'react';
import { DefaultLayout } from '../layout/DefaultLayout';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { useTranslations } from 'next-intl';
import { ManualSignUp } from './ManualTabSignUp';
import { ManualCreateBotAndAlpha } from './ManualTabCreateBotAndAlpha';
import { ManualCopyBot } from './ManualTabCopyBot';
import { ManualAlphaBuySell } from './ManualTabAlphaBuySell';
import { TextTitleListPage } from '../alpha-list/AlphaMarketplacesComponent';
import styled from '@emotion/styled';

const TabPanelApp = styled(TabPanel)(({ theme }) => ({
  '& .MuiBox-root': {
    paddingTop: 0,
    paddingLeft: 20,
  },
}));
export const ManualComponent = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const t = useTranslations('index');

  return (
    <DefaultLayout background='#ffffff'>
      <AppContainer maxWidth='xl' sx={{ pt: 8, pb: 12 }}>
        <ChildPaddingContainer>
          <TextTitleListPage variant='h3' component='h1'>
            {t('bluequant_manual')}
          </TextTitleListPage>
          <Box
            sx={{
              flexGrow: 1,
              bgcolor: 'background.paper',
              display: 'flex',
              width: '100%',
            }}
          >
            <Tabs
              orientation='vertical'
              variant='scrollable'
              value={value}
              onChange={handleChange}
              aria-label='Vertical tabs example'
              sx={{
                borderRight: 1,
                borderColor: 'divider',
                minWidth: '265px',
                '& .MuiButtonBase-root': {
                  alignItems: 'start',
                  textTransform: 'none',
                  fontWeight: '600',
                  fontSize: '16px',
                  padding: '8px 12px',
                  minHeight: 'unset',
                },
              }}
            >
              <Tab label={t('sign_up_for_an_account')} {...a11yProps(0)} />
              <Tab label={t('manual_create_new_alpha')} {...a11yProps(1)} />
              <Tab label={t('copy_bot')} {...a11yProps(2)} />
              <Tab label={t('buy_sell_alpha')} {...a11yProps(3)} />
            </Tabs>
            <TabPanelApp value={value} index={0}>
              <ManualSignUp />
            </TabPanelApp>
            <TabPanelApp value={value} index={1}>
              <ManualCreateBotAndAlpha />
            </TabPanelApp>
            <TabPanelApp value={value} index={2}>
              <ManualCopyBot />
            </TabPanelApp>
            <TabPanelApp value={value} index={3}>
              <ManualAlphaBuySell />
            </TabPanelApp>
          </Box>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
