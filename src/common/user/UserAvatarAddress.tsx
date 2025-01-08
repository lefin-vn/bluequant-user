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
  sizeAvatar,
  fontSizeName,
  fontSizeAddress,
  fontWeight,
}: {
  evmAddress?: string;
  name?: string;
  userId?: number;
  avatar?: string;
  takeAll?: boolean;
  sizeAvatar?: number;
  fontSizeName?: number;
  fontSizeAddress?: number;
  fontWeight?: number;
}) => {
  const { myProfile } = useAppSelector(getUserSlice);
  return (
    <Stack justifyContent='center' alignItems='center'>
      <NavigationLink
        href={
          GenerateUtil.isMyProfile(myProfile?.id, userId)
            ? `/my-profile`
            : GenerateUtil.genUserUrl({ name, evmAddress, id: userId })
        }
        style={{
          textDecoration: 'none',
          color: 'unset',
        }}
      >
        <Stack alignItems='center'>
          <Avatar
            sx={{
              width: sizeAvatar ? sizeAvatar : takeAll ? '40' : 30,
              height: sizeAvatar ? sizeAvatar : takeAll ? '40' : 30,
            }}
            alt={avatar || ''}
            src={GenerateUtil.url(avatar) || 'No Avatar'}
          />
          {name && (
            <Typography
              sx={{
                fontWeight: fontWeight ? fontWeight : 600,
                marginLeft: takeAll ? '10px' : '6px',
                fontSize: fontSizeName ? fontSizeName : '16px',
                maxWidth: takeAll ? '180px' : '120px',
                color: '#000000d9',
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
            marginTop: takeAll ? '1px' : '0',
            marginLeft: takeAll ? '10px' : '6px',
          }}
        >
          <UserAddress
            evmAddress={evmAddress as string}
            url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${evmAddress}`}
            evmAddresscolor={takeAll ? '#000000ad' : ''}
            fontSizeAddress={fontSizeAddress}
          />
        </Typography>
      )}
    </Stack>
  );
};
