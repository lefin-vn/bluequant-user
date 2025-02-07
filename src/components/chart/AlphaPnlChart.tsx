'use client';
import { axiosCachePnl } from '@/request/axios-cache-pnl';
import { ChartUtils } from '@/utils/chart';
import { GenerateUtil } from '@/utils/generate';
import { Box, Skeleton } from '@mui/material';
import dayjs from 'dayjs';
import React, { useCallback, useEffect, useState } from 'react';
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
  const [pnlData, setPnlData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const maxPoints = 1000; // Số lối điểm muốn vẽ

  useEffect(() => {
    const getDataByFilePath = async () => {
      if (dataFilePath) {
        try {
          setIsLoading(true);
          const pnlPath = GenerateUtil.url(dataFilePath);
          const response = await axiosCachePnl.get(pnlPath);
          let pnlValue = 0;
          const convertList = response.data
            .split('\n')
            .slice(0, -1)
            .map((item) => {
              const listItem = item.split(',');
              if (!listItem || listItem.length == 0) return;
              const timestamp = dayjs(listItem[0])
                .format('YYYY-MM-DDTHH:mm:ss[Z]')
                .toString();
              const profit_and_loss = listItem[listItem.length - 1];
              if (timestamp == 'Invalid Date') return;
              pnlValue = pnlValue + Number(profit_and_loss || 0);
              return {
                timestamp,
                profit_and_loss: pnlValue,
              };
            });
          setPnlData(convertList);
        } catch (err: any) {
          console.log(err);
        } finally {
          setIsLoading(false);
        }
      }
    };
    getDataByFilePath();
  }, []);
  const downSampleData = useCallback((data, maxPoints) => {
    const step = Math.ceil(data.length / maxPoints);
    return data.filter((_, index) => index % step === 0);
  }, []);

  const oXAxisData = isMonthDataPnl
    ? pnlData?.map((item) => item?.timestamp).slice(-30)
    : downSampleData(
        pnlData?.map((item) => item?.timestamp),
        maxPoints
      );

  const oYAxisData = isMonthDataPnl
    ? pnlData?.map((item) => item?.profit_and_loss).slice(-30)
    : downSampleData(
        pnlData?.map((item) => item?.profit_and_loss),
        maxPoints
      );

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
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
          enableToolbar={false}
          enableXAxis={false}
          enableYAxis={false}
          enableGrid={false}
          stokeWidth={1}
          enableSparkline
          DOB={dob}
          background={ChartUtils.pnlChartBgColor(false)}
          isMmmDd={isMonthDataPnl}
        />
      )}
    </Box>
  );
}

export const AlphaPnlChart = React.memo(AlphaPnlChartComponent);
