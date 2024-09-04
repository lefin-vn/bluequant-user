'use client';

import { ValueDirectionMonthLabelShare } from '@/common/value-direction/ValueDirectionMonthLabel';
import { CardDarkGrey, CardWhiteShadow } from '@/components/card/Card';
import { ChipBotStatus } from '@/components/chip/AppChip';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { NavigationLink } from '@/components/NavigationLink';
import { BiggerHeartBorderSvg } from '@/components/svgs/BiggerHeartBorder';
import { BiggerRedHeartBorder } from '@/components/svgs/BiggerRedHeartBorder';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { botStatisticData } from '@/data/bot-detail-data';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import {
  ModalLayout,
  setModalFullLayout,
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import {
  Avatar,
  Button,
  Divider,
  Hidden,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { Stack } from '@mui/system';
import dayjs from 'dayjs';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';
import { useVerifyLogin } from '@/hooks/use-verify-login';

const BotDetailSvg = ({
  isRedHeart,
  setIsRedHeart,
}: {
  isRedHeart: boolean;
  setIsRedHeart: any;
}) => {
  const dispatch = useAppDispatch();

  return (
    <AppSvgIcon
      height={40}
      width={40}
      onClick={() => {
        setIsRedHeart(!isRedHeart);
        dispatch(
          setSnackBarMessage({
            visible: true,
            snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
          })
        );
      }}
      icon={isRedHeart ? <BiggerRedHeartBorder /> : <BiggerHeartBorderSvg />}
      sx={{ cursor: 'pointer' }}
    />
  );
};

const BotCreatorInfo = ({ botCreatorInfo }: { botCreatorInfo: UserDto }) => {
  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <NavigationLink
      href={
        GenerateUtil.isMyProfile(myProfile?.id, botCreatorInfo.id)
          ? `/my-profile`
          : GenerateUtil.genUserUrl(botCreatorInfo)
      }
      style={{ textDecoration: 'none', color: 'unset' }}
    >
      <Stack alignItems='center'>
        <img
          src='/images/robot-avatar.png'
          width={27}
          height={27}
          alt='creator avatar'
        />
        <Typography
          variant={'body1Medium' as any}
          sx={{ cursor: 'pointer', marginLeft: '10px' }}
        >
          {botCreatorInfo.name}
        </Typography>
      </Stack>
    </NavigationLink>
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
  const [isRedHeart, setIsRedHeart] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const { checkLogin } = useVerifyLogin();

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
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
        spacing={3}
        direction={isSmDown ? 'column' : 'row'}
      >
        {isSmDown ? (
          <AppGrid container rowGap={3}>
            <AppGrid xs={6}>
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
            </AppGrid>
            <AppGrid xs={6} sx={{ pr: 0, textAlign: 'end' }}>
              <BotDetailSvg
                isRedHeart={isRedHeart}
                setIsRedHeart={setIsRedHeart}
              />
            </AppGrid>
            <AppGrid xs={12}>
              <Typography variant={'h4' as any}>
                {bot?.name || 'Bot name'}
              </Typography>
              <Stack direction='row' alignItems='center' spacing={1}>
                <BotCreatorInfo botCreatorInfo={bot?.creator as UserDto} />
              </Stack>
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
            </AppGrid>
          </AppGrid>
        ) : (
          <Avatar
            src={GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage}
            sx={{
              width: 80,
              height: 80,
            }}
            alt='bot detail avatar'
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
                  {bot?.name || 'Bot name'}
                </Typography>
                <Stack spacing={{ xs: 1 }} sx={{ mt: 1.5 }}>
                  <BotCreatorInfo botCreatorInfo={bot?.creator as UserDto} />
                </Stack>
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
              </AppGrid>
            </Hidden>
            <AppGrid xs={6} sm={3.5}>
              <Stack direction='column' spacing={0.5}>
                <Typography variant={'body' as any}>
                  {t('total_aum')}
                </Typography>
                <Typography variant={'title1Semi' as any}>
                  {bot?.botStatistic?.currentAum}
                </Typography>
                {botStatisticData?.aumOneMonth && (
                  <ValueDirectionMonthLabelShare
                    percentage={Number(bot?.botStatistic?.aumOneMonth)}
                  />
                )}
              </Stack>
            </AppGrid>
            <AppGrid xs={6} sm={3.5}>
              <Stack direction='column' spacing={0.5}>
                <Typography variant={'body' as any}>
                  {t('returns_since_dob')}
                </Typography>
                <Typography
                  variant={'title1Semi' as any}
                >{`${bot?.botStatistic?.rSinceDOB}%`}</Typography>
                {bot?.botStatistic?.rOneMonth && (
                  <ValueDirectionMonthLabelShare
                    percentage={bot?.botStatistic?.rOneMonth}
                  />
                )}
              </Stack>
            </AppGrid>
            <Hidden smDown>
              <AppGrid xs={1} sx={{ pr: 0, textAlign: 'end' }}>
                <BotDetailSvg
                  isRedHeart={isRedHeart}
                  setIsRedHeart={setIsRedHeart}
                />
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
          {bot?.status === BotStatus.TEMPORARY && isCreatedBot && (
            <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
              <Button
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
              </Button>
              <Button
                startIcon={<BlackEditIconSvg />}
                variant='outlined'
                sx={{
                  px: 2,
                  py: 1.5,
                  ml: 2,
                  color: '#000000 ',
                  background: '#FFFFFF',
                  '&:hover': {
                    background: '#FFFFFF',
                  },
                }}
                onClick={checkLogin(() =>
                  dispatch(
                    setModalFullLayout({
                      visible: true,
                      modalLayout: ModalLayout.UPDATE_BOT,
                    })
                  )
                )}
              >
                {t('edit')}
              </Button>
            </AppGrid>
          )}
        </AppGrid>
      </Stack>
    </CardWhiteShadow>
  );
};
