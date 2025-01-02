import { UserAddress } from '@/common/user/UserAddress';
import { UserFavoriteDto } from '@/dto/user-dto/user-dto';
import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

export const AuthorCardInfo = ({
  userFavorite,
  evmAddress,
}: {
  userFavorite?: UserFavoriteDto;
  evmAddress?: string;
}) => {
  const t = useTranslations('index');

  return (
    <Stack flexDirection='column' justifyContent='center' alignItems='center'>
      <Typography variant={'body2' as any} color='black' className='hover'>
        {t('favorites_val', {
          value: userFavorite?.followerIds?.length || 0,
        })}
      </Typography>

      <UserAddress
        evmAddress={evmAddress as string}
        url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${evmAddress}`}
        showTooltip
        preventDefault
      />
    </Stack>
  );
};
