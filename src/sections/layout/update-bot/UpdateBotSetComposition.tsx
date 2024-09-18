import { CardWhiteShadow } from '@/components/card/Card';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { LivePnlChart } from '@/components/chart/LivePnlChart';
import { AppGrid } from '@/components/Grid';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { changeUpdateBotState, UpdateBotState } from '@/redux/slices/bot-slice';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { BotDetailStats } from '@/sections/bot-detail/BotDetailStats';
import { CompositionState, CompositionUtil } from '@/utils/composition';
import { GenerateUtil } from '@/utils/generate';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Box, Stack, styled, SxProps, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { BotSetComposition } from '../create-bot/BotSetComposition';
import { UpdateBotSetCompositionFooter } from './UpdateBotSetCompositionFooter';
import { BackTestChart } from '@/components/chart/BackTestChart';
import { useIntlRouter } from '@/navigation';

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
type UpdateBotSetCompositionProps = {
  alphasChecked: AlphaDto[];
  handleUpdateState: (state: UpdateBotState) => void;
  handleCancel: () => void;
  bot?: BotDto;
  setBot?: (bot: BotDto) => void;
  isLoading?: boolean;
  setIsLoading: (isLoading: boolean) => void;
};
export const UpdateBotSetComposition = ({
  alphasChecked,
  handleUpdateState,
  handleCancel,
  bot,
  setBot,
  setIsLoading,
}: UpdateBotSetCompositionProps) => {
  const t = useTranslations('index');
  const defaultStateComposition: CompositionState[] = alphasChecked.map(
    (item) => ({ id: item.id as number, percent: 100 / alphasChecked.length })
  );
  const [stateComposition, setStateComposition] = useState<CompositionState[]>(
    defaultStateComposition
  );
  const [isOverComposition, setIsOverComposition] = useState(false);
  const [isShowChart, setIsShowChart] = useState(false);
  const [algorithm, setAlgorithm] = useState(bot?.algorithmId || 0);
  const route = useIntlRouter();
  const dispatch = useAppDispatch();
  const recalculatePercentages = () => {
    const newComposition =
      CompositionUtil.recalculatePercentages(stateComposition);

    setStateComposition(newComposition);
    isOverComposition && setIsOverComposition(false);
  };

  const handleRunBacktest = () => {
    setIsLoading && setIsLoading(true);
    setTimeout(() => {
      setIsLoading && setIsLoading(false);
      setIsShowChart(true);
    }, 1500);
  };
  const onConfirm = () => {
    const totalValue = CompositionUtil.sumPercentages(stateComposition);
    if (totalValue !== 100) {
      setIsOverComposition(true);
      return;
    } else {
      handleUpdateBot();
    }
  };

  const handleCalculateEqual = () => {
    const newComposition = CompositionUtil.equalWeight(stateComposition);
    setStateComposition && setStateComposition(newComposition);
    isOverComposition && setIsOverComposition(false);
  };

  const handleUpdateBot = async () => {
    try {
      setIsLoading(true);
      const alphaIds = alphasChecked.map((i) => i.id);
      const compositions = stateComposition.map((i) => i.percent);
      const postData = {
        ...bot,
        algorithmId: algorithm,
        alphaIds,
        compositions,
      };
      await botAuthRequest.update(bot?.id, postData);
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'temporary_bot'));
      route.push('/bot/' + bot?.slug + '_' + bot?.id);
      dispatch(changeUpdateBotState(UpdateBotState.UPDATE_LIST_ALPHAS));
      setIsLoading(false);
    } catch (error: any) {
      setIsLoading(false);
      toast.error(error.data.message);
    }
  };

  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack flexDirection='column'>
            <Typography component='p' variant='h3'>
              {t('edit_bot')}
            </Typography>
            <Typography
              component='div'
              variant={'title1Medium' as any}
              sx={{ fontWeight: 400 }}
            >
              {t('setting_composition')}
            </Typography>
          </Stack>
          <CardWhiteShadow sx={{ marginBottom: 2.5, p: 1, mt: 4.25 }}>
            {isShowChart && (
              <Box>
                <Typography sx={{ marginY: 1, marginX: 3 }} component={'p'}>
                  Backtest
                </Typography>
                <AppGrid container spacing={2} sx={{ marginX: 2 }}>
                  <AppGrid xs={12} sm={8}>
                    <BackTestChart />
                  </AppGrid>
                  <AppGrid xs={12} sm={4}>
                    <BotDetailStats />
                  </AppGrid>
                </AppGrid>
              </Box>
            )}
            <Box>
              <BotSetComposition
                alphas={alphasChecked}
                stateComposition={stateComposition}
                setStateComposition={setStateComposition}
                algorithm={algorithm}
                setAlgorithm={setAlgorithm}
              />
            </Box>
          </CardWhiteShadow>
        </ChildPaddingContainer>
      </MainContainer>
      <UpdateBotSetCompositionFooter
        onRunBacktest={handleRunBacktest}
        onCancel={handleCancel}
        onConfirm={onConfirm}
        isOverComposition={isOverComposition}
        recalculatePercentages={recalculatePercentages}
        disabledConfirm={!isShowChart}
        onCalculateEqual={handleCalculateEqual}
      />
    </MainComponent>
  );
};
