import { CopyIcon } from '@/components/icon/CopyIcon';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { UserFavoriteDto } from '@/dto/user-dto/user-dto';
import { FormatUtil } from '@/utils/format';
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
      <Typography variant={'body2' as any}>
        {t('favorites_val', {
          value: userFavorite?.followerIds?.length || 0,
        })}
      </Typography>
      <Stack justifyContent='center' alignItems='center' mt={1}>
        <Typography
          variant={'body2Semi' as any}
          color='text.primary'
          sx={{ fontSize: '13px' }}
        >
          <AppTooltip className='primary' title={evmAddress} arrow>
            <a
              href={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${evmAddress}`}
              target='_blank'
              rel='noopener noreferrer'
              className='hover'
              style={{ textDecoration: 'none', color: '#000000ad' }}
            >
              {FormatUtil.ellipsisAddress(evmAddress as any)}
            </a>
          </AppTooltip>
        </Typography>

        <AppTooltip title={'Copy'} className='primary' arrow>
          <CopyIcon CopyValue={evmAddress} />
        </AppTooltip>
      </Stack>
    </Stack>
  );
};
