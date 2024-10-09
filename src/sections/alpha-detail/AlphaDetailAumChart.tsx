'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { Box, Typography } from '@mui/material';
import { AumChartInterface } from '@/dto/chart';
import { useContext, useEffect, useState } from 'react';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { useTranslations } from 'next-intl';
import { aumAlphaDetailData } from '@/data/alpha-detail-data';
import { LineChart } from '@/components/chart/LineChart';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { BtnTime } from '@/components/button/BtnTime';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { alphaRequest } from '@/request/alpha.request';
import { toast } from 'react-toastify';
import { FilterUtils } from '@/utils/filter';
import { GenerateUtil } from '@/utils/generate';
import { LoadingChart } from '@/components/chart/loadingChart';
import { ServerSideContext } from '@/context/ServerSideContext';

export function AlphaDetailAumChart() {
  const t = useTranslations('index');
  const { alpha } = useContext(ServerSideContext);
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
      alpha?.dob
    );
    return chartData;
  };

  const fetchChartData = async (iTime = ITime.ONE_MONTH) => {
    let startDate;
    if (iTime === ITime.SINCE_DOB) {
      startDate = alpha?.dob;
    }
    const query = {
      startDate: GenerateUtil.getTimeBefore(iTime, startDate || new Date()),
    };
    const requestParams = FilterUtils.cleanObject(query);
    try {
      setIsLoading(true);
      const data = await alphaRequest.getAumHistories(
        alpha?.id as number,
        requestParams
      );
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

  const AumPrice = chartDataConvert?.xAxisData.length > 0 ? 40.5 : 0;

  return (
    <CardWhiteShadow sx={{ mt: 2, position: 'relative' }}>
      <LoadingChart isLoading={isLoading} />
      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#FFBCA7', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={3.5} sx={{ pl: 2 }}>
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
      <Box mt={{ xs: 3, sm: 4 }}>
        <Typography
          variant={'h4' as any}
          color={AumPrice < 0 ? '#D2311B' : '#0F8A6F'}
        >
          {AumPrice < 0 ? `-${Math.abs(AumPrice)}%` : `+${Math.abs(AumPrice)}%`}
        </Typography>
      </Box>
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
    </CardWhiteShadow>
  );
}
