import { Avatar, Box, Stack, Chip } from '@mui/material';
import { useTranslations } from 'next-intl';
import {
  TypographyBody,
  TypographySub,
} from '../../sections/home-page/HomeTypography';
import Constants from '@/utils/constant';
import { NavigationLink } from '../NavigationLink';
import { UserDto } from '@/dto/user-dto/user-dto';
import { GenerateUtil } from '@/utils/generate';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { UserAddress } from '@/common/user/UserAddress';

const ColorBackground = (id: number) => {
  switch (id) {
    case 0:
      return '#FFD700';
    case 1:
      return '#e2e5e2';
    case 2:
      return '#f3bc86';
    default:
      return 'white';
  }
};

const ChipAuthorColumn = ({ label, id }: { label: any; id: number }) => {
  return (
    <Chip
      label={label}
      sx={{
        backgroundColor: ColorBackground(id),
        fontWeight: '600',
        fontSize: '12px',
        cursor: 'pointer',
        maxWidth: '140px',
        width: 'max-content',
        padding: '0 8px',
        height: '25px',
        '& .MuiChip-label': {
          padding: '0',
        },
      }}
      variant={id < 3 ? 'filled' : 'outlined'}
    />
  );
};
export const AvatarNameFollower = ({
  user,
  rankIndex,
}: {
  user: UserDto;
  rankIndex: number;
}) => {
  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <Stack
      alignItems='center'
      spacing={1}
      sx={{ minWidth: 136, maxWidth: 136, width: '100%' }}
    >
      <NavigationLink
        href={
          GenerateUtil.isMyProfile(myProfile?.id, user?.id)
            ? `/my-profile`
            : GenerateUtil.genUserUrl(user)
        }
        style={{ textDecoration: 'none' }}
      >
        <Avatar
          sx={{ width: 38, height: 38 }}
          alt={user?.avatar || ''}
          src={GenerateUtil.url(user?.avatar) || 'No Avatar'}
        />
      </NavigationLink>
      <Stack direction='column'>
        {user?.name ? (
          <NavigationLink
            href={
              GenerateUtil.isMyProfile(myProfile?.id, user?.id)
                ? `/my-profile`
                : GenerateUtil.genUserUrl(user)
            }
            style={{ textDecoration: 'none' }}
          >
            <ChipAuthorColumn label={user?.name} id={rankIndex} />
          </NavigationLink>
        ) : (
          <ChipAuthorColumn
            label={
              <UserAddress
                evmAddress={user?.evmAddress as string}
                url={
                  GenerateUtil.isMyProfile(myProfile?.id, user?.id)
                    ? `/my-profile`
                    : GenerateUtil.genUserUrl(user)
                }
                fontSizeAddress={11}
                linkToAuthor
              />
            }
            id={rankIndex}
          />
        )}
        <TypographySub component='span' sx={{ marginLeft: '3px' }}>
          {t('followers_val', {
            value: user?.userFavorite?.followerIds?.length || 0,
          })}
        </TypographySub>
      </Stack>
    </Stack>
  );
};
