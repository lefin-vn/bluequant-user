import { Typography } from '@mui/material';
import { Fragment } from 'react';

export const ValueDirectionChartShare = ({
  percentage,
}: {
  percentage: number;
}) => {
  return (
    <Fragment>
      {percentage >= 0 ? (
        <Typography variant={'h4' as any} sx={{ color: '#0F8A6F' }}>
          {`+${percentage}%`}
        </Typography>
      ) : (
        <Typography variant={'h4' as any} sx={{ color: '#D2311B' }}>
          {`${percentage}%`}
        </Typography>
      )}
    </Fragment>
  );
};
