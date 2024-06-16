import { AppModal } from '@/components/modal/AppModal';
import { CloseSquareSvg } from '../svgs/CloseFilter';
import { IThemeCustom } from '@/sections/theme/theme';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { Box, Button, Stack, SxProps, Typography, styled } from '@mui/material';
import { AppSvgIcon } from '../icon/SvgIcon';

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
  alphas,
}: {
  open: boolean;
  onClose?: any;
  alphas: AlphaPerformanceDto[];
}) {
  return (
    <AppModal width={857} open={open} onClose={onClose}>
      <Stack justifyContent='space-between' alignItems='center'>
        <Typography>Total 46 alphas selected</Typography>
        <CloseBtn onClick={onClose}>
          <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
          Close
        </CloseBtn>
      </Stack>
      <Box mt={3}>
        <CardAlphaGridShare
          itemProps={{ xs: 12, sm: 4 }}
          alphas={alphas?.slice(0, 5)}
          alphaCardProps={{
            enableCheckBox: true,
            isChecked: true,
            enableFollowHeart: false,
            showBtnBuy: false,
          }}
        />
      </Box>
    </AppModal>
  );
}
