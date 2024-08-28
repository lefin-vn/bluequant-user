import { CopyIcon } from '@/components/icon/CopyIcon';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { FormatUtil } from '@/utils/format';
import { Stack, Typography } from '@mui/material';

export const UserAddress = ({
  showTooltip = false,
  evmAddress,
  url,
}: {
  showTooltip?: boolean;
  evmAddress: string;
  url: string;
}) => {
  return (
    <Stack alignItems='center'>
      <Typography variant={'body2Semi' as any} color='text.primary'>
        {showTooltip ? (
          <AppTooltip className='primary' title={evmAddress} arrow>
            <a
              href={url}
              target='_blank'
              rel='noopener noreferrer'
              className='hover'
              style={{ textDecoration: 'none', color: 'black' }}
            >
              {FormatUtil.ellipsisAddress(evmAddress as any)}
            </a>
          </AppTooltip>
        ) : (
          <a
            href={url}
            target='_blank'
            rel='noopener noreferrer'
            className='hover'
            style={{ textDecoration: 'none', color: '#000000ad' }}
          >
            {FormatUtil.ellipsisAddress(evmAddress as any)}
          </a>
        )}
      </Typography>

      <AppTooltip title={'Copy'} className='primary' arrow>
        <CopyIcon CopyValue={evmAddress} />
      </AppTooltip>
    </Stack>
  );
};
