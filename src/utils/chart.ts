import {
  AumChartInterface,
  ChartTime,
  ChosenChartInterface,
  PnlChartInterface,
  FeeChartInterface,
  ChartInterface,
} from '@/interface/chart-interface/chart-interface';
import { ITime } from '@/interface/time-interface/time-interface';

export class ChartUtils {
  static getChosenChartData(
    chosenTime: ChartTime,
    data: PnlChartInterface[] | AumChartInterface[] | FeeChartInterface[]
  ): ChosenChartInterface {
    switch (chosenTime) {
      case ChartTime.LAST_MONTH:
        const date = new Date(data[data.length - 1].timestamp);

        // Get the same day of the previous month
        date.setMonth(date.getMonth() - 1);
        const previousDate = date.toISOString().split('T')[0];
        const startIndex = data.findIndex((item) =>
          new RegExp(previousDate).test(item.timestamp)
        );
        return {
          type: ChartTime.LAST_MONTH,
          value: data.slice(startIndex),
        };
      case ChartTime.SINCE_DOB:
        return {
          type: ChartTime.LAST_MONTH,
          value: data,
        };
      case ChartTime.SINCE_DOB:
        return {
          type: ChartTime.LAST_MONTH,
          value: data.slice(-7),
        };
    }
  }

  static getChartData(
    time: ITime,
    xData: string[],
    yData: string[]
  ): ChartInterface {
    switch (time) {
      case ITime.LAST_MONTH:
        const date = new Date(xData[xData.length - 1]);

        // Get the same day of the previous month
        date.setMonth(date.getMonth() - 1);
        const previousDate = date.toISOString().split('T')[0];
        const startIndex = xData.findIndex((item) =>
          new RegExp(previousDate).test(item)
        );

        return {
          xAxisData: xData.slice(startIndex),
          yAxisData: yData.slice(startIndex),
        };
      case ITime.SINCE_DOB:
        return {
          xAxisData: xData,
          yAxisData: yData,
        };
    }
  }

  static pnlChartBgColor = (isRedMode) =>
    isRedMode ? 'rgba(228, 181, 181, 0.15)' : 'rgba(181, 228, 202, 0.15)';

  static pnlChartLineColor = (isRedMode) =>
    isRedMode ? 'rgba(210, 49, 27, 1)' : 'rgba(15, 138, 111, 1)';
}
