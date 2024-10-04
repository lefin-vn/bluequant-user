'use client';

import { AlphaCard } from '@/components/card/AlphaCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { ModalBuyAlpha } from '@/components/modal/ModalBuyAlpha';
import { AlphaDto, AlphaStatisticDto } from '@/dto/alpha-dto/alpha-dto';
import { useVisible } from '@/hooks/use-visible';
import { Grid2Props, useMediaQuery, Theme } from '@mui/material';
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
              <LazyLoad
                style={{ height: '100%' }}
                height={200}
                overflow={overflowLazyLoad}
                offset={isSmDown ? 600 : 200}
              >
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

// const areEqual = (prevProps, nextProps) => {
//   return (
//     prevProps.alphas === nextProps.alphas &&
//     prevProps.alphasChecked === nextProps.alphasChecked
//   );
// };

// export const CardAlphaGridShare = React.memo(CardAlphaGridShareLazy);
