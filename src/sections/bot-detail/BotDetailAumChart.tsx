'use client';

import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { LineChart } from '@/components/chart/LineChart';
import { LoadingChart } from '@/components/chart/loadingChart';
import { AppGrid } from '@/components/Grid';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useFetchChartData } from '@/hooks/fetch/use-fetch-chart-data';
import { botUserStatisticDailyRequest } from '@/request/bot-user-statistic-daily.request';
import { botRequest } from '@/request/bot.request';
import { ChartUtils } from '@/utils/chart';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

type Props = {
  bot: BotDto;
};

export function BotDetailAumChart({ bot }: Props) {
  const t = useTranslations('index');

  const { isLoading, chartDataConvert, updateChartData } = useFetchChartData({
    entityId: bot.id,
    apiFunction: botUserStatisticDailyRequest.getBotAumHistories,
    dob: bot?.dob as any,
  });

  return (
    <CardWhiteShadow sx={{ mt: 2, position: 'relative' }}>
      <LoadingChart isLoading={isLoading} />
      <Box sx={{ opacity: isLoading ? 0.2 : 1 }}>
        <AppGrid container>
          <AppGrid
            xs={0.6}
            sm={0.2}
            sx={{ background: '#FFBCA7', borderRadius: 1 }}
          ></AppGrid>
          <AppGrid xs={12} sm={3.5} sx={{ pl: 2 }}>
            <Typography variant={'title1Semi' as any}>{t('AUM')}</Typography>
          </AppGrid>
          <AppGrid xs={12} sm={8}>
            <BtnTime
              updateTime={(cTime) => updateChartData(cTime)}
              isShowOneWeek
              isShowOneYear
              isShowSinceDOB
              width={800}
            />
          </AppGrid>
        </AppGrid>
        {/* <Box sx={{ mt: 4 }}>
          <PercentageChangeDisplay percentage={botStatisticData.rOneMonth} />
        </Box> */}
        <Box
          sx={{
            mt: 4,
            minHeight: 350,
            '& .apexcharts-toolbar': { display: 'none !important' },
          }}
        >
          <LineChart
            xAxisData={chartDataConvert?.xAxisData || []}
            yAxisData={chartDataConvert?.yAxisData || []}
            lineColor={ChartUtils.pnlChartLineColor(false)}
            isShowNoData
            isMmmDd={chartDataConvert?.xAxisData?.length < 365}
          />
        </Box>
      </Box>
    </CardWhiteShadow>
  );
}
