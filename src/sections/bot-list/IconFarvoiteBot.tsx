import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { useFavoriteBot } from '@/hooks/use-favorite-bot';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';

export const IconFavoriteBot = ({ id, preventDefault }) => {
  const { handleFavoriteBot } = useFavoriteBot();
  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <AppSvgIcon
      height={24}
      width={24}
      icon={
        (myProfile?.userFavorite?.botIds || []).includes(id) ? (
          <HeartFillSvg />
        ) : (
          <HeartBorderSvg />
        )
      }
      onClick={(e) => {
        preventDefault && e.preventDefault();
        HelperUtil.checkLogin(() =>
          handleFavoriteBot(myProfile?.userFavorite?.botIds || [], id)
        );
      }}
    />
  );
};
