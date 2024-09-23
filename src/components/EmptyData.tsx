'use client';
import styled from '@emotion/styled';
import { AppSvgIcon } from './icon/SvgIcon';
import { IconNoDataYet } from './svgs/IconNoDataYet';
import { Box, Stack, SxProps } from '@mui/material';
import { useTranslations } from 'next-intl';
export function EmptyData({ sx }: { sx?: SxProps }) {
  const t = useTranslations('index');
  return (
    <Box
      sx={{
        minHeight: 100,
        width: '100%',
        borderRadius: '8px',
        padding: '24px',
        ...sx,
      }}
    >
      <Stack
        direction={'column'}
        alignItems={'center'}
        spacing={1}
        justifyContent={'center'}
      >
        <AppSvgIcon width={60} height={60} icon={<IconNoDataYet />} />
        <div>
          <b style={{ color: '#6F767E', fontSize: '14px' }}>
            {t('no_data_yet')}
          </b>
        </div>
      </Stack>
    </Box>
  );
}
