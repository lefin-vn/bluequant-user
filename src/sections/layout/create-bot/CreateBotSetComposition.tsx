import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { CompositionState, CompositionUtil } from '@/utils/composition';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Alert,
  Box,
  Button,
  Stack,
  styled,
  SxProps,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { BotSetComposition } from './BotSetComposition';
import { CardWhiteShadow } from '@/components/card/Card';

const MainComponent = styled('div')(({ theme }) => ({
  background: '#F4F4F4',
  minHeight: '100vh',
  position: 'relative',
}));

const MainContainer = styled(AppContainer)(({ theme }) => ({
  paddingTop: 80,
  paddingBottom: 160,
  [theme.breakpoints.down('sm')]: {
    paddingTop: 140,
  } as SxProps,
}));

type CreateBotSetCompositionProps = {
  handleCancel: () => void;
  handleUpdateState: () => void;
  alphasChecked: AlphaDto[];
  stateComposition: CompositionState[];
  setStateComposition: (state: CompositionState[]) => void;
};
export const CreateBotSetComposition = ({
  handleCancel,
  handleUpdateState,
  alphasChecked,
  stateComposition,
  setStateComposition,
}: CreateBotSetCompositionProps) => {
  const t = useTranslations('index');

  const [isOverComposition, setIsOverComposition] = useState(false);
  const [algorithm, setAlgorithm] = useState(1);

  const recalculatePercentages = () => {
    const newComposition =
      CompositionUtil.recalculatePercentages(stateComposition);

    setStateComposition(newComposition);
    isOverComposition && setIsOverComposition(false);
  };

  const confirmChangeComposition = () => {
    const totalValue = CompositionUtil.sumPercentages(stateComposition);
    if (totalValue !== 100) {
      setIsOverComposition(true);
      return;
    } else {
      handleUpdateState();
    }
  };

  const handleCalculateEqual = () => {
    const newComposition = CompositionUtil.equalWeight(stateComposition);
    setStateComposition && setStateComposition(newComposition);
    isOverComposition && setIsOverComposition(false);
  };
  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack sx={{ mb: 4.25 }} flexDirection={'column'}>
            <Typography component='p' variant='h3'>
              {t('create_bot')}
            </Typography>
            <Typography
              component='div'
              variant={'title1Medium' as any}
              sx={{ fontWeight: 400 }}
            >
              {t('setting_composition')}
            </Typography>
          </Stack>
          <CardWhiteShadow sx={{ marginBottom: 2.5, p: 2 }}>
            <BotSetComposition
              alphas={alphasChecked}
              stateComposition={stateComposition}
              setStateComposition={setStateComposition}
              algorithm={algorithm}
              setAlgorithm={setAlgorithm}
            />
          </CardWhiteShadow>
          <Stack
            justifyContent='space-around'
            alignItems='center'
            spacing={2}
            sx={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              width: '100vw',
              background: '#ffffff',
              height: 60,
            }}
          >
            <Stack spacing={2}>
              <Button
                variant='contained'
                className='custom'
                onClick={handleCalculateEqual}
              >
                {t('equal_weight')}
              </Button>
              <Button
                variant='contained'
                color='secondary'
                onClick={recalculatePercentages}
              >
                {t('priority')}
              </Button>
            </Stack>
            <Stack spacing={2}>
              <Button
                variant='text'
                color='primary'
                className='custom'
                sx={{
                  width: '150px',
                }}
                onClick={handleCancel}
              >
                {t('back')}
              </Button>
              {isOverComposition && (
                <Alert
                  variant='filled'
                  severity='error'
                  sx={{ mt: 2, padding: '0 20px' }}
                >
                  {t('total_composition_over_val', { value: '100%' })}
                </Alert>
              )}
              <Button
                className='custom'
                variant='contained'
                sx={{
                  width: '150px',
                }}
                onClick={confirmChangeComposition}
              >
                {t('next')}
              </Button>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </MainContainer>
    </MainComponent>
  );
};
