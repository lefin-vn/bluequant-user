'use client';

import { AlphaCard } from '@/components/card/AlphaCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { ModalBuyAlpha } from '@/components/modal/ModalBuyAlpha';
import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { useVisible } from '@/hooks/use-visible';
import { Grid2Props } from '@mui/material';
import React, { useState } from 'react';
import LazyLoad from 'react-lazyload';
export interface AlphaCardProps {
  enableCheckBox?: boolean;
  enableFollowHeart?: boolean;
  isChecked?: boolean;
  showBtnBuy?: boolean;
  haveOwned?: boolean;
  haveCreated?: boolean;
  isOnProfile?: boolean;
  unCheckedRed?: boolean;
  openModalBuyAlpha?: () => void;
  handleBuyAlpha?: (alpha: AlphaPerformanceDto) => void;
  onCheckSelect?: (alphas: AlphaPerformanceDto, checked: boolean) => void;
}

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
  alphas: AlphaDto[];
  applyDefault?: boolean;
  overflowLazyLoad?: boolean;
  itemProps?: Grid2Props;
  alphaCardProps?: AlphaCardProps;
  isOnProfile?: boolean;
  alphasChecked?: AlphaDto[];
} & Grid2Props) => {
  console.log('Re-render: ');
  const defaultXs = applyDefault ? 12 : undefined;
  const defaultSm = applyDefault ? 4 : undefined;

  const [chooseBuyAlpha, setChooseBuyAlpha] = useState<AlphaDto>();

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
                offset={200}
              >
                <AlphaCard
                  alpha={alpha}
                  alphaPerformance={
                    alpha?.alphaPerformance as AlphaPerformanceDto
                  }
                  openModalBuyAlpha={openModalBuyAlpha}
                  handleBuyAlpha={(alpha) => {
                    setChooseBuyAlpha(alpha);
                  }}
                  isOnProfile={isOnProfile}
                  isChecked={alphasChecked?.some((a) => a.id === alpha.id)}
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
          alpha={chooseBuyAlpha}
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
