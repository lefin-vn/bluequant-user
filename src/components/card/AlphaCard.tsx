'use client';

import { NavigationLink } from '@/components/NavigationLink';
import { CardWhiteShadow } from '@/components/card/Card';
import {
  AlphaDto,
  AlphaPerformanceDto,
  GetAlphaListDto,
} from '@/dto/alpha-dto/alpha-dto';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { getAllAlphaStart, getAlphaSlice } from '@/redux/slices/alpha-slice';
import {
  ModalLayout,
  SnackBarMessage,
  setModalFullLayout,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { alphaAuthRequest } from '@/request/alpha.request';
import { IThemeCustom } from '@/sections/theme/theme';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import {
  Avatar,
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useCallback, useState } from 'react';
import { AppGrid } from '../Grid';
import { AlphaPnlChart } from '../chart/AlphaPnlChart';
import { AppSvgIcon } from '../icon/SvgIcon';
import { AppCheckbox } from '../input/Checkbox';
import { HeartBorderSvg } from '../svgs/HeartBorder';
import { HeartFillSvg } from '../svgs/HeartFill';

const StyleAlphaCard = styled(CardWhiteShadow)(({ theme }) => ({
  background: '#ffffff',
  borderRadius: 12,
  boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
  height: '100%',
})) as typeof Box;

const AlphaNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  maxWidth: 150,
})) as typeof Typography;

const CreatorNameTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const AlphaValueTypography = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Semi,
  letterSpacing: '-0.5px',
  color: (theme as IThemeCustom).palette.body,
  '&.green': {
    color: (theme as IThemeCustom).palette.green,
  },
  '&.red': {
    color: (theme as IThemeCustom).palette.error.main,
  },
})) as typeof Typography;

const AlphaValueDesTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: 10,
  color: (theme as IThemeCustom).palette.neutral[400],
  display: 'block',
})) as typeof Typography;

const CustomTooltip = ({ title, children }) => (
  <Tooltip
    title={title}
    arrow
    componentsProps={{
      tooltip: {
        sx: {
          backgroundColor: '#66aee3',
          color: 'white',
        },
      },
      arrow: {
        sx: {
          color: '#66aee3',
        },
      },
    }}
  >
    {children}
  </Tooltip>
);

const AlphaInfo = ({ alpha, myProfile }: { alpha?: AlphaDto; myProfile }) => {
  const [creator, setCreator] = useState<UserDto>();

  // const getCreator = async (creatorId: number) => {
  //   const user = await userRequest.getInfoById(creatorId);
  //   setCreator(user);
  // };

  // useEffect(() => {
  //   console.log('alpha?.creatorId: ', alpha?.creatorId);
  //   if (alpha?.creatorId) {
  //     getCreator(alpha.creatorId);
  //   }
  // }, [alpha?.creatorId]);

  return (
    <Stack alignItems='center' spacing={1}>
      <Avatar
        src={GenerateUtil.url(alpha?.avatar) || Constants.defaultAlphaImage}
        sx={{
          width: 38,
          height: 38,
        }}
        alt='robot avatar'
      />
      <Box>
        <NavigationLink
          href={`/alpha/${alpha?.slug}_${alpha?.id}`}
          style={{ textDecoration: 'none' }}
        >
          <AlphaNameTypography
            title={alpha?.name}
            className='ellipsis'
            component='h2'
          >
            {alpha?.name || 'Alpha name'}
          </AlphaNameTypography>
        </NavigationLink>
        {alpha?.owner === null ? (
          <Stack>
            <CreatorNameTypography component='h3' sx={{ marginRight: '6px' }}>
              {creator?.name || alpha?.creator?.name || ''}
            </CreatorNameTypography>
            {HelperUtil.isCreatorByYou(myProfile?.id, alpha?.creator?.id) && (
              <CustomTooltip title='Created by you'>
                <IconButton sx={{ padding: 0 }}>
                  <ManageAccountsIcon
                    sx={{
                      color: '#66aee3',
                      fontSize: '15px',
                    }}
                  />
                </IconButton>
              </CustomTooltip>
            )}
          </Stack>
        ) : (
          <CreatorNameTypography component='h3'>
            {alpha?.owner?.name || alpha?.creator?.name || ''}
          </CreatorNameTypography>
        )}
      </Box>
    </Stack>
  );
};

