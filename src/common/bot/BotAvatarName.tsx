import { NavigationLink } from '@/components/NavigationLink';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { Avatar, Stack, Typography } from '@mui/material';

export const BotAvatarName = ({
  slug,
  name,
  botId,
  avatar,
  sizeAvatar,
  fontSizeName,
  maxWidthName,
}: {
  slug?: string;
  name?: string;
  botId?: number;
  avatar?: string;
  sizeAvatar?: number;
  fontSizeName?: number;
  maxWidthName?: number;
}) => {
  const linkToDetail = slug ? `/bot/${slug}_${botId}` : `/bot/${botId}`;
  return (
    <Stack justifyContent='center' alignItems='center'>
      <NavigationLink
        href={linkToDetail}
        style={{
          textDecoration: 'none',
          color: 'unset',
        }}
      >
        <Stack alignItems='center'>
          <Avatar
            sx={{
              width: sizeAvatar ? sizeAvatar : 30,
              height: sizeAvatar ? sizeAvatar : 30,
            }}
            alt={'bot avatar'}
            src={GenerateUtil.url(avatar) || Constants.defaultAlphaImage}
          />
          <Typography
            sx={{
              fontWeight: 600,
              marginLeft: '6px',
              fontSize: fontSizeName ? fontSizeName : '16px',
              maxWidth: maxWidthName ? maxWidthName : '120px',
              color: '#000000d9',
            }}
            className='ellipsis'
          >
            {name}
          </Typography>
        </Stack>
      </NavigationLink>
    </Stack>
  );
};
