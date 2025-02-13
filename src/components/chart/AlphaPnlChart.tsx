'use client';
import { axiosCachePnl } from '@/request/axios-cache-pnl';
import { ChartUtils } from '@/utils/chart';
import { GenerateUtil } from '@/utils/generate';
import { Box, Skeleton } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { PnlChartTrading } from './PnlChartTrading';

function AlphaPnlChartComponent({
  isRedMode,
  dataFilePath,
  id,
  dob,
  isMonthDataPnl = false,
}: {
  isRedMode?: boolean;
  dataFilePath?: string;
  id?: number;
  dob?: Date;
  isMonthDataPnl?: any;
}) {
  // const [pnlData, setPnlData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [xData, setXData] = useState<string[]>([]);
  const [yData, setYData] = useState<string[]>([]);
  // const maxPoints = 100; // Số lối điểm muốn vẽ

  useEffect(() => {
    const getDataByFilePath = async () => {
      if (dataFilePath) {
        try {
          setIsLoading(true);
          const pnlPath = GenerateUtil.url(dataFilePath);
          const response = await axiosCachePnl.get(pnlPath);
          const { oXAxisData, oYAxisData } = ChartUtils.convertResponse(
            response.data
          );
          setXData(oXAxisData);
          setYData(oYAxisData);
        } catch (err: any) {
          console.log(err);
        } finally {
          setIsLoading(false);
        }
      }
    };
    getDataByFilePath();
  }, []);

  // const downSampleData = useCallback((data, maxPoints) => {
  //   const step = Math.ceil(data.length / maxPoints);
  //   return data.filter((_, index) => index % step === 0);
  // }, []);

  const oXAxisData = xData.slice(-30);

  const oYAxisData = yData.slice(-30);

  return (
    <Box
      sx={{
        height: 64,
      }}
    >
      {isLoading ? (
        <Skeleton variant='rectangular' width='100%' height={64} />
      ) : (
        <PnlChartTrading
          xAxisData={oXAxisData || []}
          yAxisData={oYAxisData || []}
          lineColor={ChartUtils.pnlChartLineColor(isRedMode)}
          isShowNoData
          enableToolbar={false}
          enableXAxis={false}
          enableYAxis={false}
          enableGrid={false}
          stokeWidth={1}
          enableSparkline
          DOB={dob}
          background={ChartUtils.pnlChartBgColor(isRedMode)}
          isMmmDd={isMonthDataPnl}
        />
      )}
    </Box>
  );
}

export const AlphaPnlChart = React.memo(AlphaPnlChartComponent);
