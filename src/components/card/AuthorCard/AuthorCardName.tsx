import { NavigationLink } from '@/components/NavigationLink';
import { UserDto } from '@/dto/user-dto/user-dto';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { GenerateUtil } from '@/utils/generate';
import { Typography } from '@mui/material';
import { StyleCardAuthorName } from './style';

export const AuthorCardName = ({ user }: { user?: UserDto }) => {
  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <StyleCardAuthorName>
      <NavigationLink
        href={
          GenerateUtil.isMyProfile(myProfile?.id, user?.id)
            ? `/my-profile`
            : GenerateUtil.genUserUrl(user)
        }
        style={{ textDecoration: 'none' }}
      >
        <Typography
          variant={'h5' as any}
          sx={{ minHeight: '40px', color: 'black' }}
          className='ellipsis'
        >
          {user?.name ? user.name : 'Unknown'}
        </Typography>
      </NavigationLink>
    </StyleCardAuthorName>
  );
};
