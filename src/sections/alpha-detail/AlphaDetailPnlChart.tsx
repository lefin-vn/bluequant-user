'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { StorageUtils } from '@/utils/storage';
import { Box, Typography } from '@mui/material';
import { PnlChartInterface } from '@/dto/chart';
import { memo, useContext, useEffect, useState } from 'react';
import { ChartUtils } from '@/utils/chart';
import { useTranslations } from 'next-intl';
import { pnlAlphaDetailData } from '@/data/alpha-detail-data';
import { LineChart } from '@/components/chart/LineChart';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { BtnTime } from '@/components/button/BtnTime';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { listChartData, startTime } from '@/data/chartdata';
import dayjs from 'dayjs';
import { ServerSideContext } from '@/context/ServerSideContext';
import { GenerateUtil } from '@/utils/generate';
import axios from 'axios';
import { toast } from 'react-toastify';

type PnlChartProps = {
  isShowSinceDOB?: boolean;
  widthToggle?: number;
};

export function AlphaDetailPnlChartComponent({
  isShowSinceDOB = false,
  widthToggle,
}: PnlChartProps) {
  const t = useTranslations('index');
  const { alpha } = useContext(ServerSideContext);
  const [pnlData, setPnlData] = useState<any>([]);
  const [xData, setXData] = useState<string[]>([]);
  const [yData, setYData] = useState<string[]>([]);
  const maxPoints = 500; // Số lượng điểm muốn vẽ

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pnlPath = GenerateUtil.url(alpha?.pnlPath);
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
        setXData(downSampleData(oXAxisData, maxPoints));
        setYData(downSampleData(oYAxisData, maxPoints));
        setPnlData(convertList);
      } catch (err: any) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  // const originalChartData = StorageUtils.CSVContentToJSON(
  //   pnlAlphaDetailData
  // ) as PnlChartInterface[];
  // const oXAxisData = originalChartData.map((item) => item.timestamp);
  // const oYAxisData = originalChartData.map((item) => item.profit_and_loss);

  const updateChartData = (cTime: ITime) => {
    const oXAxisData = pnlData.map((item) => item?.timestamp);
    const oYAxisData = pnlData.map((item) => item?.profit_and_loss);
    const chartData = ChartUtils.getChartData(
      cTime,
      oXAxisData,
      oYAxisData,
      alpha?.dob
    );
    if (cTime === ITime.ALL || cTime === ITime.SINCE_DOB) {
      setXData(downSampleData(oXAxisData, maxPoints));
      setYData(downSampleData(oYAxisData, maxPoints));
    } else {
      setXData(chartData.xAxisData);
      setYData(chartData.yAxisData);
    }
  };

  const downSampleData = (data, maxPoints) => {
    const step = Math.ceil(data.length / maxPoints);
    return data.filter((_, index) => index % step === 0);
  };

  const PNLPrice = 20.5;
  console.log('render-chart-pnl', xData);

  return (
    <CardWhiteShadow>
      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#B1BCFF', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'title1Semi' as any}>{t('PNL')}</Typography>
        </AppGrid>
        <AppGrid xs={12} sm={4.5}>
          <BtnTime
            updateTime={(cTime) => updateChartData(cTime)}
            isShowSinceDOB={isShowSinceDOB}
            width={widthToggle || 300}
            defaultValue={ITime.ALL}
            isShowAll
          />
        </AppGrid>
      </AppGrid>
      <Box mt={{ xs: 3, sm: 4 }}>
        <Typography
          variant={'h4' as any}
          color={PNLPrice < 0 ? '#D2311B' : '#0F8A6F'}
        >
          {PNLPrice < 0 ? `-${Math.abs(PNLPrice)}%` : `+${Math.abs(PNLPrice)}%`}
        </Typography>
        <Typography mt={0.5}>{t('return_from_30_days')}</Typography>
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
          '& .apexcharts-toolbar': { display: 'none !important' },
        }}
      >
        <PnlChartTrading
          xAxisData={xData}
          yAxisData={yData}
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
          stokeWidth={4}
          DOB={alpha?.dob}
        />
      </Box>
    </CardWhiteShadow>
  );
}

export const AlphaDetailPnlChart = memo(AlphaDetailPnlChartComponent);
