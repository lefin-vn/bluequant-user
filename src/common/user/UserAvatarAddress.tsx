import { NavigationLink } from '@/components/NavigationLink';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { Avatar, Stack, Typography } from '@mui/material';
import { UserAddress } from './UserAddress';

export const UserAvatarAddress = ({
  evmAddress,
  name,
  userId,
  avatar,
  takeAll = false,
}: {
  evmAddress?: string;
  name?: string;
  userId?: number;
  avatar?: string;
  takeAll?: boolean;
}) => {
  const { myProfile } = useAppSelector(getUserSlice);
  return (
    <>
      {takeAll ? (
        <Stack justifyContent='center' alignItems='center' mt={1}>
          <NavigationLink
            href={
              GenerateUtil.isMyProfile(myProfile?.id, userId)
                ? `/my-profile`
                : `/author/${name}_${userId}`
            }
            style={{
              textDecoration: 'none',
              color: 'unset',
            }}
          >
            <Stack alignItems='center'>
              <Avatar
                alt={'user avatar'}
                src={GenerateUtil.url(avatar) || Constants.defaultUserImage}
              />
              <Typography
                sx={{
                  fontWeight: 600,
                  marginLeft: '13px',
                  fontSize: '16px',
                  maxWidth: '180px',
                }}
                className='ellipsis'
              >
                {name}
              </Typography>
            </Stack>
          </NavigationLink>
          <Typography
            variant={'body2Semi' as any}
            color='text.primary'
            sx={{
              fontSize: '13px',
              marginTop: '4px',
              marginLeft: name ? '8px' : '0',
            }}
          >
            <UserAddress
              evmAddress={evmAddress as string}
              url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${evmAddress}`}
            />
          </Typography>
        </Stack>
      ) : (
        <>
          <Stack justifyContent='center' alignItems='center'>
            <NavigationLink
              href={
                GenerateUtil.isMyProfile(myProfile?.id, userId)
                  ? `/my-profile`
                  : `/author/${name}_${userId}`
              }
              style={{
                textDecoration: 'none',
                color: 'unset',
              }}
            >
              <Stack alignItems='center'>
                <Avatar
                  sx={{ width: 30, height: 30 }}
                  alt={'user avatar'}
                  src={GenerateUtil.url(avatar) || Constants.defaultUserImage}
                />
                {name && (
                  <Typography
                    sx={{
                      fontWeight: 600,
                      marginLeft: '6px',
                      fontSize: '16px',
                      maxWidth: '120px',
                    }}
                    className='ellipsis'
                  >
                    {name}
                  </Typography>
                )}
              </Stack>
            </NavigationLink>
            {!name && (
              <Typography
                variant={'body2Semi' as any}
                color='text.primary'
                sx={{
                  fontSize: '13px',
                  marginLeft: '6px',
                }}
              >
                <UserAddress
                  evmAddress={evmAddress as string}
                  url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${evmAddress}`}
                />
              </Typography>
            )}
          </Stack>
        </>
      )}
    </>
  );
};
