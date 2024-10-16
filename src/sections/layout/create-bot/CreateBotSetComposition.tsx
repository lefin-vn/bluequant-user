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
    paddingTop: 30,
  } as SxProps,
}));

const MainFooter = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  position: 'fixed',
  bottom: 0,
  left: 0,
  backgroundColor: '#FFFFFF',
  height: 60,
  paddingLeft: 60,
  paddingRight: 60,
  width: '100%',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    height: 'auto',
    padding: 16,
  },
}));

type CreateBotSetCompositionProps = {
  handleCancel: () => void;
  handleUpdateState: (value?: any) => void;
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
      handleUpdateState(algorithm);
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
              {t('submit_bot')}
            </Typography>
            <Typography
              component='div'
              variant={'title1Medium' as any}
              sx={{ fontWeight: 400 }}
            >
              {t('setting_composition')}
            </Typography>
          </Stack>
          <CardWhiteShadow
            sx={(theme) => ({
              marginBottom: 2.5,
              p: 2,
              [theme.breakpoints.down('sm')]: {
                padding: 0,
                background: 'unset',
                boxShadow: 'unset',
              },
            })}
          >
            <BotSetComposition
              alphas={alphasChecked}
              stateComposition={stateComposition}
              setStateComposition={setStateComposition}
              algorithm={algorithm}
              setAlgorithm={setAlgorithm}
            />
          </CardWhiteShadow>
          <MainFooter>
            <ChildPaddingContainer width={'100%'}>
              <Stack
                justifyContent={'space-between'}
                flexDirection={{
                  xs: 'column',
                  sm: 'row',
                }}
                gap={2}
              >
                <Stack
                  gap={2}
                  width={'100%'}
                  justifyContent={{ xs: 'space-between', sm: 'start' }}
                >
                  <Button
                    variant='contained'
                    className='custom'
                    onClick={handleCalculateEqual}
                    sx={{ flex: '0 1 150px' }}
                  >
                    {t('equal_weight')}
                  </Button>
                  <Button
                    variant='contained'
                    color='secondary'
                    onClick={recalculatePercentages}
                    sx={{ flex: '0 1 150px' }}
                  >
                    {t('priority')}
                  </Button>
                </Stack>
                {isOverComposition && (
                  <Stack width={'100%'} justifyContent={'end'}>
                    <Alert
                      variant='filled'
                      severity='error'
                      sx={{
                        padding: '0 20px',
                        width: {
                          xs: '100%',
                          sm: 'fit-content',
                        },
                      }}
                    >
                      {t('total_composition_over_val', { value: '100%' })}
                    </Alert>
                  </Stack>
                )}
                <Stack
                  gap={2}
                  width={'100%'}
                  justifyContent={{ xs: 'space-between', sm: 'end' }}
                >
                  <Button
                    variant='outlined'
                    color='primary'
                    sx={{ flex: '0 1 150px' }}
                    onClick={handleCancel}
                  >
                    {t('back')}
                  </Button>
                  <Button
                    className='custom'
                    variant='contained'
                    sx={{
                      flex: '0 1 150px',
                    }}
                    onClick={confirmChangeComposition}
                  >
                    {`${t('run_backtest')}`}
                  </Button>
                </Stack>
              </Stack>
            </ChildPaddingContainer>
          </MainFooter>
        </ChildPaddingContainer>
      </MainContainer>
    </MainComponent>
  );
};
