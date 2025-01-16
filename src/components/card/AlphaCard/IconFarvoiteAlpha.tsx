import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { useFavoriteAlpha } from '@/hooks/use-favorite-alpha';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';
import { useTranslations } from 'next-intl';
import { toast } from 'react-toastify';

export const IconFavoriteAlpha = ({ id, status }) => {
  const { handleFavoriteAlpha } = useFavoriteAlpha();
  const { myProfile } = useAppSelector(getUserSlice);
  const t = useTranslations('index');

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
        if (status == AlphaStatus.APPROVE) {
          e.preventDefault();
          HelperUtil.checkLogin(() =>
            handleFavoriteAlpha(myProfile?.userFavorite?.alphaIds || [], id)
          );
        } else {
          e.preventDefault();
          toast.error(t('alpha_approve_favorite'));
        }
      }}
    />
  );
};
