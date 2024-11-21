'use client';

import { ValueDirectionMonthLabelShare } from '@/common/value-direction/ValueDirectionMonthLabel';
import { ChangeAvatarComponent } from '@/components/avatar/ChangeAvatarComponent';
import { CardDarkGrey, CardWhiteShadow } from '@/components/card/Card';
import { ChipBotStatus } from '@/components/chip/AppChip';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalUpdateInformationBot } from '@/components/modal/ModalUpdateInformationBot';
import { NavigationLink } from '@/components/NavigationLink';
import { BadgeCameraSvg } from '@/components/svgs/BadgeCamera';
import { BiggerHeartBorderSvg } from '@/components/svgs/BiggerHeartBorder';
import { BiggerRedHeartBorder } from '@/components/svgs/BiggerRedHeartBorder';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { ServerSideContext } from '@/context/ServerSideContext';
import { botStatisticData } from '@/data/bot-detail-data';
import { AvatarType } from '@/dto/avatar';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFavoriteBot } from '@/hooks/use-favorite-bot';
import { useVisible } from '@/hooks/use-visible';
import { useIntlRouter } from '@/navigation';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { uploadAuthAPI } from '@/request/upload.request';
import Constants from '@/utils/constant';
import { fileUtil } from '@/utils/file';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import {
  Avatar,
  avatarClasses,
  Badge,
  Box,
  boxClasses,
  Button,
  Divider,
  Hidden,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import { Stack } from '@mui/system';
import dayjs from 'dayjs';
import { useTranslations } from 'next-intl';
import { Fragment, useContext } from 'react';
import { toast } from 'react-toastify';
import { IAppStatus } from '@/dto/common.dto';
const BotDetailSvg = ({
  id,
  myProfile,
}: {
  id?: number;
  myProfile?: UserDto;
}) => {
  const { handleFavoriteBot } = useFavoriteBot();

  return (
    <AppSvgIcon
      height={40}
      width={40}
      onClick={() =>
        HelperUtil.checkLogin(() =>
          handleFavoriteBot(myProfile?.userFavorite?.botIds || [], id)
        )
      }
      icon={
        !!id && (myProfile?.userFavorite?.botIds || []).includes(id) ? (
          <BiggerRedHeartBorder />
        ) : (
          <BiggerHeartBorderSvg />
        )
      }
      sx={{ cursor: 'pointer' }}
    />
  );
};

const BotCreatorInfo = ({
  botCreatorInfo,
  status,
}: {
  botCreatorInfo: UserDto;
  status: BotStatus;
}) => {
  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <NavigationLink
      href={
        GenerateUtil.isMyProfile(myProfile?.id, botCreatorInfo?.id)
          ? `/my-profile`
          : GenerateUtil.genUserUrl(botCreatorInfo)
      }
      style={{ textDecoration: 'none', color: 'unset' }}
    >
      <Stack alignItems='center'>
        <Avatar
          src={
            GenerateUtil.url(botCreatorInfo?.avatar) ||
            Constants.defaultAlphaImage
          }
          sx={{
            width: 27,
            height: 27,
          }}
          alt='creator avatar'
        />

        <Typography
          variant={'body1Medium' as any}
          sx={{
            cursor: 'pointer',
            marginLeft: '10px',
          }}
        >
          {botCreatorInfo?.name}
        </Typography>
      </Stack>
    </NavigationLink>
  );
};

const BotImage = ({ botDetailData, openChangeAvatar, canEdit }) => {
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
        alt={'Bot avatar'}
        src={
          GenerateUtil.url(botDetailData?.avatar) || Constants.defaultAlphaImage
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
        GenerateUtil.url(botDetailData?.avatar) || Constants.defaultAlphaImage
      }
      sx={{
        width: 100,
        height: 100,
      }}
    />
  );
};

type IBotDetailInfo = {
  bot?: BotDto;
  handleEditBot?: (bot: BotDto) => void;
  isCreatedBot?: boolean;
};

