'use client';

import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';
import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import { botStatisticData, pnlBotDetailData } from '@/data/bot-detail-data';
import { listChartData, startTime } from '@/data/chartdata';
import { PnlChartInterface } from '@/dto/chart';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import dayjs from 'dayjs';
import { useTranslations } from 'next-intl';
import React, { useContext, useState } from 'react';

type PnlChartProps = {
  isShowSinceDOB?: boolean;
  widthToggle?: number;
  id?: number;
};
export const BotDetailPnlChartComponent = ({
  isShowSinceDOB = false,
  widthToggle,
  id,
}: PnlChartProps) => {
  const t = useTranslations('index');
  const { bot } = useContext(ServerSideContext);

  const originalChartData = StorageUtils.CSVContentToJSON(
    pnlBotDetailData
  ) as PnlChartInterface[];
  // const oXAxisData = originalChartData.map((item) => item.timestamp);
  // const oYAxisData = originalChartData.map((item) => item.profit_and_loss);
  // const lastMonthChartData = ChartUtils.getChartData(
  //   ITime.ONE_MONTH,
  //   oXAxisData,
  //   oYAxisData
  // );
  // const [xData, setXData] = useState<string[]>(lastMonthChartData.xAxisData);
  // const [yData, setYData] = useState<string[]>(lastMonthChartData.yAxisData);

  const indexData = Number(id) % 5;
  const listTime = listChartData[indexData]?.data?.map((item, index) => {
    {
      const count = index + 1;
      const newTime = dayjs(startTime)
        .add(count, 'day')
        .format('YYYY-MM-DDTHH:mm:ss[Z]')
        .toString();
      return newTime;
    }
  });

  const oXAxisData = listTime?.map((item) => item).slice(0, 380);
  const oYAxisData = listChartData[indexData]?.data.slice(0, oXAxisData.length);

  const [xData, setXData] = useState<string[]>(oXAxisData || []);
  const [yData, setYData] = useState<string[]>(oYAxisData || []);

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const updateChartData = (cTime: ITime) => {
    const chartData = ChartUtils.getChartData(
      cTime,
      oXAxisData,
      oYAxisData,
      bot?.dob || new Date()
    );
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  // Hàm để sinh dữ liệu ngẫu nhiên
  const generateData = () => {
    setYData((yData) => {
      const newValue = listChartData[indexData]?.data[yData.length];
      setXData((xData) => {
        const lastTime = xData[xData.length - 1];
        const newTime = dayjs(lastTime)
          .add(1, 'day')
          .format('YYYY-MM-DDTHH:mm:ss[Z]')
          .toString();
        return newValue ? [...xData, newTime] : [...xData];
      });
      return newValue ? [...yData, newValue] : [...yData];
    });
  };

  // Cập nhật dữ liệu mỗi giây
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     generateData();
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <CardWhiteShadow>
      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#B1BCFF', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'title1Semi' as any}>{t('PNL')}</Typography>
        </AppGrid>
        <AppGrid xs={12} sm={4.5}>
          <BtnTime
            defaultValue={ITime.ALL}
            updateTime={(cTime) => updateChartData(cTime)}
            isShowSinceDOB={isShowSinceDOB}
            isShowAll
            width={widthToggle || 300}
          />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: isSmDown ? 3 : 4 }}>
        <ValueDirectionChartShare percentage={botStatisticData.rOneMonth} />
        <Typography>{t('return_from_30_days')}</Typography>
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
          '& .apexcharts-toolbar': { display: 'none !important' },
          marginLeft: isSmDown ? '-8px' : '',
        }}
      >
        <PnlChartTrading
          xAxisData={xData}
          yAxisData={yData}
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
          stokeWidth={4}
          DOB={new Date('2024-09-20T07:00:00Z')}
          isMmmDd={xData?.length < 365}
        />
      </Box>
    </CardWhiteShadow>
  );
};

export const BotDetailPnlChart = React.memo(BotDetailPnlChartComponent);
