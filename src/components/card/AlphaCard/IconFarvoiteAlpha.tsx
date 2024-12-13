import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { useFavoriteAlpha } from '@/hooks/use-favorite-alpha';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';

export const IconFavoriteAlpha = ({ id }) => {
  const { handleFavoriteAlpha } = useFavoriteAlpha();
  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <AppSvgIcon
      height={24}
      width={24}
      icon={
        (myProfile?.userFavorite?.alphaIds || []).includes(id) ? (
          <HeartFillSvg />
        ) : (
          <HeartBorderSvg />
        )
      }
      onClick={(e) => {
        e.preventDefault();
        HelperUtil.checkLogin(() =>
          handleFavoriteAlpha(myProfile?.userFavorite?.alphaIds || [], id)
        );
      }}
    />
  );
};
