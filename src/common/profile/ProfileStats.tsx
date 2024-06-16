'use client';

import { CardTopItem } from '@/components/Card';
import { LineChart } from '@/components/chart/LineChart';
import { AppGrid } from '@/components/Grid';
import { pStatsData } from '@/data/profile-overview-data';
import { PnlChartInterface } from '@/interface/chart-interface/chart-interface';
import { ChartUtils } from '@/utils/chart';
import { FormatUtils } from '@/utils/format';
import { StorageUtils } from '@/utils/storage';
import { Box, Stack, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { ValueDirectionMonthLabelShare } from '@/common/value-direction/ValueDirectionMonthLabel';
import { ITime } from '@/interface/time-interface/time-interface';
import { BtnTime } from '@/components/button/BtnTime';
import { ValueDirectionChartShare } from '../value-direction/ValueDirectionChart';

export function ProfileStatsShare() {
  const t = useTranslations('index');
  const [time, setTime] = useState<ITime>(ITime.LAST_MONTH);

  const originalChartData = StorageUtils.CSVContentToJSON(
    pStatsData.chartData
  ) as PnlChartInterface[];
  const oXAxisData = originalChartData.map((item) => item.timestamp);
  const oYAxisData = originalChartData.map((item) => item.profit_and_loss);
  const oChartData = ChartUtils.getChartData(time, oXAxisData, oYAxisData);

  const [xData, setXData] = useState<string[]>(oChartData.xAxisData);
  const [yData, setYData] = useState<string[]>(oChartData.yAxisData);

  const updateChartData = (cTime: ITime) => {
    setTime(cTime);
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  return (
    <CardTopItem sx={{ p: 3 }}>
      <Stack direction='column' spacing={isSmDown ? 3 : 4}>
        <AppGrid container>
          <AppGrid
            xs={0.2}
            sx={{ background: '#B1BCFF', borderRadius: 1 }}
          ></AppGrid>
          <AppGrid xs={11.8} sm={7.3} sx={{ pl: 2 }}>
            <Typography variant={'title1Semi' as any}>
              {t('label_statistic')}
            </Typography>
          </AppGrid>
          <AppGrid xs={12} sm={4.5}>
            <BtnTime updateTime={(cTime) => updateChartData(cTime)} />
          </AppGrid>
        </AppGrid>
        <AppGrid justifyContent='space-between' container rowGap={3}>
          <AppGrid xs={12} sm={6}>
            <Stack direction='column'>
              <Typography variant={'body' as any}>
                {t('label_total_aum')}
              </Typography>
              <Typography
                variant={'h4' as any}
              >{`${FormatUtils.formatCurrency(pStatsData.aum)} USDT`}</Typography>
              <ValueDirectionMonthLabelShare
                percentage={pStatsData.pMonthAum}
              />
            </Stack>
          </AppGrid>
          <AppGrid xs={12} sm={6}>
            <Stack direction='column'>
              <Typography variant={'body' as any}>
                {t('label_returns')}
              </Typography>
              <ValueDirectionChartShare percentage={pStatsData.return} />
              <ValueDirectionMonthLabelShare
                percentage={pStatsData.pMonthReturn}
              />
            </Stack>
          </AppGrid>
        </AppGrid>
        <Box
          sx={{
            minHeight: 400,
            '& .apexcharts-toolbar': { display: 'none !important' },
          }}
        >
          <LineChart
            xAxisData={xData}
            yAxisData={yData}
            lineColor={ChartUtils.pnlChartLineColor(false)}
            isShowNoData
          />
        </Box>
      </Stack>
    </CardTopItem>
  );
}
