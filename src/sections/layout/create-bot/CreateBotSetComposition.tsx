import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { CompositionState, CompositionUtil } from '@/utils/composition';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Alert,
  Button,
  Stack,
  styled,
  SxProps,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { BotSetComposition } from './BotSetComposition';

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
};
export const CreateBotSetComposition = ({
  handleCancel,
  handleUpdateState,
  alphasChecked,
}: CreateBotSetCompositionProps) => {
  const t = useTranslations('index');
  const defaultStateComposition: CompositionState[] = alphasChecked.map(
    (item) => ({ id: item.id as number, percent: 100 / alphasChecked.length })
  );
  const [stateComposition, setStateComposition] = useState<CompositionState[]>(
    defaultStateComposition
  );
  const [isOverComposition, setIsOverComposition] = useState(false);

  const recalculatePercentages = () => {
    const newComposition =
      CompositionUtil.recalculatePercentages(stateComposition);

    setStateComposition(newComposition);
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
  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack alignItems='center' spacing={3} sx={{ mb: 2 }}>
            <ArrowBackIcon className='hv' onClick={handleCancel} />
            <Typography component='div' variant='h3'>
              {t('setting_composition')}
            </Typography>
          </Stack>
          <BotSetComposition
            alphas={alphasChecked}
            stateComposition={stateComposition}
            setStateComposition={setStateComposition}
          />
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
                color='secondary'
                onClick={recalculatePercentages}
              >
                {t('priority')}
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
