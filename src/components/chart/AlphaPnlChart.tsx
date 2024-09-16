'use client';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { LineChart } from './LineChart';
import { listChartData, startTime } from '@/data/chartdata';
import dayjs from 'dayjs';
import { PnlChartTrading } from './PnlChartTrading';
import axios from 'axios';
import { GenerateUtil } from '@/utils/generate';
import { toast } from 'react-toastify';

function AlphaPnlChartComponent({
  isRedMode,
  dataFilePath,
  id,
  dob,
}: {
  isRedMode?: boolean;
  dataFilePath?: string;
  id?: number;
  dob?: Date;
}) {
  const [pnlData, setPnlData] = useState<any>([]);
  // COMMENT TO FIX DATA EXTEND PERFORMANCE

  useEffect(() => {
    const getDataByFilePath = async () => {
      if (dataFilePath) {
        try {
          const pnlPath = GenerateUtil.url(dataFilePath);
          const response = await axios.get(pnlPath);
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
          toast.error(err?.message);
        }
      }
    };
    getDataByFilePath();
  }, []);

  const oXAxisData = pnlData?.map((item) => item?.timestamp);
  const oYAxisData = pnlData?.map((item) => item?.profit_and_loss);

  const dobFormat = dayjs(dob).format('YYYY-MM-DDTHH:mm:ss[Z]').toString();

  const dobAlpha = dayjs(dobFormat).isAfter(
    dayjs(pnlData?.[pnlData?.length - 1]?.timestamp)
  )
    ? pnlData?.[pnlData?.length - 1]?.timestamp
    : dobFormat;

  return (
    <Box
      sx={{
        height: 64,
      }}
    >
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
        DOB={new Date(dobAlpha)}
        background={ChartUtils.pnlChartBgColor(false)}
      />
    </Box>
  );
}

export const AlphaPnlChart = React.memo(AlphaPnlChartComponent);
