import { AppModal } from '@/components/modal/AppModal';
import { BotCompositions, BotDto } from '@/dto/bot-dto/bot-dto';
import { BotSetComposition } from '@/sections/layout/create-bot/BotSetComposition';
import { IThemeCustom } from '@/sections/theme/theme';
import { CompositionState, CompositionUtil } from '@/utils/composition';
import {
  Alert,
  Box,
  Button,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { AppSvgIcon } from '../icon/SvgIcon';
import { CloseSquareSvg } from '../svgs/CloseFilter';

const CloseBtn = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  '& svg': {
    border: '1px solid #7F85964D',
    borderRadius: 8,
    marginRight: 8,
  } as SxProps,
}));

const BoxNav = styled(Stack)(({ theme }) => ({
  backgroundColor: '#ffffff',
  padding: '0px 24px',
  alignItems: 'center',
  zIndex: 1,
}));

export function ModalSetBotComposition({
  open,
  onClose,
  botCompositions = [],
  bot,
}: {
  open: boolean;
  onClose?: any;
  botCompositions: BotCompositions[];
  bot?: BotDto;
}) {
  const t = useTranslations('index');
  const defaultComposition = botCompositions.map((item) => ({
    id: item?.alphaId,
    percent: item?.value || 0,
  }));
  const [stateComposition, setStateComposition] =
    useState<CompositionState[]>(defaultComposition);
  const [isOverComposition, setIsOverComposition] = useState(false);
  const [algorithm, setAlgorithm] = useState(bot?.algorithmId || 0);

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
      onClose();
    }
  };

  useEffect(() => {
    open && setStateComposition(defaultComposition);
    isOverComposition && setIsOverComposition(false);
  }, [open]);

  return (
    <AppModal
      width={857}
      open={open}
      onClose={onClose}
      sx={{ padding: 0, overflow: 'auto' }}
    >
      <Box>
        <BoxNav
          paddingTop='8px !important'
          justifyContent={'space-between'}
          top={0}
        >
          <Typography>
            {t('total_alphas_val', { value: botCompositions?.length })}
          </Typography>
          <CloseBtn onClick={onClose}>
            <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
            {t('close')}
          </CloseBtn>
        </BoxNav>
        <Box className='main-modal-content'>
          <BotSetComposition
            alphas={botCompositions.map((item) => item.alpha)}
            stateComposition={stateComposition}
            setStateComposition={setStateComposition}
            setAlgorithm={setAlgorithm}
            algorithm={algorithm}
          />
        </Box>

        <BoxNav height={64} bottom={0} justifyContent='space-between'>
          <Stack spacing={2}>
            <Button
              variant='contained'
              className='custom'
              onClick={recalculatePercentages}
            >
              {t('priority')}
            </Button>
          </Stack>
          <Stack spacing={2}>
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
              variant='outlined'
              onClick={onClose}
              sx={{
                width: '80px',
              }}
            >
              {t('cancel')}
            </Button>
            <Button
              className='custom'
              variant='contained'
              sx={{
                width: '80px',
              }}
              onClick={confirmChangeComposition}
            >
              {t('save')}
            </Button>
          </Stack>
        </BoxNav>
      </Box>
    </AppModal>
  );
}
