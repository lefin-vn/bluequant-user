import {
  UserDto,
  UserFavoriteDto,
  UserStatisticDto,
} from '@/dto/user-dto/user-dto';
import { Divider } from '@mui/material';
import React from 'react';
import { AuthorCardActionBottom } from './AuthorCardActionBottom';
import { AuthorCardAvatarAndBanner } from './AuthorCardAvatarAndBanner';
import { AuthorCardInfo } from './AuthorCardInfo';
import { AuthorCardName } from './AuthorCardName';
import { AuthorCardStatistic } from './AuthorCardStatistic';
import { StyleAuthorCard, StyleCard, StyleCardContent } from './style';
import { MainNavigation } from '../AlphaCard/style';
import { GenerateUtil } from '@/utils/generate';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';

interface IAuthorCardProps {
  user?: UserDto;
  userStatistic?: UserStatisticDto;
  userFavorite?: UserFavoriteDto;
}

export const AuthorCardComponent = ({
  user,
  userStatistic,
  userFavorite,
}: IAuthorCardProps) => {
  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <StyleAuthorCard className='cm-hv-card'>
      <MainNavigation
        href={
          GenerateUtil.isMyProfile(myProfile?.id, user?.id)
            ? `/my-profile`
            : GenerateUtil.genUserUrl(user)
        }
      >
        <StyleCard>
          <AuthorCardAvatarAndBanner
            coverPhoto={user?.coverPhoto}
            avatar={user?.avatar}
          />
          <StyleCardContent>
            <AuthorCardName user={user} />
            <AuthorCardInfo
              evmAddress={user?.evmAddress}
              userFavorite={userFavorite}
            />
            <Divider sx={{ margin: '12px 0' }} />
            <AuthorCardStatistic userStatistic={userStatistic} />
          </StyleCardContent>
        </StyleCard>
        {user && <AuthorCardActionBottom author={user} />}
      </MainNavigation>
    </StyleAuthorCard>
  );
};

const areEqual = (prevProps: IAuthorCardProps, nextProps: IAuthorCardProps) => {
  return prevProps.user === nextProps.user;
};

export const AuthorCard = React.memo(AuthorCardComponent, areEqual);
