'use client';

import { AlphaCard, IAlphaCardProps } from '@/components/card/AlphaCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { AlphaContext } from '@/context/AlphaContext';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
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
            haveOwned={isOwned ? true : index % 3 === 0}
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
