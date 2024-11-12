'use client';

import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';
import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { AppGrid } from '@/components/Grid';
import { botStatisticData } from '@/data/bot-detail-data';
import { listChartData, startTime } from '@/data/chartdata';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { ChartUtils } from '@/utils/chart';
import { GenerateUtil } from '@/utils/generate';
import { Box, Skeleton, Typography } from '@mui/material';
import axios from 'axios';
import dayjs from 'dayjs';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

export const UserPnlChart = ({ dataFilePath }: { dataFilePath?: string }) => {
  const t = useTranslations('index');
  const [isLoading, setIsLoading] = useState(false);
  const [pnlData, setPnlData] = useState<any>([]);
  const [xData, setXData] = useState<string[]>([]);
  const [yData, setYData] = useState<string[]>([]);

  const maxPoints = 100;
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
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

        const oXAxisData = convertList.map((item) => item.timestamp);
        const oYAxisData = convertList.map((item) => item.profit_and_loss);
        setXData(oXAxisData?.slice(-30));
        setYData(oYAxisData?.slice(-30));
        setPnlData(convertList);
      } catch (err: any) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);
  const downSampleData = (data, maxPoints) => {
    const step = Math.ceil(data.length / maxPoints);
    return data.filter((_, index) => index % step === 0);
  };
  const updateChartData = (cTime: ITime) => {
    const oXAxisData = pnlData.map((item) => item?.timestamp);
    const oYAxisData = pnlData.map((item) => item?.profit_and_loss);
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);

    if (cTime === ITime.SINCE_TRADING) {
      setXData(downSampleData(chartData.xAxisData, maxPoints));
      setYData(downSampleData(chartData.yAxisData, maxPoints));
    } else {
      setXData(chartData.xAxisData);
      setYData(chartData.yAxisData);
    }
  };
  return (
    <CardWhiteShadow mt={2}>
      <AppGrid container spacing={2}>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#B1BCFF', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'body' as any}>{t('PNL')}</Typography>
        </AppGrid>
        <AppGrid sm={12}>
          <BtnTime
            updateTime={(cTime) => updateChartData(cTime)}
            isShowSinceDOB={false}
            isShowSinceTrading
            width={0}
            defaultValue={ITime.ONE_MONTH}
          />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: 2 }}>
        <ValueDirectionChartShare percentage={botStatisticData.rOneMonth} />
        <Typography variant={'body' as any}>
          {t('return_from_trading')}
        </Typography>
      </Box>
      {isLoading ? (
        <Skeleton variant='rectangular' width='100%' height={400} />
      ) : (
        <Box
          sx={{
            mt: 2,
            minHeight: 400,
            '& .apexcharts-toolbar': { display: 'none !important' },
          }}
        >
          <PnlChartTrading
            xAxisData={xData || []}
            yAxisData={yData || []}
            lineColor={ChartUtils.pnlChartLineColor(false)}
            isShowNoData
            stokeWidth={4}
            DOB={new Date('2024-09-20T07:00:00Z')}
          />
        </Box>
      )}
    </CardWhiteShadow>
  );
};
