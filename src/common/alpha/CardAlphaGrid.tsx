'use client';

import { AlphaCard, IAlphaCardProps } from '@/components/card/AlphaCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { AlphaContext } from '@/context/AlphaContext';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { Grid2Props } from '@mui/material';
import React, { useContext, useMemo } from 'react';

export const CardAlphaGridShare = ({
  alphas,
  itemProps,
  applyDefault = false,
  alphaCardProps,
  spacing,
  ...containerProps
}: {
  alphas: AlphaPerformanceDto[];
  applyDefault?: boolean;
  itemProps?: Grid2Props;
  alphaCardProps?: IAlphaCardProps;
} & Grid2Props) => {
  const defaultXs = applyDefault ? 12 : undefined;
  const defaultSm = applyDefault ? 4 : undefined;

  const { isOwned } = useContext(AlphaContext);
  const { myProfile } = useAppSelector(getUserSlice);

  const renderAlphaCards = useMemo(() => {
    if (!alphas || alphas?.length == 0) {
      return <EmptyData />;
    }
    return React.Children.toArray(
      alphas?.map((alpha, index) => (
        <AppGrid
          xs={itemProps?.xs || defaultXs}
          sm={itemProps?.sm || defaultSm}
        >
          <AlphaCard
            alphaPerformance={alpha}
            {...alphaCardProps}
            haveOwned={alpha?.alpha?.creator?.id == myProfile?.id}
          />
        </AppGrid>
      ))
    );
  }, [alphas, isOwned]);

  return (
    <AppGrid container spacing={spacing ? spacing : 2} {...containerProps}>
      {renderAlphaCards}
    </AppGrid>
  );
};
