import { AppGrid } from '@/components/Grid';
import { AlphaStatisticDto } from '@/dto/alpha-dto/alpha-dto';
import { FormatUtil } from '@/utils/format';
import { useTranslations } from 'next-intl';
import { AlphaValueDesText, AlphaValueText } from './style';
import { Stack } from '@mui/material';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { PercentageChangeDisplay } from '@/common/PercentageChangeDisplay';

export const AlphaBodyStatisticInfo = ({
  alphaStatistic,
  isRedMode,
}: {
  alphaStatistic?: AlphaStatisticDto;
  isRedMode?: boolean;
}) => {
  const t = useTranslations('index');
  return (
    <AppGrid mt={2} mb={1} container>
      <AppGrid xs={6}>
        <PercentageChangeDisplay
          percentage={alphaStatistic?.annualizedReturn as number}
          variant='h6'
        />
        <AlphaValueDesText component='label'>
          {t('annual_returns')}
        </AlphaValueDesText>
      </AppGrid>
      <AppGrid xs={6}>
        <AppTooltip
          title={`${FormatUtil.formatCurrency(alphaStatistic?.aum, 0)} USDT`}
          arrow
          className='primary'
        >
          <Stack>
            <AlphaValueText component='div' className='ellipsis'>
              {FormatUtil.formatShortCurrency(alphaStatistic?.aum, 0, 2)}
            </AlphaValueText>
            {/* <AlphaValueText
              component='div'
              style={{
                color: 'rgb(0 0 0 / 77%)',
                fontWeight: 'bold',
                marginLeft: '5px',
              }}
            >
              $
            </AlphaValueText> */}
          </Stack>
        </AppTooltip>

        <AlphaValueDesText component='label'>
          {t('current_aum')}
        </AlphaValueDesText>
      </AppGrid>
    </AppGrid>
  );
};
