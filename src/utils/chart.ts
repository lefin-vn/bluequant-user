import {
  AumChartInterface,
  ChartInterface,
  ChartTime,
  ChosenChartInterface,
  FeeChartInterface,
  PnlChartInterface,
} from '@/dto/chart';
import { ITime } from '@/dto/storage-dto/storage.enum';
import dayjs from 'dayjs';
import { GenerateUtil } from './generate';
import { FormatUtil } from './format';
import Constants from './constant';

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
    yData: string[],
    dob?: Date
  ): ChartInterface {
    if (xData.length == 0 || yData.length == 0) {
      return {
        xAxisData: [],
        yAxisData: [],
      };
    }

    switch (time) {
      case ITime.ONE_WEEK:
      case ITime.ONE_MONTH:
      case ITime.ONE_YEAR:
        const date = GenerateUtil.getTimeBefore(time);

        if (dayjs(date).isBefore(xData[0])) {
          return {
            xAxisData: xData,
            yAxisData: yData,
          };
        }

        const previousDate = date.toISOString().split('T')[0];
        const startIndex = xData.findIndex((item) =>
          new RegExp(previousDate).test(item)
        );

        if (startIndex === -1) {
          return {
            xAxisData: [],
            yAxisData: [],
          };
        }
        return {
          xAxisData: xData.slice(startIndex),
          yAxisData: yData.slice(startIndex),
        };

      case ITime.SINCE_DOB:
        if (dayjs(dob).isBefore(xData[0])) {
          return {
            xAxisData: xData,
            yAxisData: yData,
          };
        }
        const indexDob = xData.findIndex((item) => {
          return dayjs(
            FormatUtil.formatDate(dob as Date, Constants.formatOnlyFullDate)
          ).isSame(FormatUtil.formatDate(item, Constants.formatOnlyFullDate));
        });

        if (indexDob === -1) {
          return {
            xAxisData: [],
            yAxisData: [],
          };
        }

        return {
          xAxisData: xData.slice(indexDob),
          yAxisData: yData.slice(indexDob),
        };
      default:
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

  static fillMissingDays = (data) => {
    const filledData: any[] = [];

    // Duyệt qua mảng gốc và push đầy các ngày bị thiếu
    for (let i = 0; i < data?.length - 1; i++) {
      const currentItem = data[i];
      const nextItem = data[i + 1];

      filledData.push(currentItem);

      const currentDate = dayjs(currentItem?.timestamp);
      const nextDate = dayjs(nextItem?.timestamp);

      // Tính số ngày giữa hai ngày
      const diffDays = nextDate.diff(currentDate, 'day');

      // Thêm các ngày bị thiếu với value từ currentItem
      for (let j = 1; j < diffDays; j++) {
        const missingDate = currentDate.add(j, 'day').toISOString();
        filledData.push({
          timestamp: missingDate,
          totalDeposit: currentItem?.totalDeposit,
        });
      }
    }

    // Thêm phần tử cuối cùng
    data?.length > 0 && filledData.push(data[data?.length - 1]);

    return filledData;
  };

  static convertResponse = (data: any) => {
    const oXAxisData: any[] = [];
    const oYAxisData: any[] = [];
    let pnlValue = 0;
    const convertList = data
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
        oXAxisData.push(timestamp);
        oYAxisData.push(pnlValue);
        return {
          timestamp,
          profit_and_loss: pnlValue,
        };
      });

    return { convertList, oXAxisData, oYAxisData };
  };

  reduceDataChart = (xData: any[], yData: any[], maxPoints: number) => {
    const step = Math.ceil(xData.length / maxPoints);
    const oXAxisData: any[] = [];
    const oYAxisData: any[] = [];

    for (let i = 0; i < xData.length; i += step) {
      oXAxisData.push(xData[i]);
      oYAxisData.push(yData[i]);
    }

    return { oXAxisData, oYAxisData };
  };
}
