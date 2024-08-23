'use client';

import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';
import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { LineChart } from '@/components/chart/LineChart';
import { LoadingChart } from '@/components/chart/loadingChart';
import { AppGrid } from '@/components/Grid';
import { botPStatsData } from '@/data/bot-detail-data';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { botRequest } from '@/request/bot.request';
import { ChartUtils } from '@/utils/chart';
import { FilterUtils } from '@/utils/filter';
import { GenerateUtil } from '@/utils/generate';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

type Props = {
  bot: BotDto;
};
export function BotDetailAumChart({ bot }: Props) {
  const t = useTranslations('index');
  const [chartData, setChartData] = useState<any>([]);
  const [lastMonthChartData, setLastMonthChartData] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);

  const fetchChartData = async (iTime = ITime.ONE_MONTH) => {
    const query = {
      startDate: GenerateUtil.getTimeBefore(iTime, new Date()),
    };
    const requestParams = FilterUtils.cleanObject(query);
    try {
      setIsLoading(true);
      const data = await botRequest.getAumHistories(
        bot.id as number,
        requestParams
      );
      setChartData(data);
      const oXAxisData = data.map((item) => item.timestamp);
      const oYAxisData = data.map((item) => item.totalDeposit);
      const lastMonthChartData = ChartUtils.getChartData(
        ITime.ONE_MONTH,
        oXAxisData,
        oYAxisData
      );
      setLastMonthChartData(lastMonthChartData);
    } catch (error: any) {
      toast.error(error.data.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchChartData();
  }, []);

  const updateChartData = (cTime: ITime) => {
    if (cTime === ITime.ONE_MONTH || cTime === ITime.ONE_WEEK) {
      const oXAxisData = chartData.map((item) => item.timestamp);
      const oYAxisData = chartData.map((item) => item.totalDeposit);
      const chartDataUpdated = ChartUtils.getChartData(
        cTime,
        oXAxisData,
        oYAxisData
      );
      setLastMonthChartData(chartDataUpdated);
    } else {
      fetchChartData(cTime);
    }
  };

  return (
    <CardWhiteShadow sx={{ mt: 2 }}>
      <LoadingChart isLoading={isLoading} />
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
            isShowAll
            isShowSinceDOB
            width={800}
          />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: 4 }}>
        <ValueDirectionChartShare percentage={botPStatsData.rOneMonth} />
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 350,
          '& .apexcharts-toolbar': { display: 'none !important' },
        }}
      >
        <LineChart
          xAxisData={lastMonthChartData?.xAxisData || []}
          yAxisData={lastMonthChartData?.yAxisData || []}
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
        />
      </Box>
    </CardWhiteShadow>
  );
}
