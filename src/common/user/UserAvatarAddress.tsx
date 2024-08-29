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
            sx={{ width: takeAll ? '40' : 30, height: takeAll ? '40' : 30 }}
            alt={'user avatar'}
            src={GenerateUtil.url(avatar) || Constants.defaultUserImage}
          />
          {name && (
            <Typography
              sx={{
                fontWeight: 600,
                marginLeft: takeAll ? '10px' : '6px',
                fontSize: '16px',
                maxWidth: takeAll ? '180px' : '120px',
              }}
              className='ellipsis'
            >
              {name}
            </Typography>
          )}
        </Stack>
      </NavigationLink>
      {((takeAll && evmAddress) || (!takeAll && !name)) && (
        <Typography
          variant={'body2Semi' as any}
          color='text.primary'
          sx={{
            fontSize: '13px',
            marginTop: takeAll ? '1px' : '0',
            marginLeft: name ? '8px' : '10px',
          }}
        >
          <UserAddress
            evmAddress={evmAddress as string}
            url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${evmAddress}`}
          />
        </Typography>
      )}
    </Stack>
  );
};
