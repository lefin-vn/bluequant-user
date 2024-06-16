'use client';

import Constants from '@/utils/constant';
import { FormatUtils } from '@/utils/format';
import dynamic from 'next/dynamic';
import { renderToString } from 'react-dom/server';
import { LineChartIcon } from '../svgs/LineChartIcon';
import { EmptyData } from '../EmptyData';
const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function BarChart({
  xAxisData,
  yAxisData,
  isShowNoData = false,
}: {
  xAxisData: string[];
  yAxisData: string[];
  isShowNoData?: boolean;
}) {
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
          tickAmount: 10,
          stepSize: 3,
          tooltip: {
            enabled: false,
          },
          labels: {
            formatter: function (value) {
              return FormatUtils.formatDate(value, Constants.formatMmmDd);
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
                    {FormatUtils.formatDate(
                      xAxisData[cuXIndex - 1],
                      Constants.formatDdMmmYyy
                    )}
                  </div>
                  <div>
                    {FormatUtils.formatDate(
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
                  <div>{cuYData}</div>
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
