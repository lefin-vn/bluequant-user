import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { CardMedia } from '@mui/material';
import { StyleCardAvatar, StyleCardHeader } from './style';

export const AuthorCardAvatarAndBanner = ({
  avatar,
  coverPhoto,
}: {
  avatar?: string;
  coverPhoto?: string;
}) => {
  return (
    <>
      <CardMedia
        component='img'
        src={GenerateUtil.url(coverPhoto) || Constants.defaultCoverPhoto}
        height='70'
      />
      <StyleCardHeader
        avatar={
          <StyleCardAvatar
            alt={avatar || ''}
            src={GenerateUtil.url(avatar) || ''}
            sx={{ width: 90, height: 90 }}
          />
        }
      />
    </>
  );
};
