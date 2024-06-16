import { Typography } from '@mui/material';
import { Fragment } from 'react';

export function ReturnDirectionShare({ percentage }: { percentage: number }) {
  return (
    <Fragment>
      {percentage >= 0 && (
        <Typography variant={'body2' as any} sx={{ color: '#0F8A6F' }}>
          {`${percentage}%`}
        </Typography>
      )}
      {percentage < 0 && (
        <Typography variant={'body2' as any} sx={{ color: '#D2311B' }}>
          {`${percentage}%`}
        </Typography>
      )}
    </Fragment>
  );
}
