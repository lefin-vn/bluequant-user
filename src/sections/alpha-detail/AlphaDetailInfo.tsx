'use client';

import { UserAddress } from '@/common/user/UserAddress';
import { AppGrid } from '@/components/Grid';
import { NavigationLink } from '@/components/NavigationLink';
import { DialogChangeAlphaAvatar } from '@/components/avatar/ChangeAlphaAvatar';
import { CardDarkGrey, CardWhiteShadow } from '@/components/card/Card';
import {
  ChipAlphaStatus,
  defaultStyleChipStatus,
} from '@/components/chip/AppChip';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalMintAlpha } from '@/components/modal/ModalMintAlpha';
import { ModalUpdateAlphaInfo } from '@/components/modal/ModalUpdateAlphaInfo';
import { ModalUpdateOnchain } from '@/components/modal/ModalUpdateOnchain';
import { BadgeCameraSvg } from '@/components/svgs/BadgeCamera';
import { BiggerHeartBorderSvg } from '@/components/svgs/BiggerHeartBorder';
import { BiggerRedHeartBorder } from '@/components/svgs/BiggerRedHeartBorder';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { ServerSideContext } from '@/context/ServerSideContext';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFavoriteAlpha } from '@/hooks/use-favorite-alpha';
import { useVisible } from '@/hooks/use-visible';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart';
import SellIcon from '@mui/icons-material/Sell';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Chip,
  Divider,
  Hidden,
  Theme,
  Typography,
  avatarClasses,
  boxClasses,
  svgIconClasses,
  useMediaQuery,
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import dayjs from 'dayjs';
import { useTranslations } from 'next-intl';
import { useContext, useMemo } from 'react';
import { theme } from '../theme/theme';
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';
import { EmailNotificationsAlphaBot } from '@/components/EmailNotificationsAlphaBot';

