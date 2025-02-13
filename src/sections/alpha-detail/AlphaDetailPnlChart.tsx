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
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { memo, useContext, useEffect, useState } from 'react';
import { theme } from '../theme/theme';

type PnlChartProps = {
  isShowSinceDOB?: boolean;
  widthToggle?: number;
};

export function AlphaDetailPnlChartComponent({
  isShowSinceDOB = false,
  widthToggle,
}: PnlChartProps) {
  const t = useTranslations('index');
  const { alpha } = useContext(ServerSideContext);
  const [pnlData, setPnlData] = useState<any>([]);
  const [xData, setXData] = useState<string[]>([]);
  const [yData, setYData] = useState<string[]>([]);
  const [isRedMode, setIsRedMode] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pnlPath = GenerateUtil.url(alpha?.pnlPath);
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
      alpha?.dob
    );

    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);

    alpha?.alphaStatistic &&
      setIsRedMode(alpha?.alphaStatistic[timeMapStatistic[cTime]] < 0);
  };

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
            updateTime={(cTime) => updateChartData(cTime)}
            isShowSinceDOB={isShowSinceDOB}
            width={widthToggle || 300}
            defaultValue={ITime.ALL}
            isShowAll
          />
        </AppGrid>
      </AppGrid>
      {/* <Box mt={{ xs: 3, sm: 4 }}>
        <PercentageChangeDisplay percentage={PNLPrice as number} variant='h4' />
        <Typography mt={0.5}>{t('return_from_30_days')}</Typography>
      </Box> */}
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
          '& .apexcharts-toolbar': { display: 'none !important' },
          [theme.breakpoints.down('sm')]: {
            marginLeft: '-8px',
          },
        }}
      >
        <PnlChartTrading
          xAxisData={xData}
          yAxisData={yData}
          lineColor={ChartUtils.pnlChartLineColor(isRedMode)}
          isShowNoData
          stokeWidth={1.5}
          DOB={alpha?.dob}
          isMmmDd={xData.length < 365}
          background={ChartUtils.pnlChartBgColor(isRedMode)}
          colorAfter='purple'
        />
      </Box>
    </CardWhiteShadow>
  );
}

export const AlphaDetailPnlChart = memo(AlphaDetailPnlChartComponent);
