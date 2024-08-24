import { AppGrid } from '@/components/Grid';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { FormatUtil } from '@/utils/format';
import { useTranslations } from 'next-intl';
import { AlphaValueDesText, AlphaValueText } from './style';

export const AlphaBodyStatisticInfo = ({
  alphaPerformance,
  isRedMode,
}: {
  alphaPerformance?: AlphaPerformanceDto;
  isRedMode?: boolean;
}) => {
  const t = useTranslations('index');
  return (
    <AppGrid mt={2} mb={1} container>
      <AppGrid xs={6}>
        <AlphaValueText className={isRedMode ? 'red' : 'green'} component='div'>
          {alphaPerformance?.rOneYear}%
        </AlphaValueText>
        <AlphaValueDesText component='label'>
          {t('monthly_returns')}
        </AlphaValueDesText>
      </AppGrid>
      <AppGrid xs={6}>
        <AlphaValueText component='div'>
          {FormatUtil.formatCurrency(alphaPerformance?.currentAum)} USDT
        </AlphaValueText>
        <AlphaValueDesText component='label'>
          {t('estimated_monthly_earnings')}
        </AlphaValueDesText>
      </AppGrid>
    </AppGrid>
  );
};
