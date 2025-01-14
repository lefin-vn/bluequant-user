import { BtnTime } from '@/components/button/BtnTime';
import { CardTopItem } from '@/components/card/Card';
import { LineChart } from '@/components/chart/LineChart';
import { LoadingChart } from '@/components/chart/loadingChart';
import { AppGrid } from '@/components/Grid';
import { useFetchChartData } from '@/hooks/fetch/use-fetch-chart-data';
import { userRequest } from '@/request/user.request';
import { ChartUtils } from '@/utils/chart';
import { NumUtil } from '@/utils/number';
import { Box, Stack, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { ValueBalanceCurrency } from '../value-direction/ValueBalanceCurrency';
import { botCompositionDailyRequest } from '@/request/bot-composition-daily.request';

export const ProfileAlphaAumChart = ({ userInfo }) => {
  const t = useTranslations('index');

  const { isLoading, chartDataConvert, updateChartData } = useFetchChartData({
    entityId: userInfo.id,
    apiFunction: botCompositionDailyRequest.getAlphasAumHistories,
  });

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  console.log('chartDataConvert', chartDataConvert);
  return (
    <CardTopItem sx={{ p: isSmDown ? 2 : 3, position: 'relative' }}>
      <LoadingChart isLoading={isLoading} />
      <Stack
        direction='column'
        spacing={isSmDown ? 3 : 4}
        sx={{
          opacity: isLoading ? 0.2 : 1,
        }}
      >
        <AppGrid container>
          <AppGrid
            xs={0.2}
            sx={{ background: '#B1BCFF', borderRadius: 1 }}
          ></AppGrid>
          <AppGrid xs={11.8} sm={3.5} sx={{ pl: 2 }}>
            <Typography variant={'title1Semi' as any}>
              {t('alpha_aum')}
            </Typography>
          </AppGrid>
          <AppGrid xs={12} sm={8}>
            <BtnTime
              updateTime={(cTime) => updateChartData(cTime)}
              isShowOneWeek
              isShowOneYear
              isShowAll
              width={800}
            />
          </AppGrid>
        </AppGrid>
        <AppGrid justifyContent='space-between' container rowGap={3}>
          <AppGrid xs={12} sm={6}>
            <Stack direction='column'>
              <Typography variant={'body' as any}>{t('total_aum')}</Typography>

              <ValueBalanceCurrency
                value={chartDataConvert?.yAxisData.reduce(
                  (a, b) => NumUtil.add(a, b || 0),
                  0
                )}
              />

              {/* <ValueDirectionMonthLabelShare
                percentage={statisticData?.pMonthAum}
            /> */}
            </Stack>
          </AppGrid>
          <AppGrid xs={12} sm={6}>
            {/* <Stack direction='column'>
              <Typography variant={'body' as any}>{t('returns')}</Typography>
              <ValueDirectionChartShare
                percentage={statistic?.rOneMonth || 0}
            />
            <ValueDirectionMonthLabelShare
                percentage={statisticData.pMonthReturn}
            />
            </Stack> */}
          </AppGrid>
        </AppGrid>

        <Box
          sx={{
            minHeight: 400,
            '& .apexcharts-toolbar': { display: 'none !important' },
          }}
        >
          <LineChart
            xAxisData={chartDataConvert?.xAxisData || []}
            yAxisData={chartDataConvert?.yAxisData || []}
            lineColor={ChartUtils.pnlChartLineColor(false)}
            isShowNoData
            isMmmDd
          />
        </Box>
      </Stack>
    </CardTopItem>
  );
};
