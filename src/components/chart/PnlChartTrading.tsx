'use client';

import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { Theme, useMediaQuery } from '@mui/material';
import dayjs from 'dayjs';
import dynamic from 'next/dynamic';
import React from 'react';
import { Props as ApexChartProps } from 'react-apexcharts';
import { renderToString } from 'react-dom/server';
import { EmptyData } from '../EmptyData';
import { LineChartIcon } from '../svgs/LineChartIcon';
const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export function PnlChartTradingComponent({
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
  DOB,
  colorBefore,
  colorAfter,
  isMmmDd = false,
  isAnimation = false,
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
  DOB?: Date;
  colorBefore?: string;
  colorAfter?: string;
  isMmmDd?: boolean;
  isAnimation?: boolean;
}) {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  if (isShowNoData && (xAxisData?.length == 0 || yAxisData?.length == 0)) {
    return (
      <EmptyData
        sx={{
          padding: '0px',
          background: background,
          minHeight: 64,
          '& svg': {
            width: 32,
            height: 32,
          },
        }}
      />
    );
  }

  const genDob = (dob, xData) => {
    const dobFormat = dayjs(dob).format('YYYY-MM-DDTHH:mm:ss[Z]').toString();

    for (let i = 0; i < xData?.length; i++) {
      if (
        dayjs(xData[i]).isSame(dayjs(dobFormat)) ||
        dayjs(xData[i]).isAfter(dayjs(dobFormat))
      )
        return i;
    }
    return xData.length;
  };

  const indexDOB = genDob(DOB, xAxisData);

  return (
    <ApexChart
      type={type}
      height='100%'
      options={{
        chart: {
          // id: 'realtime',
          animations: {
            enabled: isAnimation,
            easing: 'linear',
            dynamicAnimation: {
              speed: 1000,
            },
          },
          sparkline: {
            enabled: enableSparkline,
          },
          toolbar: { show: enableToolbar },
          background,
        },
        annotations: {
          yaxis: [
            {
              y: 0,
              borderColor: '#f19d54',
              strokeDashArray: 0,
            },
          ],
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
        colors: [lineColor],
        stroke: {
          width: stokeWidth,
          curve: 'smooth',
          fill: {
            type: 'gradient',
            gradient: {
              shade: 'light',
              type: 'horizontal',
              shadeIntensity: 1,
              inverseColors: false,
              opacityFrom: 0.5,
              opacityTo: 0.5,
              stops: [0, 90, 100, 100],
              colorStops: [
                {
                  offset: 0,
                  color: colorBefore || lineColor,
                  opacity: 1,
                },
                {
                  offset: (indexDOB * 100) / xAxisData.length,
                  color: colorBefore || lineColor,
                  opacity: 1,
                },
                {
                  offset: (indexDOB * 100) / xAxisData.length,
                  color: colorAfter || lineColor,
                  opacity: 1,
                },
                {
                  offset: 100,
                  color: colorAfter || lineColor,
                  opacity: 1,
                },
              ],
            },
          },
        },
        tooltip: {
          custom: function (chartData) {
            const { series, seriesIndex, dataPointIndex, w } = chartData;

            const xAxisIndex = w.globals.labels[dataPointIndex];
            const yAxisData = series[seriesIndex][dataPointIndex];

            return renderToString(
              <div style={{ padding: 16, fontSize: 12 }}>
                {/* <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                > */}
                <div>
                  {FormatUtil.formatDate(
                    xAxisData[xAxisIndex - 1],
                    Constants.formatDdMmmYyy
                  )}
                </div>
                {/* <div>
                    {FormatUtil.formatDate(
                      xAxisData[xAxisIndex - 1],
                      Constants.formatOnlyTime
                    )}
                  </div> */}
                {/* </div> */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <LineChartIcon
                    color={yAxisData > 0 ? '#0F8A6F' : '#D2311B'}
                  />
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

const areEqual = (prevProps, nextProps) => {
  return (
    prevProps.xAxisData === nextProps.xAxisData &&
    prevProps.yAxisData === nextProps.yAxisData
  );
};

export const PnlChartTrading = React.memo(PnlChartTradingComponent, areEqual);
