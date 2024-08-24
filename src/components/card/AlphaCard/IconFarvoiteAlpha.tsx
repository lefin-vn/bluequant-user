import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { useFavoriteAlpha } from '@/hooks/use-favorite-alpha';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';

export const IconFavoriteAlpha = ({ id }) => {
  const { handleFavoriteAlpha } = useFavoriteAlpha();
  const { checkLogin } = useVerifyLogin();

  const { alphaFavorite } = useAppSelector(getAlphaSlice);

  return (
    <AppSvgIcon
      height={24}
      width={24}
      icon={alphaFavorite.includes(id) ? <HeartFillSvg /> : <HeartBorderSvg />}
      onClick={checkLogin(() => handleFavoriteAlpha(alphaFavorite, id))}
    />
  );
};