const AlphaImage = ({ alphaDetailData, openChangeAvatar, canEdit }) => {
  return canEdit ? (
    <Box
      sx={{
        position: 'relative',
        display: 'inline-block',
        height: 100,
        cursor: 'pointer',
        [`&:hover .${boxClasses.root}`]: {
          opacity: 1,
        },
        [`&:hover .${avatarClasses.root}`]: {
          filter: 'brightness(50%)',
        },
      }}
      onClick={openChangeAvatar}
    >
      <Avatar
        alt={'alpha avatar'}
        src={
          GenerateUtil.url(alphaDetailData?.avatar) ||
          Constants.defaultAlphaImage
        }
        sx={{
          width: 100,
          height: 100,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
          opacity: 0,
          transition: 'opacity 0.2s ease-in-out',
        }}
      >
        <img
          src='/images/camera.png'
          width={25}
          height={25}
          alt='camera icon'
        />
      </Box>
    </Box>
  ) : (
    <Avatar
      src={
        GenerateUtil.url(alphaDetailData?.avatar) || Constants.defaultAlphaImage
      }
      sx={{
        width: 100,
        height: 100,
      }}
    />
  );
};
const UserAvatar = ({ alpha, myProfileId, name, nameId, isOwner = false }) => {
  const evmAddress = isOwner
    ? alpha?.owner?.evmAddress
    : (alpha?.creator?.evmAddress as UserDto);
  const avatar = isOwner ? alpha?.owner?.avatar : alpha?.creator?.avatar;
  return (
    <NavigationLink
      href={
        GenerateUtil.isMyProfile(myProfileId, nameId)
          ? `/my-profile`
          : GenerateUtil.genUserUrl(
              isOwner ? alpha?.owner : (alpha?.creator as UserDto)
            )
      }
      style={{ textDecoration: 'none', color: 'unset' }}
    >
      <Stack spacing={{ xs: 1 }} mr={1} alignItems='center'>
        <Avatar
          sx={{ width: 27, height: 27 }}
          alt={avatar || ''}
          src={GenerateUtil.url(avatar) || 'No Avatar'}
        />
        {name ? (
          <Typography variant={'body1Medium' as any} sx={{ cursor: 'pointer' }}>
            {name}
          </Typography>
        ) : (
          <UserAddress
            evmAddress={evmAddress}
            url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${evmAddress}`}
            fontWeightAddress={400}
          />
        )}
      </Stack>
    </NavigationLink>
  );
};

export function AlphaDetailInfo() {
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const {
    open: visibleChangeAvatar,
    handleClose: closeChangeAvatar,
    handleOpen: openChangeAvatar,
  } = useVisible();
  const {
    open: visibleModalAlphaInfo,
    handleClose: closeModalAlphaInfo,
    handleOpen: openModalAlphaInfo,
  } = useVisible();
  const {
    open: visibleModalMintAlpha,
    handleClose: closeModalMintAlpha,
    handleOpen: openModalMintAlpha,
  } = useVisible();
  const {
    open: visibleModalUpdateOnchain,
    handleClose: closeModalUpdateOnchain,
    handleOpen: openModalUpdateOnchain,
  } = useVisible();

  const { myProfile } = useAppSelector(getUserSlice);
  const { alpha, setAlpha } = useContext(ServerSideContext);
  const alphaStatistic = alpha?.alphaStatistic;
  const { handleFavoriteAlpha } = useFavoriteAlpha();

  const canEdit =
    ![AlphaStatus.FAIL, AlphaStatus.REJECT].includes(alpha?.status as any) &&
    HelperUtil.isOwnerAlpha(myProfile?.id, alpha as any);

  const isFavorite = useMemo(() => {
    return !alpha?.id
      ? false
      : (myProfile?.userFavorite?.alphaIds || []).includes(alpha?.id);
  }, [alpha?.id, myProfile?.userFavorite?.alphaIds]);

  const AlphaName = (
    <Typography variant={'h1' as any} fontSize={24} lineHeight='24px'>
      {alpha?.name}
    </Typography>
  );

  const ChipCreatorOwnerAlpha = (
    <Stack direction='column'>
      <Stack alignItems='center' mt={1.5}>
        <Chip
          label='Creator'
          color='primary'
          sx={{
            '& .MuiChip-label': {
              padding: '0 8px',
            },
            height: '20px',
            fontSize: '12px',
            marginRight: '5px',
          }}
        />
        <UserAvatar
          alpha={alpha}
          myProfileId={myProfile?.id}
          name={alpha?.creator?.name}
          nameId={alpha?.creator?.id}
        />
      </Stack>
      {alpha?.owner && (
        <Stack alignItems='center' mt={1.5}>
          <Chip
            label='Owner'
            color='warning'
            sx={{
              '& .MuiChip-label': {
                padding: '0 11px',
              },
              height: '20px',
              fontSize: '12px',
              marginRight: '5px',
            }}
          />
          <UserAvatar
            alpha={alpha}
            myProfileId={myProfile?.id}
            name={alpha?.owner?.name}
            nameId={alpha?.owner?.id}
            isOwner={true}
          />
        </Stack>
      )}
    </Stack>
  );

  return (
    <CardWhiteShadow sx={{ padding: 3 }}>
      <Stack
        divider={
          <Divider
            orientation={isSmDown ? 'horizontal' : 'vertical'}
            flexItem
          />
        }
        spacing={2.875}
        direction={{ xs: 'column', sm: 'row' }}
      >
        {isSmDown ? (
          <AppGrid container rowGap={3}>
            <AppGrid xs={6}>
              {canEdit ? (
                <Badge
                  overlap='circular'
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  badgeContent={<BadgeCameraSvg />}
                  onClick={openChangeAvatar}
                  sx={{ cursor: 'pointer' }}
                >
                  <Avatar
                    alt={'alpha avatar'}
                    src={
                      GenerateUtil.url(alpha?.avatar) ||
                      Constants.defaultAlphaImage
                    }
                    sx={{
                      width: 100,
                      height: 100,
                    }}
                  />
                </Badge>
              ) : (
                <Avatar
                  src={
                    GenerateUtil.url(alpha?.avatar) ||
                    Constants.defaultAlphaImage
                  }
                  sx={{
                    width: 100,
                    height: 100,
                  }}
                />
              )}
            </AppGrid>
            <AppGrid xs={6} sx={{ pr: 0, textAlign: 'end' }}>
              <AppSvgIcon
                height={40}
                width={40}
                onClick={() =>
                  HelperUtil.checkLogin(() =>
                    handleFavoriteAlpha(
                      myProfile?.userFavorite?.alphaIds || [],
                      alpha?.id
                    )
                  )
                }
                icon={
                  isFavorite ? (
                    <BiggerRedHeartBorder />
                  ) : (
                    <BiggerHeartBorderSvg />
                  )
                }
              />
            </AppGrid>
            <AppGrid xs={12}>
              {AlphaName}
              {ChipCreatorOwnerAlpha}
            </AppGrid>
          </AppGrid>
        ) : (
          <AlphaImage
            alphaDetailData={alpha}
            openChangeAvatar={openChangeAvatar}
            canEdit={canEdit}
          />
        )}

        <AppGrid
          container
          columnSpacing={{ xs: 2, sm: 5 }}
          rowGap={3}
          width='100%'
        >
          <Hidden smDown>
            <AppGrid xs={4} sx={{ pl: 0 }}>
              {AlphaName}
              {ChipCreatorOwnerAlpha}
              <Stack direction='row' mt={1.5} gap={1}>
                {alpha?.status === AlphaStatus.PENDING ? (
                  <CustomTooltip title='Alpha waiting for approve'>
                    <ChipAlphaStatus
                      sx={{
                        width: 'max-content',
                        padding: 0.5,
                        cursor: 'pointer',
                      }}
                      label={alpha?.status}
                      className={alpha?.status}
                    />
                  </CustomTooltip>
                ) : (
                  <ChipAlphaStatus
                    sx={{ width: 'max-content', padding: 0.5 }}
                    label={alpha?.status}
                    className={alpha?.status}
                  />
                )}

                <CustomTooltip
                  title={
                    alpha?.isSelling
                      ? 'Currently being sold'
                      : 'Please update the selling status'
                  }
                >
                  <Chip
                    sx={{
                      cursor: 'pointer',
                      ...defaultStyleChipStatus,
                      [`& > .${svgIconClasses.root}`]: {
                        fontSize: 14,
                      },
                    }}
                    label={
                      alpha?.isSelling ? t('is_selling') : t('not_for_sale')
                    }
                    color={alpha?.isSelling ? 'primary' : 'warning'}
                    icon={
                      alpha?.isSelling ? (
                        <SellIcon />
                      ) : (
                        <RemoveShoppingCartIcon />
                      )
                    }
                  />
                </CustomTooltip>

                {/* TO DO show is Selling status */}
              </Stack>
            </AppGrid>
          </Hidden>
          <AppGrid xs={6} sm={3.5}>
            <Stack
              direction='column'
              spacing={0.5}
              sx={{
                [theme.breakpoints.down('sm')]: {
                  height: '100%',
                  justifyContent: 'space-between',
                },
              }}
            >
              <Typography variant={'body' as any}>{t('total_aum')}</Typography>
              <Typography variant={'title1Semi' as any}>
                {`${FormatUtil.formatCurrency(alphaStatistic?.currentAum, 0)} USDT`}
              </Typography>
              {!!alphaStatistic?.aumOneMonth &&
                alphaStatistic.aumOneMonth >= 0 && (
                  <Stack alignItems='center' spacing={0.5}>
                    <ArrowUpwardIcon
                      sx={{ color: '#0F8A6F' }}
                      fontSize='small'
                    />
                    <Typography variant={'sub' as any} align='center'>
                      <span style={{ color: '#0F8A6F' }}>
                        {`${FormatUtil.formatPercentage(alphaStatistic.aumOneMonth)}% `}
                      </span>
                      <span>{t('this_month')}</span>
                    </Typography>
                  </Stack>
                )}
              {!!alphaStatistic?.aumOneMonth &&
                alphaStatistic.aumOneMonth < 0 && (
                  <Stack alignItems='center' spacing={0.5}>
                    <ArrowDownwardIcon
                      sx={{ color: '#D2311B' }}
                      fontSize='small'
                    />
                    <Typography variant={'sub' as any} align='center'>
                      <span style={{ color: '#D2311B' }}>
                        {`${FormatUtil.formatPercentage(alphaStatistic.aumOneMonth)}% `}
                      </span>
                      <span>{t('this_month')}</span>
                    </Typography>
                  </Stack>
                )}
            </Stack>
          </AppGrid>
          <AppGrid xs={6} sm={3.5}>
            <Stack
              direction='column'
              spacing={0.5}
              sx={{
                [theme.breakpoints.down('sm')]: {
                  height: '100%',
                  justifyContent: 'space-between',
                },
              }}
            >
              <Typography variant={'body' as any}>
                {t('returns_since_dob')}
              </Typography>
              <Typography
                variant={'title1Semi' as any}
              >{`${alphaStatistic?.rSinceDOB}%`}</Typography>
              {!!alphaStatistic?.rOneMonth && alphaStatistic.rOneMonth >= 0 && (
                <Stack alignItems='center' spacing={0.5}>
                  <ArrowUpwardIcon sx={{ color: '#0F8A6F' }} fontSize='small' />
                  <Typography variant={'sub' as any} align='center'>
                    <span style={{ color: '#0F8A6F' }}>
                      {`${FormatUtil.formatPercentage(alphaStatistic.rOneMonth)}% `}
                    </span>
                    <span>{t('this_month')}</span>
                  </Typography>
                </Stack>
              )}
              {!!alphaStatistic?.rOneMonth && alphaStatistic.rOneMonth < 0 && (
                <Stack alignItems='center' spacing={0.5}>
                  <ArrowDownwardIcon
                    sx={{ color: '#D2311B' }}
                    fontSize='small'
                  />
                  <Typography variant={'sub' as any} align='center'>
                    <span style={{ color: '#D2311B' }}>
                      {`${FormatUtil.formatPercentage(alphaStatistic.rOneMonth)}% `}
                    </span>
                    <span>{t('this_month')}</span>
                  </Typography>
                </Stack>
              )}
            </Stack>
          </AppGrid>
          <Hidden smDown>
            <AppGrid xs={1} sx={{ pr: 0, textAlign: 'end' }}>
              <AppSvgIcon
                height={40}
                width={40}
                onClick={() =>
                  HelperUtil.checkLogin(() =>
                    handleFavoriteAlpha(
                      myProfile?.userFavorite?.alphaIds || [],
                      alpha?.id
                    )
                  )
                }
                icon={
                  isFavorite ? (
                    <BiggerRedHeartBorder />
                  ) : (
                    <BiggerHeartBorderSvg />
                  )
                }
              />
            </AppGrid>
          </Hidden>
          <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
            <CardDarkGrey sx={{ padding: 2, borderRadius: 1.5 }}>
              <Stack>
                <Typography variant={'body2' as any}>{`DOB: `}</Typography>
                <Typography
                  variant={'body2' as any}
                  sx={{ fontWeight: 'bold', marginLeft: '2px' }}
                >{`${dayjs(alpha?.alphaStatistic?.createdAt).format('MM-DD-YYYY')}`}</Typography>
              </Stack>
              <Typography variant={'body2' as any}>
                {alpha?.description || ''}
              </Typography>
            </CardDarkGrey>
          </AppGrid>
          {alpha?.pnlPath &&
            alpha.status == AlphaStatus.PENDING &&
            ((myProfile?.email && !myProfile?.isEmailVerify) ||
              !myProfile?.email) && (
              <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
                <Alert severity='info' sx={{ padding: '3px 16px' }}>
                  <EmailNotificationsAlphaBot
                    textNoEmail={t('need_email_verify_approval')}
                    textNoVerify={t('email_not_verify_approval')}
                  />
                </Alert>
              </AppGrid>
            )}
          {!alpha?.tokenId && (
            <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
              <Alert severity='warning' sx={{ padding: '3px 16px' }}>
                {!alpha?.price
                  ? ' Please add the price of alpha before minting.'
                  : 'Alpha needs to be minted to trade on the market.'}
              </Alert>
            </AppGrid>
          )}
          {canEdit && (
            <>
              <Button
                variant='contained'
                className='custom'
                sx={{ width: '100px' }}
                onClick={openModalAlphaInfo}
              >
                {t('edit')}
              </Button>
              {!alpha?.tokenId && (
                <AppTooltip
                  disabled={alpha?.status == AlphaStatus.APPROVE}
                  className='primary'
                  title='Must wait for admin approval to be enabled'
                  arrow
                >
                  <Box>
                    <Button
                      variant='contained'
                      className='custom'
                      sx={{ width: '120px', marginLeft: '10px' }}
                      disabled={
                        alpha?.price == null ||
                        alpha?.status !== AlphaStatus.APPROVE
                      }
                      onClick={openModalMintAlpha}
                    >
                      {t('mint_alpha')}
                    </Button>
                  </Box>
                </AppTooltip>
              )}

              {alpha?.tokenId && (
                <Button
                  variant='contained'
                  className='custom'
                  sx={{ width: '160px', marginLeft: '10px' }}
                  onClick={openModalUpdateOnchain}
                >
                  {t('update_on-chain')}
                </Button>
              )}

              <ModalUpdateOnchain
                open={visibleModalUpdateOnchain}
                handleClose={closeModalUpdateOnchain}
                alpha={alpha}
                setAlpha={setAlpha}
              />

              <ModalMintAlpha
                open={visibleModalMintAlpha}
                handleClose={closeModalMintAlpha}
                alpha={alpha}
                setAlpha={setAlpha}
              />
              <ModalUpdateAlphaInfo
                open={visibleModalAlphaInfo}
                handleClose={closeModalAlphaInfo}
                alpha={alpha}
                setAlpha={setAlpha}
              />
            </>
          )}
        </AppGrid>
      </Stack>
      <DialogChangeAlphaAvatar
        open={visibleChangeAvatar}
        onClose={closeChangeAvatar}
        alphaName={alpha?.name}
        id={alpha?.id}
        setAlpha={setAlpha}
      />
    </CardWhiteShadow>
  );
}
