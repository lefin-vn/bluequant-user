import { ITime } from '@/dto/storage-dto/storage.enum';
import { ChartUtils } from '@/utils/chart';
import { FilterUtils } from '@/utils/filter';
import { GenerateUtil } from '@/utils/generate';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

export const useFetchChartData = ({
  entityId,
  apiFunction,
  oyKey = 'aum',
  dob = undefined,
}) => {
  const [chartData, setChartData] = useState<any>([]);
  const [chartDataConvert, setChartDataConvert] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);

  const extractChartData = (data, iTime) => {
    const oXAxisData = data?.map((item) => item?.timestamp);
    const oYAxisData = data?.map((item) => item?.[oyKey]);
    const chartData = ChartUtils.getChartData(
      iTime,
      oXAxisData,
      oYAxisData,
      dob
    );
    return chartData;
  };

  const fetchChartData = async (iTime = ITime.ONE_MONTH) => {
    const query = {
      startDate:
        iTime === ITime.ALL
          ? ''
          : GenerateUtil.getTimeBefore(
              iTime,
              iTime === ITime.SINCE_DOB && dob ? dob : new Date()
            ).toISOString(),
    };

    const requestParams = FilterUtils.cleanObject(query);

    try {
      setIsLoading(true);
      const data = await apiFunction(entityId as number, requestParams);
      // const fillMissingDays = ChartUtils.fillMissingDays(data);
      setChartData(data);
      const chartDataConvert = extractChartData(data, iTime);
      setChartDataConvert(chartDataConvert);
    } catch (error: any) {
      toast.error(error?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchChartData();
  }, []);

  const updateChartData = (cTime: ITime) => {
    if (cTime === ITime.ONE_WEEK || cTime === ITime.ONE_MONTH) {
      const chartDataUpdated = extractChartData(chartData, cTime);
      setChartDataConvert(chartDataUpdated);
    } else {
      fetchChartData(cTime);
    }
  };

  return { isLoading, updateChartData, chartDataConvert };
};
