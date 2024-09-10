import { NavigationLink } from '@/components/NavigationLink';
import { AppCheckbox } from '@/components/input/Checkbox';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import { Avatar, Box, Stack } from '@mui/material';
import { IconCreated } from './IconCreated';
import { IconFavoriteAlpha } from './IconFarvoiteAlpha';
import { AlphaTopInfoProps } from './interface';
import { AlphaNameText, CreatorNameText } from './style';

export const AlphaTopInfo = ({
  alpha,
  myProfile,
  enableCheckBox,
  enableFollowHeart,
  onCheckSelect,
  isChecked,
  unCheckedRed,
}: AlphaTopInfoProps) => {
  const ownerAlpha = HelperUtil.generateOwnerAlpha(
    myProfile?.id,
    alpha?.creator,
    alpha?.owner
  );

  const handleCheck = (value: boolean) => {
    onCheckSelect && onCheckSelect(alpha as any, value);
  };

  return (
    <Stack justifyContent='space-between'>
      <Stack alignItems='center' spacing={1}>
        <Avatar
          src={GenerateUtil.url(alpha?.avatar) || Constants.defaultAlphaImage}
          sx={{
            width: 38,
            height: 38,
          }}
          alt={`alpha ${alpha?.name} avatar`}
        />
        <Box>
          <NavigationLink
            href={`/alpha/${alpha?.slug}_${alpha?.id}`}
            style={{ textDecoration: 'none' }}
          >
            <AlphaNameText
              title={alpha?.name}
              className='ellipsis'
              component='h2'
            >
              {alpha?.name || 'Unknown'}
            </AlphaNameText>
          </NavigationLink>
          <Stack>
            <NavigationLink
              href={
                GenerateUtil.isMyProfile(
                  myProfile?.id,
                  alpha?.owner?.id || alpha?.creator?.id
                )
                  ? `/my-profile`
                  : GenerateUtil.genUserUrl(alpha?.owner || alpha?.creator)
              }
              style={{
                textDecoration: 'none',
                color: 'unset',
              }}
            >
              <CreatorNameText component='h3'>
                {ownerAlpha?.name || alpha?.creator?.name}
              </CreatorNameText>
            </NavigationLink>

            {HelperUtil.isCreatorByYou(myProfile?.id, alpha?.creator?.id) && (
              <IconCreated />
            )}
          </Stack>
        </Box>
      </Stack>
      {enableCheckBox && (
        <AppCheckbox
          noMarginRight
          isChecked={isChecked}
          onChange={handleCheck}
          unCheckedRed={unCheckedRed}
        />
      )}
      {enableFollowHeart && <IconFavoriteAlpha id={alpha?.id} />}
    </Stack>
  );
};
