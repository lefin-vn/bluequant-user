'use client';

import { AlphaCard } from '@/components/card/AlphaCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { ModalBuyAlpha } from '@/components/modal/ModalBuyAlpha';
import { AlphaDto, AlphaStatisticDto } from '@/dto/alpha-dto/alpha-dto';
import { useVisible } from '@/hooks/use-visible';
import { Grid2Props, Theme, useMediaQuery } from '@mui/material';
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
  handleBuyAlpha?: (alpha: AlphaStatisticDto) => void;
  onCheckSelect?: (alphas: AlphaStatisticDto, checked: boolean) => void;
}

export const CardAlphaGridShare = ({
  alphas,
  itemProps,
  applyDefault = false,
  alphaCardProps,
  spacing,
  isOnProfile = false,
  alphasChecked,
  overflowLazyLoad = false,
  isLazyLoad = false,
  ...containerProps
}: {
  alphas: AlphaDto[];
  applyDefault?: boolean;
  overflowLazyLoad?: boolean;
  itemProps?: Grid2Props;
  alphaCardProps?: AlphaCardProps;
  isOnProfile?: boolean;
  isLazyLoad?: boolean;
  alphasChecked?: AlphaDto[];
} & Grid2Props) => {
  console.log('Re-render: ', alphas);
  const defaultXs = applyDefault ? 12 : undefined;
  const defaultSm = applyDefault ? 4 : undefined;

  const [chooseBuyAlpha, setChooseBuyAlpha] = useState<AlphaDto>();

  const {
    open: visibleModalBuyAlpha,
    handleOpen: openModalBuyAlpha,
    handleClose: closeModalBuyAlpha,
  } = useVisible();

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const renderContent = (alpha: AlphaDto) => {
    return (
      <AlphaCard
        alpha={alpha}
        alphaStatistic={alpha?.alphaStatistic as AlphaStatisticDto}
        openModalBuyAlpha={openModalBuyAlpha}
        handleBuyAlpha={(alpha) => {
          setChooseBuyAlpha(alpha);
        }}
        isOnProfile={isOnProfile}
        isChecked={alphasChecked?.some((a) => a.id === alpha.id)}
        {...alphaCardProps}
        isMonthDataPnl={isLazyLoad}
      />
    );
  };
  return (
    <AppGrid container spacing={spacing ? spacing : 2} {...containerProps}>
      {!alphas || alphas?.length == 0 ? (
        <EmptyData />
      ) : (
        React.Children.toArray(
          alphas?.map((alpha) => (
            <AppGrid
              xs={itemProps?.xs || defaultXs}
              sm={itemProps?.sm || defaultSm}
            >
              {isLazyLoad ? (
                <LazyLoad
                  height={200}
                  offset={200}
                  once
                  overflow={overflowLazyLoad}
                  style={{ width: '100%' }}
                >
                  {renderContent(alpha)}
                </LazyLoad>
              ) : (
                renderContent(alpha)
              )}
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

// const areEqual = (prevProps, nextProps) => {
//   return (
//     prevProps.alphas === nextProps.alphas &&
//     prevProps.alphasChecked === nextProps.alphasChecked
//   );
// };

// export const CardAlphaGridShare = React.memo(CardAlphaGridShareLazy);
