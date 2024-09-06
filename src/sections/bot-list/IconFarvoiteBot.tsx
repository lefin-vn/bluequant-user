import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { useFavoriteBot } from '@/hooks/use-favorite-bot';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';

export const IconFavoriteBot = ({ id }) => {
  const { handleFavoriteBot } = useFavoriteBot();
  const { checkLogin } = useVerifyLogin();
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
      onClick={checkLogin(() =>
        handleFavoriteBot(myProfile?.userFavorite?.botIds || [], id)
      )}
    />
  );
};
