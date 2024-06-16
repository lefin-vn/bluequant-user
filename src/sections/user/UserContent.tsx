import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { BadgeCameraSvg } from '@/components/svgs/BadgeCamera';
import {
  Badge,
  Box,
  Hidden,
  Stack,
  Theme,
  Typography,
  avatarClasses,
  boxClasses,
  useMediaQuery,
} from '@mui/material';
import { UserAvatar } from './styles/user-component-style';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FacebookSvg } from '@/components/svgs/Facebook';
import { LinkedinSvg } from '@/components/svgs/Linkedin';
import { TwitterSvg } from '@/components/svgs/Twitter';
import { InstagramSvg } from '@/components/svgs/Instagram';

const UserAvatarInfo = ({
  userInfo,
  isSmDown,
}: {
  userInfo: any;
  isSmDown: boolean;
}) => {
  return (
    <Stack
      direction='column'
      sx={{
        mt: 1,
        ...(isSmDown && {
          alignItems: 'center',
        }),
      }}
    >
      <Typography variant={isSmDown ? ('title1Semi' as any) : ('h5' as any)}>
        {userInfo?.name || 'Unamed'}
      </Typography>
      <Typography
        variant={isSmDown ? ('sub' as any) : ('body2' as any)}
        sx={{ color: '#6F767E' }}
      >
        {userInfo?.totalFavourite || '4870 favourites'}
      </Typography>
    </Stack>
  );
};

const UserChildContent = ({
  children,
  userInfo,
  isSmDown,
}: {
  children: any;
  userInfo: any;
  isSmDown: boolean;
}) => {
  return (
    <ChildPaddingContainer>
      <Stack
        sx={{
          position: 'relative',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: isSmDown ? 'center' : 'start',
          ...(isSmDown && {
            flexDirection: 'column',
          }),
          translate: isSmDown ? '0 -50px' : '0 -75px',
        }}
      >
        {isSmDown ? (
          <Badge
            overlap='circular'
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={<BadgeCameraSvg />}
          >
            <UserAvatar
              alt={'author avatar'}
              src={userInfo?.avatar || '/images/avatar_default.png'}
              sx={{
                width: '100px !important',
                height: '100px !important',
                border: '2px solid #ffffff',
              }}
            />
          </Badge>
        ) : (
          <Stack direction='column'>
            <Box
              sx={{
                position: 'relative',
                display: 'inline-block',
                width: 150,
                [`&:hover .${boxClasses.root}`]: {
                  opacity: 1,
                },
                [`&:hover .${avatarClasses.root}`]: {
                  filter: 'brightness(50%)',
                },
              }}
            >
              <UserAvatar
                className='user-avatar'
                alt={'user avatar'}
                src={userInfo?.avatar || '/images/avatar_default.png'}
                sx={{ width: 150, height: 150, border: '2px solid #ffffff' }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 1,
                  opacity: 0,
                }}
              >
                <img
                  src='/images/camera.png'
                  width={36}
                  height={36}
                  alt='camera icon'
                />
              </Box>
            </Box>
            <UserAvatarInfo userInfo={userInfo} isSmDown={isSmDown} />
          </Stack>
        )}
        <Hidden smUp>
          <UserAvatarInfo userInfo={userInfo} isSmDown={isSmDown} />
        </Hidden>
        <Stack
          sx={{
            gap: 3,
            alignItems: 'center',
            ...(isSmDown && {
              width: '100%',
              flexDirection: 'column',
            }),
          }}
        >
          <Stack
            spacing={3}
            sx={{
              pt: isSmDown ? '24px' : '115px',
            }}
          >
            <AppSvgIcon width={27} height={27} icon={<FacebookSvg />} />
            <AppSvgIcon width={27} height={27} icon={<LinkedinSvg />} />
            <AppSvgIcon width={27} height={27} icon={<TwitterSvg />} />
            <AppSvgIcon width={27} height={27} icon={<InstagramSvg />} />
          </Stack>
        </Stack>
      </Stack>
      <Box>{children}</Box>
    </ChildPaddingContainer>
  );
};

export const UserContent = ({
  children,
  userInfo,
}: {
  children: any;
  userInfo: any;
}) => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return [
    isSmDown ? (
      <UserChildContent userInfo={userInfo} isSmDown={isSmDown}>
        {children}
      </UserChildContent>
    ) : (
      <AppContainer maxWidth='xl'>
        <UserChildContent userInfo={userInfo} isSmDown={isSmDown}>
          {children}
        </UserChildContent>
      </AppContainer>
    ),
  ];
};
