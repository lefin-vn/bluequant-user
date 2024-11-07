'use client';

import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';
import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import { botStatisticData } from '@/data/bot-detail-data';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { ChartUtils } from '@/utils/chart';
import { GenerateUtil } from '@/utils/generate';
import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import axios from 'axios';
import dayjs from 'dayjs';
import { useTranslations } from 'next-intl';
import React, { useContext, useEffect, useState } from 'react';

type PnlChartProps = {
  isShowSinceDOB?: boolean;
  widthToggle?: number;
  id?: number;
};
export const BotDetailPnlChartComponent = ({
  isShowSinceDOB = false,
  widthToggle,
  id,
}: PnlChartProps) => {
  const t = useTranslations('index');
  const { bot } = useContext(ServerSideContext);
  const [pnlData, setPnlData] = useState<any>([]);
  const [xData, setXData] = useState<string[]>([]);
  const [yData, setYData] = useState<string[]>([]);
  const maxPoints = 500; // Số lượng điểm muốn vẽ

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pnlPath = GenerateUtil.url(bot?.pnlPath);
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
            if (timestamp == 'Invalid Date') return;
            const profit_and_loss = listItem[listItem.length - 1];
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

  const updateChartData = (cTime: ITime) => {
    const oXAxisData = pnlData.map((item) => item?.timestamp);
    const oYAxisData = pnlData.map((item) => item?.profit_and_loss);
    const chartData = ChartUtils.getChartData(
      cTime,
      oXAxisData,
      oYAxisData,
      bot?.dob
    );
    if (cTime === ITime.ALL || cTime === ITime.SINCE_DOB) {
      setXData(downSampleData(chartData.xAxisData, maxPoints));
      setYData(downSampleData(chartData.yAxisData, maxPoints));
    } else {
      setXData(chartData.xAxisData);
      setYData(chartData.yAxisData);
    }
  };

  const downSampleData = (data, maxPoints) => {
    const step = Math.ceil(data.length / maxPoints);
    return data.filter((_, index) => index % step === 0);
  };

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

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
            defaultValue={ITime.ALL}
            updateTime={(cTime) => updateChartData(cTime)}
            isShowSinceDOB={isShowSinceDOB}
            isShowAll
            width={widthToggle || 300}
          />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: isSmDown ? 3 : 4 }}>
        <ValueDirectionChartShare percentage={botStatisticData.rOneMonth} />
        <Typography>{t('return_from_30_days')}</Typography>
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
          '& .apexcharts-toolbar': { display: 'none !important' },
          marginLeft: isSmDown ? '-8px' : '',
        }}
      >
        <PnlChartTrading
          xAxisData={xData}
          yAxisData={yData}
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
          stokeWidth={4}
          DOB={new Date('2024-09-20T07:00:00Z')}
          isMmmDd={xData?.length < 365}
        />
      </Box>
    </CardWhiteShadow>
  );
};

export const BotDetailPnlChart = React.memo(BotDetailPnlChartComponent);
