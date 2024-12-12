import { CopyIcon } from '@/components/icon/CopyIcon';
import { NavigationLink } from '@/components/NavigationLink';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { FormatUtil } from '@/utils/format';
import { Stack, Typography } from '@mui/material';

export const UserAddress = ({
  showTooltip = false,
  evmAddress,
  url,
  evmAddresscolor = '',
  fontSizeAddress,
  fontWeightAddress,
  linkToAuthor = false,
  preventDefault,
}: {
  showTooltip?: boolean;
  linkToAuthor?: boolean;
  evmAddress: string;
  url: string;
  evmAddresscolor?: string;
  fontSizeAddress?: number;
  fontWeightAddress?: number;
  preventDefault?: boolean;
}) => {
  return (
    <Stack alignItems='center'>
      <Typography
        variant={'body2Semi' as any}
        color='text.primary'
        fontSize={fontSizeAddress || 14}
        fontWeight={fontWeightAddress ? fontWeightAddress : 600}
        onClick={(e) => e.stopPropagation()}
      >
        {linkToAuthor ? (
          <NavigationLink
            href={url}
            style={{ textDecoration: 'none', color: 'unset' }}
          >
            {FormatUtil.ellipsisAddress(evmAddress as any)}
          </NavigationLink>
        ) : (
          <>
            {showTooltip ? (
              <AppTooltip className='primary' title={evmAddress} arrow>
                <a
                  href={url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='hover'
                  style={{
                    textDecoration: 'none',
                    color: evmAddresscolor ? evmAddresscolor : '#000000d9',
                  }}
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
                style={{
                  textDecoration: 'none',
                  color: evmAddresscolor ? evmAddresscolor : '#000000d9',
                }}
              >
                {FormatUtil.ellipsisAddress(evmAddress as any)}
              </a>
            )}
          </>
        )}
      </Typography>

      <AppTooltip title={'Copy'} className='primary' arrow>
        <CopyIcon CopyValue={evmAddress} preventDefault={preventDefault} />
      </AppTooltip>
    </Stack>
  );
};
