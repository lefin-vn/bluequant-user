import { AppModal } from '@/components/modal/AppModal';
import { CloseSquareSvg } from '../svgs/CloseFilter';
import { IThemeCustom } from '@/sections/theme/theme';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { Box, Button, Stack, SxProps, Typography, styled } from '@mui/material';
import { AppSvgIcon } from '../icon/SvgIcon';
import { useTranslations } from 'next-intl';
import { IAlphaCardProps } from '../card/AlphaCard';
import { useEffect, useState } from 'react';

const CloseBtn = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  '& svg': {
    border: '1px solid #7F85964D',
    borderRadius: 8,
    marginRight: 8,
  } as SxProps,
}));

export function ModalReviewSelectAlpha({
  open,
  onClose,
  alphas = [],
  handleSaveChange,
}: {
  open: boolean;
  onClose?: any;
  alphas: AlphaPerformanceDto[];
  handleSaveChange: (alphas: AlphaPerformanceDto[]) => void;
}) {
  const [alphasChecked, setAlphasChecked] = useState(alphas);
  const t = useTranslations('index');

  const onSelect = (alpha: AlphaPerformanceDto, isChecked) => {
    isChecked
      ? setAlphasChecked((alphasChecked) => [...alphasChecked, alpha])
      : setAlphasChecked((alphasChecked) =>
          alphasChecked.filter((a) => a.alpha?.id !== alpha.alpha?.id)
        );
  };

  useEffect(() => {
    alphas && setAlphasChecked(alphas);
  }, [alphas, open]);

  return (
    <AppModal width={857} open={open} onClose={onClose}>
      <Stack justifyContent='space-between' alignItems='center'>
        <Typography>Total {alphas.length} alphas selected</Typography>
        <CloseBtn onClick={onClose}>
          <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
          {t('close')}
        </CloseBtn>
      </Stack>
      <Box mt={3}>
        <CardAlphaGridShare
          itemProps={{ xs: 12, sm: 4 }}
          alphas={alphas}
          alphaCardProps={{
            enableCheckBox: true,
            enableFollowHeart: false,
            showBtnBuy: false,
            onCheckSelect: onSelect,
            unCheckedRed: true,
          }}
          alphasChecked={alphasChecked}
          overflowLazyLoad
        />
      </Box>
      <Stack spacing={2} mt={3} justifyContent='end'>
        <Button
          variant='outlined'
          onClick={onClose}
          sx={{
            width: '15%',
          }}
        >
          {t('cancel')}
        </Button>
        <Button
          className='custom'
          variant='contained'
          sx={{
            width: '15%',
          }}
          onClick={() => {
            handleSaveChange(alphasChecked);
            onClose();
          }}
        >
          {t('save')}
        </Button>
      </Stack>
    </AppModal>
  );
}
