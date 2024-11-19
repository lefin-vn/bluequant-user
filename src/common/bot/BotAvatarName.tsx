import { NavigationLink } from '@/components/NavigationLink';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { Avatar, Stack, Typography } from '@mui/material';

export const BotAvatarName = ({
  bot,
  sizeAvatar,
  fontSizeName,
  maxWidthName,
}: {
  bot: BotDto;
  sizeAvatar?: number;
  fontSizeName?: number;
  maxWidthName?: number;
}) => {
  return (
    <Stack justifyContent='center' alignItems='center'>
      <NavigationLink
        href={GenerateUtil.generateBotUrl(bot)}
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
            src={GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage}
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
            {GenerateUtil.generateBotName(bot)}
          </Typography>
        </Stack>
      </NavigationLink>
    </Stack>
  );
};