// #RESPONSIVE
export const BotDetailInfo = ({
  bot,
  handleEditBot,
  isCreatedBot,
}: IBotDetailInfo) => {
  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);
  const dispatch = useAppDispatch();
  const canEdit = bot?.creator?.id === myProfile?.id;
  const { setBot } = useContext(ServerSideContext);
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const route = useIntlRouter();

  const {
    open: visibleChangeAvatar,
    handleClose: closeChangeAvatar,
    handleOpen: openChangeAvatar,
  } = useVisible();

  const handleConfirmChangeAvatar = async (avatarRef: any) => {
    try {
      const canvasScaled = avatarRef.current.getImageScaledToCanvas();
      const base64 = canvasScaled.toDataURL();
      const file = fileUtil.dataURLtoFile(base64, `${bot?.name}.png`);
      const formData = new FormData();
      formData.append('uploadFiles', file);
      formData.append('type', AvatarType.BOT_AVATAR);
      const path = await uploadAuthAPI.image(formData);
      await botAuthRequest.update(bot?.id, { avatar: path });
      const res = await botRequest.getDetail(bot?.id as number);
      setBot(res);
      closeChangeAvatar();
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'bot'));
    } catch (err: any) {
      toast.error(err?.data?.message);
    }
  };

  const {
    open: visibleEditInfoBot,
    handleClose: closeEditInfoBot,
    handleOpen: openEditInfoBot,
  } = useVisible();

  return (
    <CardWhiteShadow sx={{ padding: 3 }}>
      <Stack
        divider={
          <Divider
            orientation={isSmDown ? 'horizontal' : 'vertical'}
            flexItem
          />
        }
        spacing={3}
        direction={isSmDown ? 'column' : 'row'}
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
                    src={
                      GenerateUtil.url(bot?.avatar) ||
                      Constants.defaultAlphaImage
                    }
                    sx={{
                      width: 80,
                      height: 80,
                    }}
                    alt='bot detail avatar'
                  />
                </Badge>
              ) : (
                <Avatar
                  src={
                    GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage
                  }
                  sx={{
                    width: 80,
                    height: 80,
                  }}
                  alt='bot detail avatar'
                />
              )}
            </AppGrid>
            <AppGrid xs={6} sx={{ pr: 0, textAlign: 'end' }}>
              <BotDetailSvg id={bot?.id} myProfile={myProfile} />
            </AppGrid>
            <AppGrid xs={12}>
              <Typography variant={'h4' as any}>
                {GenerateUtil.generateBotName(bot)}
              </Typography>
              <Stack direction='row' alignItems='center' spacing={1}>
                <BotCreatorInfo
                  botCreatorInfo={bot?.creator as UserDto}
                  status={bot?.status as BotStatus}
                />
              </Stack>
              {bot?.status !== BotStatus.REGULAR && (
                <Stack
                  flexDirection={'row'}
                  gap={1}
                  alignItems={'center'}
                  mt={2}
                  flex={1}
                >
                  <ChipBotStatus
                    sx={{ padding: 1, width: '100%' }}
                    label={bot?.status}
                    className={bot?.status}
                  />
                </Stack>
              )}
            </AppGrid>
          </AppGrid>
        ) : (
          <BotImage
            botDetailData={bot}
            openChangeAvatar={openChangeAvatar}
            canEdit={canEdit}
          />
        )}
        <AppGrid
          container
          width={'100%'}
          columnSpacing={{ xs: 0, sm: 5 }}
          rowGap={3}
        >
          <Fragment>
            <Hidden smDown>
              <AppGrid xs={4} sx={{ pl: 0 }}>
                <Typography variant={'h4' as any}>
                  {GenerateUtil.generateBotName(bot)}
                </Typography>
                <Stack spacing={{ xs: 1 }} sx={{ mt: 1.5 }}>
                  <BotCreatorInfo
                    botCreatorInfo={bot?.creator as UserDto}
                    status={bot?.status as BotStatus}
                  />
                </Stack>
                {bot?.status !== BotStatus.REGULAR && (
                  <Stack
                    flexDirection={'row'}
                    gap={1}
                    alignItems={'center'}
                    mt={2}
                    flex={1}
                  >
                    <ChipBotStatus
                      sx={{ padding: 1, width: '100%' }}
                      label={bot?.status}
                      className={bot?.status}
                    />
                  </Stack>
                )}
              </AppGrid>
            </Hidden>
            <AppGrid xs={6} sm={3.5}>
              <Stack direction='column' spacing={0.5}>
                <Typography variant={'body' as any}>
                  {t('total_aum')}
                </Typography>
                <Typography variant={'title1Semi' as any}>
                  {FormatUtil.formatCurrency(bot?.botStatistic?.currentAum, 0)}
                </Typography>
                {botStatisticData?.aumOneMonth && (
                  <ValueDirectionMonthLabelShare
                    percentage={FormatUtil.formatPercentage(
                      bot?.botStatistic?.aumOneMonth
                    )}
                  />
                )}
              </Stack>
            </AppGrid>
            <AppGrid xs={6} sm={3.5}>
              <Stack direction='column' spacing={0.5}>
                <Typography variant={'body' as any}>
                  {t('returns_since_dob')}
                </Typography>
                <Typography variant={'title1Semi' as any}>
                  {`${FormatUtil.formatPercentage(bot?.botStatistic?.rSinceDOB)} %`}
                </Typography>
                {bot?.botStatistic?.rOneMonth && (
                  <ValueDirectionMonthLabelShare
                    percentage={FormatUtil.formatPercentage(
                      bot?.botStatistic?.rOneMonth
                    )}
                  />
                )}
              </Stack>
            </AppGrid>
            <Hidden smDown>
              <AppGrid xs={1} sx={{ pr: 0, textAlign: 'end' }}>
                <BotDetailSvg id={bot?.id} myProfile={myProfile} />
              </AppGrid>
            </Hidden>
          </Fragment>
          <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
            <CardDarkGrey sx={{ padding: 2, borderRadius: 1.5 }}>
              <Stack>
                <Typography variant={'body2' as any}>{`DOB: `}</Typography>
                <Typography
                  variant={'body2' as any}
                  sx={{ fontWeight: 'bold', marginLeft: '2px' }}
                >{`${dayjs(bot?.createdAt).format('MM-DD-YYYY')}`}</Typography>
              </Stack>
              <Typography variant={'body2' as any}>
                {` ${bot?.description}`}
              </Typography>
            </CardDarkGrey>
          </AppGrid>
          {bot?.status !== BotStatus.FAIL &&
            isCreatedBot &&
            bot?.approveStatus !== IAppStatus.REJECTED && (
              <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
                {/* <Button
                variant='contained'
                className='custom'
                onClick={() => {
                  handleEditBot &&
                    handleEditBot({
                      ...bot,
                      status: BotStatus.REGULAR,
                    });
                }}
              >
                {t('push_on_market')}
              </Button> */}
                <Button
                  variant='contained'
                  className='custom'
                  sx={{
                    px: 2,
                    py: 1.5,
                    minWidth: '80px',
                  }}
                  onClick={openEditInfoBot}
                >
                  <BorderColorIcon
                    sx={{ fontSize: '17px', marginRight: '10px' }}
                  />
                  {t('edit')}
                </Button>
              </AppGrid>
            )}
        </AppGrid>
      </Stack>
      <ChangeAvatarComponent
        open={visibleChangeAvatar}
        onClose={closeChangeAvatar}
        handleConfirm={handleConfirmChangeAvatar}
        title={t('change_avatar_val', { value: 'bot' })}
      />
      <ModalUpdateInformationBot
        bot={bot}
        open={visibleEditInfoBot}
        onClose={closeEditInfoBot}
        setBot={setBot}
      />
    </CardWhiteShadow>
  );
};
