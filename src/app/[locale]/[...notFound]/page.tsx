'use client';

import { Stack, Typography } from '@mui/material';

export default function NotFoundPage() {
  return (
    <Stack
      sx={{ height: '100vh' }}
      direction='column'
      alignItems='center'
      justifyContent='center'
      gap={2}
    >
      <Typography variant='h3'>Not Found</Typography>
    </Stack>
  );
}
