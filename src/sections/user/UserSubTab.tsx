import { AppGrid } from '@/components/Grid';
import { RangeUserTabToggle } from '@/components/toggle/RangeUserTabToggle';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import {
  IUserBotBtn,
  IUserCreatedBotBtn,
} from '@/interface/user-interface/user-bot-btn-interface';
import { IUserFavoriteBtn } from '@/interface/user-interface/user-favorite-btn-interface';
import { IUserPageTab } from '@/interface/user-interface/user-tab-interface';
import {
  changeAlphaBtn,
  changeBotBtn,
  changeFavoriteBtn,
  getUserTabSlice,
} from '@/redux/slices/user-tab-slice';
import { useAppSelector } from '@/redux/store';
import { Box, Stack, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import React, { Fragment } from 'react';
import { useDispatch } from 'react-redux';

export const UserSubTab = ({ tab }: { tab: IUserPageTab }) => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const t = useTranslations('index');
  const { userBotBtn, userCreatedBotBtn, userAlphaBtn, userFavoriteBtn } =
    useAppSelector(getUserTabSlice);
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const search = searchParams?.get('subtab1');
  return (
    <Fragment>
      {tab === IUserPageTab.BOT && (
        <Stack
          sx={{ ...(isSmDown ? { pl: 0, px: 2, pb: 3 } : { px: 3, py: 2 }) }}
          justifyContent='space-between'
          direction={isSmDown ? 'column' : 'row'}
        >
          <RangeUserTabToggle
            oState={userBotBtn}
            width={isSmDown ? '100%' : 300}
            createdBot
            copiedBot
            updateBot={(btn) => {
              dispatch(
                changeBotBtn({
                  userBotBtn: btn as IUserBotBtn,
                  userCreatedBotBtn,
                })
              );
            }}
            totalSelect={2}
          />
          {userBotBtn === IUserBotBtn.CREATED_BOT && (
            <Box
              sx={{
                width: isSmDown ? '100%' : 300,
                ...(isSmDown && { mt: 1.5 }),
              }}
            >
              <AppGrid
                container
                sx={{ textAlign: 'center', cursor: 'pointer' }}
              >
                {React.Children.toArray(
                  Object.values(IUserCreatedBotBtn).map(
                    (cCreatedBotBtn, index) => (
                      <AppGrid key={index} xs={6}>
                        <Box
                          sx={{
                            py: 0.75,
                            ...(userCreatedBotBtn === cCreatedBotBtn && {
                              background: '#EFEFEF',
                              borderRadius: '8px',
                            }),
                          }}
                          onClick={() =>
                            dispatch(
                              changeBotBtn({
                                userBotBtn,
                                userCreatedBotBtn: cCreatedBotBtn,
                              })
                            )
                          }
                        >
                          <Typography
                            variant={'body2Semi' as any}
                            sx={{ color: '#494E5B' }}
                          >
                            {t(cCreatedBotBtn as any)}
                          </Typography>
                        </Box>
                      </AppGrid>
                    )
                  )
                )}
              </AppGrid>
            </Box>
          )}
        </Stack>
      )}
      {tab === IUserPageTab.FAVORITE && (
        <Stack
          sx={{ ...(isSmDown ? { pl: 0, px: 2, pb: 3 } : { px: 3, py: 2 }) }}
          justifyContent='space-between'
          direction={isSmDown ? 'column' : 'row'}
        >
          <RangeUserTabToggle
            oState={userFavoriteBtn}
            width={isSmDown ? '100%' : 530}
            favoriteAuthor
            favoriteBot
            favoriteAlpha
            updateFavorite={(btn) => {
              dispatch(
                changeFavoriteBtn({ userFavoriteBtn: btn as IUserFavoriteBtn })
              );
            }}
            totalSelect={3}
          />
        </Stack>
      )}
      {tab === IUserPageTab.ALPHA && (
        <Stack
          sx={{ ...(isSmDown ? { pl: 0, px: 2, pb: 3 } : { px: 3, py: 2 }) }}
          justifyContent='space-between'
          direction={isSmDown ? 'column' : 'row'}
        >
          <RangeUserTabToggle
            oState={
              search === IUserAlphaBtn.ONWED_ALPHA && search !== null
                ? IUserAlphaBtn.ONWED_ALPHA
                : IUserAlphaBtn.CREATED_ALPHA
            }
            width={isSmDown ? '100%' : 300}
            createdAlpha
            ownedAlpha
            updateAlpha={(btn) => {
              dispatch(changeAlphaBtn({ userAlphaBtn: btn as IUserAlphaBtn }));
            }}
            totalSelect={2}
          />
        </Stack>
      )}
    </Fragment>
  );
};
