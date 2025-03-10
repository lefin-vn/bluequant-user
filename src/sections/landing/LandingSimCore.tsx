import { CardWhiteShadow } from '@/components/card/Card';
import { ChildPaddingContainer } from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import GppGoodIcon from '@mui/icons-material/GppGood';
import QueryStatsOutlinedIcon from '@mui/icons-material/QueryStatsOutlined';
import { Stack, styled, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const TitleCard = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.h5,
  textAlign: 'center',
  display: 'flex',
  alignItems: 'center',
}));

const ContentCard = styled(CardWhiteShadow)(({ theme }) => ({
  height: '100%',
  border: '2px solid #889fd2 ',
  boxShadow: 'rgba(0, 0, 0, 0.26) 0px 4px 12px',
}));
const TextJustify = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.body1,
  textAlign: 'justify',
}));
export const LandingSimCore = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const t = useTranslations('index');

  return (
    <ChildPaddingContainer>
      <AppGrid container spacing={isSmDown ? 3 : 5} pt={3} pb={15}>
        <AppGrid xs={12} sm={4}>
          <ContentCard className='cm-hv-card'>
            <Stack gap={2} flexDirection={'column'} alignItems={'center'}>
              <TitleCard>
                {t('simulation_system')}
                <QueryStatsOutlinedIcon
                  color='primary'
                  sx={{ marginLeft: 1, fontSize: '28px' }}
                />
              </TitleCard>

              {/* <ContainerDotted width={'100%'} height={'80px'}></ContainerDotted> */}
              <TextJustify variant='body1'>
                {t('simulation_system_paragraph')}
              </TextJustify>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard className='cm-hv-card'>
            <Stack gap={2} flexDirection={'column'} alignItems={'center'}>
              <TitleCard>
                {t('production_system')}
                <GppGoodIcon
                  color='primary'
                  sx={{ marginLeft: 1, fontSize: '28px' }}
                />
              </TitleCard>
              <TextJustify variant='body1'>
                {t('production_system_paragraph')}
              </TextJustify>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard className='cm-hv-card'>
            <Stack gap={2} flexDirection={'column'} alignItems={'center'}>
              <TitleCard>
                {t('dual_marketplace')}
                <TrendingUpIcon
                  color='primary'
                  sx={{ marginLeft: 1, fontSize: '28px' }}
                />
              </TitleCard>
              <TextJustify variant='body1'>
                {t('dual_marketplace_paragraph')}
              </TextJustify>
            </Stack>
          </ContentCard>
        </AppGrid>
      </AppGrid>
    </ChildPaddingContainer>
  );
};
