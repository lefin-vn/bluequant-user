'use client';

import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { LineChart } from '@/components/chart/LineChart';
import { LoadingChart } from '@/components/chart/loadingChart';
import { AppGrid } from '@/components/Grid';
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
  const [chartDataConvert, setChartDataConvert] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);

  const extractChartData = (data, iTime) => {
    const oXAxisData = data?.map((item) => item?.timestamp);
    const oYAxisData = data?.map((item) => item?.totalDeposit);
    const chartData = ChartUtils.getChartData(
      iTime,
      oXAxisData,
      oYAxisData,
      bot?.dob
    );
    return chartData;
  };

  const fetchChartData = async (iTime = ITime.ONE_MONTH) => {
    let startDate;
    if (iTime === ITime.SINCE_DOB) {
      startDate = bot?.dob;
    }
    const query = {
      startDate: GenerateUtil.getTimeBefore(iTime, startDate || new Date()),
    };
    const requestParams = FilterUtils.cleanObject(query);
    try {
      setIsLoading(true);
      const data = await botRequest.getAumHistories(
        bot.id as number,
        requestParams
      );
      console.log('data: ', data);
      const fillMissingDays = ChartUtils.fillMissingDays(data);
      setChartData(fillMissingDays);
      const chartDataConvert = extractChartData(fillMissingDays, iTime);
      setChartDataConvert(chartDataConvert);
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
      const chartDataUpdated = extractChartData(chartData, cTime);
      setChartDataConvert(chartDataUpdated);
    } else {
      fetchChartData(cTime);
    }
  };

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
          <ValueDirectionChartShare percentage={botStatisticData.rOneMonth} />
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
