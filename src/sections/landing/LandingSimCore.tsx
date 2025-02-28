import { ChildPaddingContainer } from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import {
  Box,
  Stack,
  styled,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { ContainerDotted } from './Landing.style';
import { CardWhiteShadow } from '@/components/card/Card';
import { useTranslations } from 'next-intl';

const TitleCard = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.h5,
  textAlign: 'center',
}));

const ContentCard = styled(CardWhiteShadow)(({ theme }) => ({
  height: '100%',
  border: '2px solid #889fd2 ',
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
            <Stack gap={2} flexDirection={'column'}>
              <TitleCard>{t('simulation_system')}</TitleCard>
              {/* <ContainerDotted width={'100%'} height={'80px'}></ContainerDotted> */}
              <TextJustify variant='body1'>
                {t('simulation_system_paragraph')}
              </TextJustify>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard className='cm-hv-card'>
            <Stack gap={2} flexDirection={'column'}>
              <TitleCard>{t('production_system')}</TitleCard>
              <TextJustify variant='body1'>
                {t('production_system_paragraph')}
              </TextJustify>
            </Stack>
          </ContentCard>
        </AppGrid>
        <AppGrid xs={12} sm={4}>
          <ContentCard className='cm-hv-card'>
            <Stack gap={2} flexDirection={'column'}>
              <TitleCard>{t('dual_marketplace')}</TitleCard>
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
