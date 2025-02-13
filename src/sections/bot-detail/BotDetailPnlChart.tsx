'use client';

import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import { ITime, timeMapStatistic } from '@/dto/storage-dto/storage.enum';
import { axiosCachePnl } from '@/request/axios-cache-pnl';
import { ChartUtils } from '@/utils/chart';
import { GenerateUtil } from '@/utils/generate';
import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useContext, useEffect, useState } from 'react';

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
  const [pnlData, setPnlData] = useState<any>([]);
  const [xData, setXData] = useState<string[]>([]);
  const [yData, setYData] = useState<string[]>([]);
  const [isRedMode, setIsRedMode] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pnlPath = GenerateUtil.url(bot?.pnlPath);
        const response = await axiosCachePnl.get(pnlPath);
        const { convertList, oXAxisData, oYAxisData } =
          ChartUtils.convertResponse(response.data);
        setXData(oXAxisData);
        setYData(oYAxisData);
        setPnlData(convertList);
      } catch (err: any) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  const updateChartData = (cTime: ITime) => {
    const oXAxisData = pnlData.map((item) => item?.timestamp);
    const oYAxisData = pnlData.map((item) => item?.profit_and_loss);
    const chartData = ChartUtils.getChartData(
      cTime,
      oXAxisData,
      oYAxisData,
      bot?.dob
    );

    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);

    bot?.botStatistic &&
      setIsRedMode(bot?.botStatistic[timeMapStatistic[cTime]] < 0);
  };

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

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
      {/* <Box sx={{ mt: isSmDown ? 3 : 4 }}>
        <PercentageChangeDisplay percentage={botStatisticData.rOneMonth} />
        <Typography>{t('return_from_30_days')}</Typography>
      </Box> */}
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
          lineColor={ChartUtils.pnlChartLineColor(isRedMode)}
          isShowNoData
          stokeWidth={1.5}
          DOB={bot?.dob}
          isMmmDd={xData?.length < 365}
          background={ChartUtils.pnlChartBgColor(isRedMode)}
          colorAfter='purple'
        />
      </Box>
    </CardWhiteShadow>
  );
};

export const BotDetailPnlChart = React.memo(BotDetailPnlChartComponent);
