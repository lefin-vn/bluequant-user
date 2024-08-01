'use client';

import { AlphaCard, IAlphaCardProps } from '@/components/card/AlphaCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { ModalBuyAlpha } from '@/components/modal/ModalBuyAlpha';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { useVisible } from '@/hooks/use-visible';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { GenerateUtil } from '@/utils/generate';
import { Grid2Props } from '@mui/material';
import React, { useMemo, useState } from 'react';
import LazyLoad from 'react-lazyload';

const CardAlphaGridShareLazy = ({
  alphas,
  itemProps,
  applyDefault = false,
  alphaCardProps,
  spacing,
  isOnProfile = false,
  alphasChecked,
  overflowLazyLoad = false,
  ...containerProps
}: {
  alphas: AlphaPerformanceDto[];
  applyDefault?: boolean;
  overflowLazyLoad?: boolean;
  itemProps?: Grid2Props;
  alphaCardProps?: IAlphaCardProps;
  isOnProfile?: boolean;
  alphasChecked?: AlphaPerformanceDto[];
} & Grid2Props) => {
  const defaultXs = applyDefault ? 12 : undefined;
  const defaultSm = applyDefault ? 4 : undefined;

  const [chooseBuyAlpha, setChooseBuyAlpha] = useState<AlphaPerformanceDto>();
  const { myProfile } = useAppSelector(getUserSlice);

  const {
    open: visibleModalBuyAlpha,
    handleOpen: openModalBuyAlpha,
    handleClose: closeModalBuyAlpha,
  } = useVisible();

  return (
    <AppGrid container spacing={spacing ? spacing : 2} {...containerProps}>
      {!alphas || alphas?.length == 0 ? (
        <EmptyData />
      ) : (
        React.Children.toArray(
          alphas?.map((alpha, index) => (
            <AppGrid
              xs={itemProps?.xs || defaultXs}
              sm={itemProps?.sm || defaultSm}
            >
              <LazyLoad
                style={{ height: '100%' }}
                height={200}
                overflow={overflowLazyLoad}
              >
                <AlphaCard
                  alphaPerformance={alpha}
                  haveOwned={GenerateUtil.isOwnerAlpha(
                    myProfile?.id,
                    alpha?.alpha
                  )}
                  haveCreated={myProfile?.id === alpha?.alpha?.creator?.id}
                  openModalBuyAlpha={openModalBuyAlpha}
                  handleBuyAlpha={(alpha) => {
                    setChooseBuyAlpha(alpha);
                  }}
                  isOnProfile={isOnProfile}
                  isChecked={alphasChecked?.some(
                    (a) => a.alpha?.id === alpha.alpha?.id
                  )}
                  {...alphaCardProps}
                />
              </LazyLoad>
            </AppGrid>
          ))
        )
      )}
      {chooseBuyAlpha && (
        <ModalBuyAlpha
          open={visibleModalBuyAlpha}
          handleClose={closeModalBuyAlpha}
          alphaPerformance={chooseBuyAlpha}
        />
      )}
    </AppGrid>
  );
};

const areEqual = (prevProps, nextProps) => {
  return (
    prevProps.alphas === nextProps.alphas &&
    prevProps.alphasChecked === nextProps.alphasChecked
  );
};
export const CardAlphaGridShare = React.memo(CardAlphaGridShareLazy, areEqual);
