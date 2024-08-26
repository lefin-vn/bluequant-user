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
  return (
    <StyleAuthorCard className='cm-hv-card'>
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
    </StyleAuthorCard>
  );
};

const areEqual = (prevProps: IAuthorCardProps, nextProps: IAuthorCardProps) => {
  return prevProps.user === nextProps.user;
};

export const AuthorCard = React.memo(AuthorCardComponent, areEqual);
