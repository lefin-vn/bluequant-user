'use client';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { LineChart } from './LineChart';
import { listChartData, startTime } from '@/data/chartdata';
import dayjs from 'dayjs';
import { PnlChartTrading } from './PnlChartTrading';

const dataString =
  'timestamp,profit_and_loss\n2023-10-01T00:00:00Z,325.57\n2023-10-02T00:00:00Z,205.93\n2023-10-03T00:00:00Z,731.61\n2023-10-04T00:00:00Z,31.79\n2023-10-05T00:00:00Z,70.43\n2023-10-06T00:00:00Z,-671.07\n2023-10-07T00:00:00Z,15.71\n2023-10-08T00:00:00Z,-587.67\n2023-10-09T00:00:00Z,-399.97\n2023-10-10T00:00:00Z,-561.62\n2023-10-11T00:00:00Z,-893.75\n2023-10-12T00:00:00Z,915.62\n2023-10-13T00:00:00Z,-22.65\n2023-10-14T00:00:00Z,356.87\n2023-10-15T00:00:00Z,-332.88\n2023-10-16T00:00:00Z,-932.33\n2023-10-17T00:00:00Z,-922.79\n2023-10-18T00:00:00Z,326.04\n2023-10-19T00:00:00Z,672.45\n2023-10-20T00:00:00Z,-760.24\n2023-10-21T00:00:00Z,710.1\n2023-10-22T00:00:00Z,133.86\n2023-10-23T00:00:00Z,241.37\n2023-10-24T00:00:00Z,813.72\n2023-10-25T00:00:00Z,340.49\n2023-10-26T00:00:00Z,511.18\n2023-10-27T00:00:00Z,248.74\n2023-10-28T00:00:00Z,607.63\n2023-10-29T00:00:00Z,205.27\n2023-10-30T00:00:00Z,-236.31\n2023-10-31T00:00:00Z,-949.08\n2023-11-01T00:00:00Z,271.39\n2023-11-02T00:00:00Z,-556.94\n2023-11-03T00:00:00Z,-444.61\n2023-11-04T00:00:00Z,-254.3\n2023-11-05T00:00:00Z,947.8\n2023-11-06T00:00:00Z,552\n2023-11-07T00:00:00Z,437.89\n2023-11-08T00:00:00Z,-733.2\n2023-11-09T00:00:00Z,229.19\n2023-11-10T00:00:00Z,-891.95\n2023-11-11T00:00:00Z,-424.88\n2023-11-12T00:00:00Z,472.66\n2023-11-13T00:00:00Z,386\n2023-11-14T00:00:00Z,-769.12\n2023-11-15T00:00:00Z,-84.45\n2023-11-16T00:00:00Z,-183.81\n2023-11-17T00:00:00Z,-202.06\n2023-11-18T00:00:00Z,-251.56\n2023-11-19T00:00:00Z,-754.73\n2023-11-20T00:00:00Z,680.74\n2023-11-21T00:00:00Z,-226.05\n2023-11-22T00:00:00Z,-32.95\n2023-11-23T00:00:00Z,-79.52\n2023-11-24T00:00:00Z,658.42\n2023-11-25T00:00:00Z,-843.7\n2023-11-26T00:00:00Z,908.28\n2023-11-27T00:00:00Z,-583.5\n2023-11-28T00:00:00Z,591.13\n2023-11-29T00:00:00Z,613.29\n2023-11-30T00:00:00Z,-917.92\n2023-12-01T00:00:00Z,-414.18\n2023-12-02T00:00:00Z,-265.56\n2023-12-03T00:00:00Z,-323.45\n2023-12-04T00:00:00Z,285.35\n2023-12-05T00:00:00Z,841.72\n2023-12-06T00:00:00Z,-31.91\n2023-12-07T00:00:00Z,-762.8\n2023-12-08T00:00:00Z,539.16\n2023-12-09T00:00:00Z,573.56\n2023-12-10T00:00:00Z,-799.8\n2023-12-11T00:00:00Z,-451.53\n2023-12-12T00:00:00Z,-135.21\n2023-12-13T00:00:00Z,-108.91\n2023-12-14T00:00:00Z,-167.91\n2023-12-15T00:00:00Z,-407.65\n2023-12-16T00:00:00Z,-537.75\n2023-12-17T00:00:00Z,-427.08\n2023-12-18T00:00:00Z,734.68\n2023-12-19T00:00:00Z,-36.23\n2023-12-20T00:00:00Z,607.51\n2023-12-21T00:00:00Z,293.72\n2023-12-22T00:00:00Z,-119.72';

function AlphaPnlChartComponent({
  isRedMode,
  dataFilePath,
  id,
}: {
  isRedMode?: boolean;
  dataFilePath?: string;
  id?: number;
}) {
  const [data, setData] = useState<any>([]);
  // COMMENT TO FIX DATA EXTEND PERFORMANCE
  const getDataByFilePath = async () => {
    // if (dataFilePath) {
    //   const res = await storageRequest.getStorage({
    //     p: dataFilePath,
    //     f: StorageFolder.alpha,
    //   });
    //   setData(StorageUtils.CSVContentToJSON(res.object));
    // }
    setData(StorageUtils.CSVContentToJSON(dataString));
  };

  useEffect(() => {
    getDataByFilePath();
  }, []);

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

  const randomDob = Number(id) % 50;
  const oXAxisData = listTime?.map((item) => item).slice(0, 0 + 140);
  const oYAxisData = listChartData[indexData]?.data.slice(0, oXAxisData.length);

  const dob = dayjs('2023-12-01T00:00:00Z')
    .add(randomDob, 'day')
    .format('YYYY-MM-DDTHH:mm:ss[Z]')
    .toString();
  console.log('re-render AlphaPnlChart', dob);

  return (
    <Box
      sx={{
        height: 64,
      }}
    >
      {/* <LineChart
        xAxisData={oXAxisData}
        yAxisData={oYAxisData}
        enableToolbar={false}
        enableXAxis={false}
        enableYAxis={false}
        enableGrid={false}
        stokeWidth={1}
        enableSparkline
        background={ChartUtils.pnlChartBgColor(isRedMode)}
        lineColor={ChartUtils.pnlChartLineColor(isRedMode)}
      /> */}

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
        DOB={new Date(dob)}
        background={ChartUtils.pnlChartBgColor(false)}
      />
    </Box>
  );
}

export const AlphaPnlChart = React.memo(AlphaPnlChartComponent);
