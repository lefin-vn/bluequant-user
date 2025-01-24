import { CardWhiteShadow } from '@/components/card/Card';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormGroup } from '@/components/form/FormGroup';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useIntlRouter } from '@/navigation';
import {
  UpdateBotState,
  changeUpdateBotState,
  getBotTemporariesStart,
} from '@/redux/slices/bot-slice';
import { useAppDispatch } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { CompositionState, CompositionUtil } from '@/utils/composition';
import { GenerateUtil } from '@/utils/generate';
import { Box, Grid, Stack, SxProps, Typography, styled } from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { BotSetComposition } from '../create-bot/BotSetComposition';
import { UpdateBotSetCompositionFooter } from './UpdateBotSetCompositionFooter';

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
  const [stateComposition, setStateComposition] = useState<CompositionState[]>(
    []
  );
  const [isOverComposition, setIsOverComposition] = useState(false);
  const [algorithm, setAlgorithm] = useState(bot?.algorithmId || 0);
  const route = useIntlRouter();
  const dispatch = useAppDispatch();
  const recalculatePercentages = () => {
    const newComposition =
      CompositionUtil.recalculatePercentages(stateComposition);

    setStateComposition(newComposition);
    isOverComposition && setIsOverComposition(false);
  };

  const onConfirm = () => {
    if (!!algorithm) {
      handleUpdateBot(algorithm);
      return;
    }
    const totalValue = CompositionUtil.sumPercentages(stateComposition);
    if (totalValue !== 100) {
      setIsOverComposition(true);
      return;
    } else {
      handleUpdateBot(algorithm);
    }
  };

  const formik = useFormik<any>({
    initialValues: {
      name: '',
      description: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'bot_name')),
    }),
    onSubmit: onConfirm,
    validateOnBlur: false,
  });

  const handleCalculateEqual = () => {
    const newComposition = CompositionUtil.equalWeight(stateComposition);
    setStateComposition && setStateComposition(newComposition);
    isOverComposition && setIsOverComposition(false);
  };

  const handleUpdateBot = async (algorithmId) => {
    try {
      setIsLoading(true);
      const alphaIds = alphasChecked.map((i) => i.id);
      const compositions = stateComposition.map((i) => i.percent);
      let postData: any = {
        ...formik.values,
        alphaIds,
        compositions,
      };
      if (algorithmId) {
        postData = {
          ...postData,
          algorithmId,
        };
      }
      await botAuthRequest.submit(bot?.id, postData);
      toast.success(t('submit_success_val', { value: 'bot' }));
      route.push('/bot/' + bot?.slug + '_' + bot?.id);
      dispatch(changeUpdateBotState(UpdateBotState.UPDATE_LIST_ALPHAS));
      dispatch(getBotTemporariesStart());
    } catch (error: any) {
      toast.error(error?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (alphasChecked.length === 0) {
      setStateComposition([]);
      return;
    }
    const state = alphasChecked.map((item) => ({
      id: item.id as number,
      percent: 100 / alphasChecked.length,
    }));

    setStateComposition(state);
  }, [bot, alphasChecked]);

  return (
    <MainComponent sx={{ position: 'relative' }}>
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack flexDirection='column'>
            <Typography component='p' variant='h3'>
              {`${t('submit_bot')} - ${GenerateUtil.generateBotName(bot)}`}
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
              p: 1,
              mt: 4.25,
              [theme.breakpoints.down('sm')]: {
                padding: 0,
                background: 'unset',
                boxShadow: 'unset',
              },
            })}
          >
            <Box sx={{ py: 2, px: 3, pb: 0 }}>
              <Grid container spacing={2}>
                <FormGroup
                  formik={formik}
                  formFields={[
                    {
                      name: 'name',
                      label: t('name'),
                      gridItemProps: { xs: 12 },
                    },
                    {
                      name: 'description',
                      label: t('description'),
                      gridItemProps: { xs: 12 },
                      inputProps: {
                        multiline: true,
                        rows: 3,
                      },
                    },
                  ]}
                />
              </Grid>
            </Box>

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
        onCancel={handleCancel}
        onConfirm={() => formik.handleSubmit()}
        isOverComposition={isOverComposition}
        recalculatePercentages={recalculatePercentages}
        onCalculateEqual={handleCalculateEqual}
        algorithm={algorithm}
      />
    </MainComponent>
  );
};
