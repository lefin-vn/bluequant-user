import { AppGrid } from '@/components/Grid';
import { AlphaStatisticDto } from '@/dto/alpha-dto/alpha-dto';
import { FormatUtil } from '@/utils/format';
import { useTranslations } from 'next-intl';
import { AlphaValueDesText, AlphaValueText } from './style';
import { Stack } from '@mui/material';
import { AppTooltip } from '@/components/tooltip/AppTooltip';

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
        <AlphaValueText className={isRedMode ? 'red' : 'green'} component='div'>
          {`${FormatUtil.formatCurrency(alphaStatistic?.rOneYear?.toFixed(2))} %`}
        </AlphaValueText>
        <AlphaValueDesText component='label'>
          {t('monthly_returns')}
        </AlphaValueDesText>
      </AppGrid>
      <AppGrid xs={6}>
        <AppTooltip
          title={`${FormatUtil.formatCurrency(alphaStatistic) || 0} USDT`}
          arrow
          className='primary'
        >
          <Stack>
            <AlphaValueText component='div' className='ellipsis'>
              {FormatUtil.formatCurrency(
                alphaStatistic?.currentAum?.toFixed(2),
                0
              )}
            </AlphaValueText>
            <AlphaValueText
              component='div'
              style={{
                color: 'rgb(0 0 0 / 77%)',
                fontWeight: 'bold',
                marginLeft: '5px',
              }}
            >
              $
            </AlphaValueText>
          </Stack>
        </AppTooltip>

        <AlphaValueDesText component='label'>
          {t('current_aum')}
        </AlphaValueDesText>
      </AppGrid>
    </AppGrid>
  );
};