export interface IAlphaCardProps {
  enableCheckBox?: boolean;
  enableFollowHeart?: boolean;
  isChecked?: boolean;
  showBtnBuy?: boolean;
  haveOwned?: boolean;
  haveCreated?: boolean;
  isOnProfile?: boolean;
  unCheckedRed?: boolean;
  alphaPerformance?: AlphaPerformanceDto;
  alpha: AlphaDto;
  openModalBuyAlpha?: () => void;
  handleBuyAlpha?: (alpha: AlphaDto) => void;
  onCheckSelect?: (alphas: AlphaDto, checked: boolean) => void;
}

const paramsDefault: GetAlphaListDto = {
  page: 0,
  take: 12,
  orderBy: GetAlphaPStatisticsSort.topReturns as any,
  sortBy: Sort.DESC,
};

function AlphaCardComponent({
  alphaPerformance,
  alpha,
  enableCheckBox = false,
  enableFollowHeart = true,
  showBtnBuy = true,
  isChecked = false,
  haveOwned = false,
  haveCreated = false,
  isOnProfile = false,
  unCheckedRed = false,
  openModalBuyAlpha = () => {},
  handleBuyAlpha = (alpha: AlphaDto) => {},
  onCheckSelect = () => {},
}: IAlphaCardProps) {
  const isRedMode = (alphaPerformance?.rOneYear as number) < 0;
  const t = useTranslations('index');
  const { checkLogin } = useVerifyLogin();
  const { myProfile } = useAppSelector(getUserSlice);
  const { wallet } = useAppSelector(getWalletSlice);
  const { paramsGetAlphaMarketplace } = useAppSelector(getAlphaSlice);
  const dispatch = useAppDispatch();
  const buyAlpha = () => {
    handleBuyAlpha(alpha);
    openModalBuyAlpha();
  };
  const TitleStatusTooltip = (status) => {
    switch (status) {
      case AlphaStatus.PENDING:
        return t('alpha_is_awaiting_approval');
      case AlphaStatus.REJECT:
        return t('alpha_is_rejected');
    }
  };
  const colorStatus = (status: string) => {
    switch (status) {
      case AlphaStatus.REJECT:
        return 'error';
      case AlphaStatus.PENDING:
        return 'primary';
      case AlphaStatus.APPROVE:
        return 'success';
    }
  };

  const handleCheck = (value: boolean) => {
    onCheckSelect && onCheckSelect(alpha, value);
  };

  const handleFavorite = useCallback(async () => {
    if (!wallet) {
      dispatch(
        setModalFullLayout({
          visible: true,
          modalLayout: ModalLayout.SUGGEST_LOGIN,
          isHideMainContent: false,
        })
      );
      return;
    }
    const result = await alphaAuthRequest.favoriteAlpha(
      alpha.id!,
      alpha.favorite
    );
    dispatch(
      setSnackBarMessage({
        visible: true,
        snackbarMessage: result
          ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
          : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
      })
    );
    dispatch(getAllAlphaStart(paramsGetAlphaMarketplace));
  }, [alpha.favorite, alpha.id, dispatch, paramsGetAlphaMarketplace, wallet]);

  return (
    <StyleAlphaCard className='alpha-card'>
      <Stack justifyContent='space-between'>
        <AlphaInfo alpha={alpha} myProfile={myProfile} />
        {enableCheckBox && (
          <AppCheckbox
            noMarginRight
            isChecked={isChecked}
            onChange={handleCheck}
            unCheckedRed={unCheckedRed}
          />
        )}
        {enableFollowHeart && (
          <AppSvgIcon
            height={24}
            width={24}
            icon={alpha.favorite ? <HeartFillSvg /> : <HeartBorderSvg />}
            onClick={handleFavorite}
          />
        )}
      </Stack>
      <AppGrid mt={2} mb={1} container>
        <AppGrid xs={6}>
          <AlphaValueTypography
            className={isRedMode ? 'red' : 'green'}
            component='div'
          >
            {alpha.alphaPerformance?.rOneYear}%
          </AlphaValueTypography>
          <AlphaValueDesTypography component='label'>
            {t('monthly_returns')}
          </AlphaValueDesTypography>
        </AppGrid>
        <AppGrid xs={6}>
          <AlphaValueTypography component='div'>
            {FormatUtil.formatCurrency(alpha.alphaPerformance?.currentAum)} USDT
          </AlphaValueTypography>
          <AlphaValueDesTypography component='label'>
            {t('estimated_monthly_earnings')}
          </AlphaValueDesTypography>
        </AppGrid>
      </AppGrid>
      {(haveOwned || haveCreated) && isOnProfile && (
        <Stack justifyContent='space-between' mb={2}>
          <Stack direction='column' alignItems='center'>
            <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
              {t('status')}
            </Typography>
            <CustomTooltip title={TitleStatusTooltip(alpha?.status)}>
              <Chip
                label={alpha?.status}
                color={colorStatus(alpha?.status as string)}
                variant='outlined'
                sx={{
                  cursor: 'pointer',
                  fontSize: 10,
                  height: 15,
                  marginTop: '2px',
                  borderRadius: 1,
                  '& .MuiChip-label': {
                    padding: '0 5px',
                  },
                }}
              />
            </CustomTooltip>
          </Stack>

          <Stack direction='column' alignItems='center'>
            <Typography
              sx={{ fontWeight: 400, fontSize: '12px', marginBottom: '2px' }}
            >
              {FormatUtil.capitalizeFirstLetter(t('is_selling'))}
            </Typography>
            {alpha?.isSelling ? (
              <CheckIcon sx={{ color: '#66aee3', fontSize: '15px' }} />
            ) : (
              <CloseIcon sx={{ color: '#ff00009e', fontSize: '15px' }} />
            )}
          </Stack>
          <Stack direction='column' alignItems='center'>
            <Typography
              sx={{ fontWeight: 400, fontSize: '12px', marginBottom: '2px' }}
            >
              {FormatUtil.capitalizeFirstLetter(t('is_minted'))}
            </Typography>
            {alpha?.tokenId ? (
              <CheckIcon sx={{ color: '#66aee3', fontSize: '15px' }} />
            ) : (
              <CloseIcon sx={{ color: '#ff00009e', fontSize: '15px' }} />
            )}
          </Stack>
        </Stack>
      )}
      <AlphaPnlChart isRedMode={true} dataFilePath={alpha?.pnlUrl} />
      {alpha?.owner?.id === myProfile?.id && !isOnProfile && (
        <Chip
          label={t('have_owned')}
          color='warning'
          variant='outlined'
          sx={{ marginTop: 1.8, width: '100%', borderRadius: 1 }}
        />
      )}
      {!haveCreated && !haveOwned && alpha?.status === AlphaStatus.APPROVE && (
        <Stack justifyContent='space-between' sx={{ width: '100%', mt: 1.8 }}>
          <Typography variant={'body' as any} component='div'>
            <span>{t('price')}: </span>
            {FormatUtil.formatCurrency(alpha?.price)} USDT
          </Typography>
          {showBtnBuy && (
            <Button
              sx={{ height: 30 }}
              className='custom'
              variant='contained'
              onClick={checkLogin(() => buyAlpha())}
            >
              {t('buy')}
            </Button>
          )}
        </Stack>
      )}

      {alpha?.status === AlphaStatus.PENDING && !isOnProfile && (
        <Chip
          label={t('alpha_is_awaiting_approval')}
          color='warning'
          variant='outlined'
          sx={{ marginTop: 1.5, width: '100%', borderRadius: 1 }}
        />
      )}
      {alpha?.status === AlphaStatus.REJECT && !isOnProfile && (
        <Chip
          label={t('alpha_is_rejected')}
          color='warning'
          variant='outlined'
          sx={{ marginTop: 1.5, width: '100%', borderRadius: 1 }}
        />
      )}
    </StyleAlphaCard>
  );
}
const areEqual = (prevProps, nextProps) => {
  return (
    prevProps.isChecked === nextProps.isChecked &&
    prevProps.haveOwned === nextProps.haveOwned &&
    prevProps.haveCreated === nextProps.haveCreated &&
    prevProps.alpha === nextProps.alpha
  );
};

export const AlphaCard = React.memo(AlphaCardComponent, areEqual);
