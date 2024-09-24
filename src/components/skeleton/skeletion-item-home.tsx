import { GenerateUtil } from '@/utils/generate';
import { Box, Skeleton, Stack } from '@mui/material';
import { AppGrid } from '../Grid';

export const SkeletonItemHome = () => {
  const skeletonItems = GenerateUtil.generateSkeletonArray(8);

  return (
    <AppGrid container spacing={2}>
      {skeletonItems.map((_, index) => (
        <AppGrid xs={12} sm={6} md={3} key={index}>
          <Box>
            <Stack alignItems='center' spacing={1}>
              <Skeleton variant='circular' width={40} height={40} />

              <Skeleton variant='text' width='40%' height={40} />
            </Stack>

            <Stack alignItems='center' spacing={1}>
              <Skeleton variant='text' width='50%' height={80} />

              <Skeleton variant='text' width='50%' height={80} />
            </Stack>

            <Skeleton variant='rectangular' width='100%' height={120} />
          </Box>
        </AppGrid>
      ))}
    </AppGrid>
  );
};
