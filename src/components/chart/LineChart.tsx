'use client';

import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import dynamic from 'next/dynamic';
import { Props as ApexChartProps } from 'react-apexcharts';
import { renderToString } from 'react-dom/server';
import { EmptyData } from '../EmptyData';
import { LineChartIcon } from '../svgs/LineChartIcon';
const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });
import { useMediaQuery, Theme } from '@mui/material';
export function LineChart({
  xAxisData,
  yAxisData,
  enableToolbar = true,
  enableYAxis = true,
  enableXAxis = true,
  stokeWidth = 4,
  enableGrid = true,
  enableSparkline = false,
  background = 'transparent',
  lineColor = '#0F8A6F',
  type = 'area',
  isShowNoData = false,
  isMmmDd = false,
}: {
  xAxisData: string[];
  yAxisData: string[];
  enableToolbar?: boolean;
  enableYAxis?: boolean;
  enableXAxis?: boolean;
  enableGrid?: boolean;
  stokeWidth?: number;
  enableSparkline?: boolean;
  background?: string;
  lineColor?: string;
  type?: ApexChartProps['type'];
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
      type={type}
      height='100%'
      options={{
        chart: {
          sparkline: {
            enabled: enableSparkline,
          },
          toolbar: { show: enableToolbar },
          background,
        },
        grid: {
          show: enableGrid,
          padding: {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
          },
        },
        xaxis: {
          categories: xAxisData,
          tickAmount: isSmDown ? 5 : 10,
          stepSize: 3,
          tooltip: {
            enabled: false,
          },
          labels: {
            show: enableXAxis,
            formatter: function (value) {
              return isMmmDd
                ? FormatUtil.formatDate(value, Constants.formatMmmDd)
                : FormatUtil.formatDate(value, Constants.formatMmmYyyy);
            },
          },
        },
        yaxis: {
          show: enableYAxis,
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
        stroke: {
          width: stokeWidth,
        },
        colors: [lineColor],
        tooltip: {
          custom: function (chartData) {
            const { series, seriesIndex, dataPointIndex, w } = chartData;

            const xAxisIndex = w.globals.labels[dataPointIndex];
            const yAxisData = series[seriesIndex][dataPointIndex];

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
                      xAxisData[xAxisIndex - 1],
                      Constants.formatDdMmmYyy
                    )}
                  </div>
                  <div>
                    {FormatUtil.formatDate(
                      xAxisData[xAxisIndex - 1],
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
                  <LineChartIcon color={lineColor} />
                  <div>{`${FormatUtil.formatCurrency(yAxisData, 0)} USDT`}</div>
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
