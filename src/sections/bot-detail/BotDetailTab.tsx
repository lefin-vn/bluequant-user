import { TabContext } from '@mui/lab';
import { useTranslations } from 'next-intl';
import {
  TabElement,
  TabsContainer,
  TabsList,
} from '../user/styles/bot-tab-style';
import { Stack } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { useIntlPathname, useIntlRouter } from '@/navigation';
import { BotTabName } from '@/dto/bot-dto/bot.enum';

export function BotDetailTab() {
  const t = useTranslations('index');

  const router = useIntlRouter();
  const search = useSearchParams();
  const isBotTemporary = !!search?.get('bot_temporary');
  const tabSearch = search?.get('bot_tab');
  const tab = BotTabName[tabSearch || ''] || BotTabName.CHART;
  const pathname = useIntlPathname();

  return (
    <Stack
      sx={{
        background: '#FCFCFC',
        borderRadius: '8px',
      }}
    >
      <TabsContainer>
        <TabContext value={tab}>
          <TabsList
            TabIndicatorProps={{ children: <span /> }}
            onChange={(_, value) => {
              if (value === BotTabName.CHART) {
                isBotTemporary
                  ? router.push(`${pathname}?bot_temporary=example`)
                  : router.push(`${pathname}`);
              } else {
                isBotTemporary
                  ? router.push(
                      `${pathname}?bot_temporary=example&bot_tab=${value}`
                    )
                  : router.push(`${pathname}?bot_tab=${value}`);
              }
            }}
            variant='fullWidth'
          >
            <TabElement label={t('chart')} value={BotTabName.CHART} />
            <TabElement
              label={t('bot_composition')}
              value={BotTabName.BOT_STRUCTURE}
            />
          </TabsList>
        </TabContext>
      </TabsContainer>
    </Stack>
  );
}
