'use client';

import { Box, SxProps, ToggleButtonGroup } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { AppGrid } from '../Grid';
import { IUserBotBtn } from '@/interface/user-interface/user-bot-btn-interface';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import { IUserFavoriteBtn } from '@/interface/user-interface/user-favorite-btn-interface';

export const RangeUserTabToggle = ({
  oState,
  width,
  createdBot = false,
  copiedBot = false,
  createdAlpha = false,
  ownedAlpha = false,
  favoriteAuthor = false,
  favoriteAlpha = false,
  favoriteBot = false,
  updateBot,
  updateAlpha,
  updateFavorite,
  totalSelect,
  sx,
}: {
  oState?: string;
  width?: number | string;
  lastMonth?: boolean;
  sinceDob?: boolean;
  createdBot?: boolean;
  copiedBot?: boolean;
  createdAlpha?: boolean;
  ownedAlpha?: boolean;
  favoriteAuthor?: boolean;
  favoriteAlpha?: boolean;
  favoriteBot?: boolean;
  updateBot?: (btn: string) => void;
  updateAlpha?: (btn: string) => void;
  updateFavorite?: (btn: string) => void;
  totalSelect: number;
  sx?: SxProps;
}) => {
  const t = useTranslations('index');
  const [state, setState] = useState<string | null>(oState || '1');
  const router = useRouter();

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    setState(newAlignment || state);

    if (
      newAlignment &&
      updateBot &&
      Object.values(IUserBotBtn).includes(newAlignment as IUserBotBtn)
    ) {
      updateBot(newAlignment);
    }

    if (
      newAlignment &&
      updateAlpha &&
      Object.values(IUserAlphaBtn).includes(newAlignment as IUserAlphaBtn)
    ) {
      if (newAlignment === IUserAlphaBtn.ONWED_ALPHA) {
        router.push(`/user?tab=ALPHA&subtab1=${IUserAlphaBtn.ONWED_ALPHA}`);
      } else {
        router.push(`/user?tab=ALPHA`);
      }
      updateAlpha(newAlignment);
    }
    if (
      newAlignment &&
      updateFavorite &&
      Object.values(IUserFavoriteBtn).includes(newAlignment as IUserFavoriteBtn)
    ) {
      updateFavorite(newAlignment);
    }
  };

  return (
    <Box sx={{ maxWidth: width || '100%', width: '100%', ...sx, zIndex: 1 }}>
      <ToggleButtonGroup
        value={state}
        className='app-toggle'
        exclusive
        onChange={handleChangeState}
        aria-label='Range time - toggle'
      >
        <AppGrid container>
          {createdBot && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='created_bot' aria-label='2'>
                {t('created_bot')}
              </ToggleButton>
            </AppGrid>
          )}
          {copiedBot && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='copied_bot' aria-label='2'>
                {t('copied_bot')}
              </ToggleButton>
            </AppGrid>
          )}
          {createdAlpha && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='created_alpha' aria-label='2'>
                {t('created_alpha')}
              </ToggleButton>
            </AppGrid>
          )}
          {ownedAlpha && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='owned_alpha' aria-label='2'>
                {t('owned_alpha')}
              </ToggleButton>
            </AppGrid>
          )}
          {favoriteAuthor && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='author' aria-label='2'>
                {t('author')}
              </ToggleButton>
            </AppGrid>
          )}
          {favoriteBot && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='bot' aria-label='2'>
                {t('bot')}
              </ToggleButton>
            </AppGrid>
          )}
          {favoriteAlpha && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='alpha' aria-label='2'>
                {t('alpha')}
              </ToggleButton>
            </AppGrid>
          )}
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
