'use client';
import styled from '@emotion/styled';
import { AppSvgIcon } from './icon/SvgIcon';
import { IconNoDataYet } from './svgs/IconNoDataYet';
import { Stack } from '@mui/material';
const BoxEmptyData = styled('div')(({ theme }) => ({
  minHeight: 100,
  width: '100%',
  borderRadius: '8px',
  padding: '24px',
}));
export function EmptyData() {
  return (
    <BoxEmptyData>
      <Stack
        direction={'column'}
        alignItems={'center'}
        spacing={1}
        justifyContent={'center'}
      >
        <AppSvgIcon width={60} height={60} icon={<IconNoDataYet />} />
        <div>
          <b style={{ color: '#6F767E', fontSize: '14px' }}>No data yet</b>
        </div>
      </Stack>
    </BoxEmptyData>
  );
}
