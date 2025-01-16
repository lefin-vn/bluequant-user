import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { HeartBorderSvg } from '@/components/svgs/HeartBorder';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { useFavoriteBot } from '@/hooks/use-favorite-bot';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';
import { useTranslations } from 'next-intl';
import { toast } from 'react-toastify';

export const IconFavoriteBot = ({ bot, preventDefault }) => {
  const { handleFavoriteBot } = useFavoriteBot();
  const { myProfile } = useAppSelector(getUserSlice);
  const t = useTranslations('index');
  console.log(bot);
  return (
    <AppSvgIcon
      height={24}
      width={24}
      icon={
        (myProfile?.userFavorite?.botIds || []).includes(bot?.id) ? (
          <HeartFillSvg />
        ) : (
          <HeartBorderSvg />
        )
      }
      onClick={(e) => {
        if (bot?.approveStatus == 'APPROVE') {
          preventDefault && e.preventDefault();
          HelperUtil.checkLogin(() =>
            handleFavoriteBot(myProfile?.userFavorite?.botIds || [], bot?.id)
          );
        } else {
          e.preventDefault();
          toast.error(t('bot_approve_favorite'));
        }
      }}
    />
  );
};
