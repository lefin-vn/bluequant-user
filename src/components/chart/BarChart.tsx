'use client';

import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import dynamic from 'next/dynamic';
import { renderToString } from 'react-dom/server';
import { LineChartIcon } from '../svgs/LineChartIcon';
import { EmptyData } from '../EmptyData';
import { useMediaQuery, Theme } from '@mui/material';
const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function BarChart({
  xAxisData,
  yAxisData,
  isShowNoData = false,
  isMmmDd = false,
}: {
  xAxisData: string[];
  yAxisData: string[];
  isShowNoData?: boolean;
  isMmmDd?: boolean;
}) {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  if (isShowNoData && (xAxisData?.length == 0 || yAxisData?.length == 0)) {
    return <EmptyData />;
  }
  return (
    <ApexChart
      type='bar'
      height='100%'
      options={{
        xaxis: {
          categories: xAxisData,
          tickAmount: isSmDown ? 5 : 10,
          stepSize: 3,
          tooltip: {
            enabled: false,
          },
          labels: {
            formatter: function (value) {
              return isMmmDd
                ? FormatUtil.formatDate(value, Constants.formatMmmDd)
                : FormatUtil.formatDate(value, Constants.formatMmmYyyy);
            },
          },
        },
        yaxis: {
          show: true,
          labels: {
            show: true,
            formatter: function (value) {
              return isSmDown
                ? FormatUtil.formatShortCurrency(value, 0)
                : FormatUtil.formatCurrency(value, 0);
            },
          },
        },
        dataLabels: {
          enabled: false,
        },
        colors: ['rgba(51, 106, 234, 1)'],
        tooltip: {
          custom: function (chartData) {
            const { series, seriesIndex, dataPointIndex, w } = chartData;

            const cuXIndex = w.globals.labels[dataPointIndex];
            const cuYData = series[seriesIndex][dataPointIndex];

            return renderToString(
              <div style={{ padding: 16, fontSize: 12, width: 176 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    {FormatUtil.formatDate(
                      xAxisData[cuXIndex - 1],
                      Constants.formatDdMmmYyy
                    )}
                  </div>
                  <div>
                    {FormatUtil.formatDate(
                      xAxisData[cuXIndex - 1],
                      Constants.formatOnlyTime
                    )}
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <LineChartIcon color='rgba(51, 106, 234, 1)' />
                  <div>{`${FormatUtil.formatCurrency(cuYData, 0)} USDT`}</div>
                </div>
              </div>
            );
          },
        },
      }}
      series={[{ data: yAxisData.map((item) => Number(item)) }]}
    />
  );
}
