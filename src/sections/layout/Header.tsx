'use client';

import { IconButtonSvg } from '@/components/button/IconButtonSvg';
import { AppContainer } from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { NavigationLink } from '@/components/NavigationLink';
import { HeaderMenuSvg } from '@/components/svgs/HeaderMenu';
import { MetamaskLogoSvg } from '@/components/svgs/Metamask';
import { ProfileSvg } from '@/components/svgs/Profile';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { useVisible } from '@/hooks/use-visible';
import { IntLink } from '@/navigation';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import {
  disconnectWallet,
  getWalletSlice,
  setRedirectUrl,
  WalletStatus,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import InfoIcon from '@mui/icons-material/Info';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import KeyIcon from '@mui/icons-material/Key';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import WalletIcon from '@mui/icons-material/Wallet';
import HistoryIcon from '@mui/icons-material/History';
import ArticleIcon from '@mui/icons-material/Article';
import {
  Box,
  Button,
  Divider,
  Hidden,
  IconButton,
  ListItemButton,
  ListItemIcon,
  listItemIconClasses,
  ListItemText,
  Popover,
  popoverClasses,
  Stack,
  styled,
  SxProps,
  Typography,
  typographyClasses,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { IThemeCustom } from '../theme/theme';
import { UserAvatar } from '../user/styles/user-component-style';
import { HeaderExpandMenu } from './HeaderExpandMenuMobile';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { usePathname } from 'next/navigation';

const NavLinkTopTypography = styled(NavigationLink)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral['600'],
  textDecoration: 'unset',
}));

const HeaderApp = styled('header')(({ theme }) => ({
  position: 'fixed',
  zIndex: 10,
  boxShadow: `0px 6px 30px 0 #ADADAD1A`,
  width: '100%',
  background: `#ffffff`,
}));

const WalletInfoContainer = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  height: 40,
  border: `1px solid #E7E7E1`,
  borderRadius: 8,
}));

const BoxMetamask = styled(Stack)(({ theme }) => ({
  height: '100%',
  width: 40,
  alignItems: 'center',
  justifyContent: 'center',
  borderRight: 'solid 1px #E7E7E1',
}));

const PopoverUserAnchor = styled(Popover)(({ theme }) => ({
  zIndex: `1000 !important`,
  [`& .${popoverClasses.paper}`]: {
    width: 312,
    top: `70px !important`,
    boxShadow: 'rgba(0, 0, 0, 0.2) 0px 6px 32px',
    borderRadius: 12,
    maxHeight: '60vh',
    overflow: 'auto',
    [`${theme.breakpoints.down('sm')}`]: {
      left: 'unset !important',
      right: 30,
    },
  } as SxProps,
}));

const PopoverUserMenuItem = styled(ListItemButton)(({ theme }) => ({
  padding: 10,
  [`& .${listItemIconClasses.root}`]: {
    minWidth: 32,
  } as SxProps,
  [`& .${typographyClasses.root}`]: {
    ...(theme as IThemeCustom).typography.bodyRegular,
    color: '#282736',
  },
})) as typeof ListItemButton;

const LogoImage = styled('img')(({ theme }) => ({
  width: 40,
  height: 40,
}));

export function Header({ height }) {
  const [openAccountMenu, setOpenDrawer] = useState<HTMLButtonElement | null>(
    null
  );
  const [openCreateMenu, setOpenCreateDrawer] =
    useState<HTMLButtonElement | null>(null);

  const { botTemporaries } = useAppSelector(getBotSlice);

  const {
    open: visibleExpandMenuMobile,
    handleOpen: openExpandMenuMobile,
    handleClose: closeExpandMenuMobile,
  } = useVisible();

  const {
    open: isOpenCreate,
    handleOpen: openCreate,
    handleClose: closeCreate,
  } = useVisible();
  const handleClick = (event: any) => {
    setOpenDrawer(event.currentTarget);
  };

  const handleClose = () => {
    setOpenDrawer(null);
  };
  const pathname = usePathname();
  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);
  const { wallet, status } = useAppSelector(getWalletSlice);
  const dispatch = useAppDispatch();
  const isConnected = HelperUtil.isConnectedWallet(status, wallet);

  const showConnectButton = status != WalletStatus.PAGE_NOT_LOADED && !wallet;

  const open = Boolean(openAccountMenu);
  const id = open ? 'account-popover' : undefined;
  const handleLoginRedirect = () => {
    dispatch(
      setModalFullLayout({
        visible: false,
        modalLayout: ModalLayout.SUGGEST_LOGIN,
      })
    );
  };
  return (
    <>
      <HeaderApp>
        <AppContainer sx={{ height }} maxWidth='xl'>
          <AppGrid
            alignItems='center'
            container
            justifyContent={{ xs: 'space-between' }}
            sx={{
              height: '100%',
            }}
          >
            <AppGrid
              display='flex'
              justifyContent='space-between'
              lg={7}
              md={8}
            >
              <Stack alignItems='center' spacing={8}>
                <NavigationLink href='/'>
                  <LogoImage src='/images/logo-80x80.png' />
                </NavigationLink>
                <Hidden smDown>
                  <Stack justifyContent='space-between' spacing={5}>
                    <NavLinkTopTypography
                      href='/'
                      className={pathname === '/author-list' ? 'active' : ''}
                    >
                      {t('label_home')}
                    </NavLinkTopTypography>
                    <NavLinkTopTypography
                      href='/bot-list'
                      className={pathname === '/bot-list' ? 'active' : ''}
                    >
                      {GenerateUtil.PluralMsg(t, 'bot')}
                    </NavLinkTopTypography>
                    <NavLinkTopTypography
                      href='/alpha-marketplace'
                      className={
                        pathname === '/alpha-marketplace' ? 'active' : ''
                      }
                    >
                      {GenerateUtil.PluralMsg(t, 'alpha')}
                    </NavLinkTopTypography>

                    <NavLinkTopTypography
                      href='/author-list'
                      className={pathname === '/author-list' ? 'active' : ''}
                    >
                      {GenerateUtil.PluralMsg(t, 'author')}
                    </NavLinkTopTypography>
                    <NavLinkTopTypography
                      href='/top-performers'
                      className={pathname === '/author-list' ? 'active' : ''}
                    >
                      {t('top_performers')}
                    </NavLinkTopTypography>
                  </Stack>
                </Hidden>
              </Stack>
              {/* <Hidden smDown>
                <Box>
                  <InputSearch sx={{ width: 350 }}>
                    <SearchIconWrapper>
                      <AppSvgIcon width={24} height={24} icon={<SearchSvg />} />
                    </SearchIconWrapper>
                    <InputIconSearch
                      sx={{
                        [`& .${inputBaseClasses.input}`]: {
                          height: 42,
                        },
                      }}
                      placeholder={`${t('search')}...`}
                      inputProps={{ 'aria-label': 'search' }}
                    />
                  </InputSearch>
                </Box>
              </Hidden> */}
            </AppGrid>
            {status != WalletStatus.LOADING && (
              <AppGrid lg={5} md={4} display='flex' justifyContent='flex-end'>
                <Stack alignItems='center' spacing={1}>
                  <Hidden smDown>
                    <Button
                      onClick={(e) => {
                        setOpenCreateDrawer(e.currentTarget);
                        HelperUtil.checkLogin(openCreate);
                      }}
                      className='custom'
                      variant='outlined'
                      sx={{ width: '100px', marginRight: '6px' }}
                    >
                      {t('submit')}
                    </Button>
                    <PopoverUserAnchor
                      id={id}
                      open={isOpenCreate}
                      anchorEl={openCreateMenu}
                      onClose={closeCreate}
                      disableScrollLock
                      anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                      }}
                      transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                      }}
                    >
                      <Box p={2}>
                        <PopoverUserMenuItem
                          LinkComponent={IntLink}
                          href='/create-alpha'
                        >
                          <ListItemIcon>
                            <AppSvgIcon
                              width={24}
                              height={24}
                              icon={<InsertChartIcon />}
                            />
                          </ListItemIcon>
                          <ListItemText>{t('create_alpha')}</ListItemText>
                        </PopoverUserMenuItem>

                        <Stack justifyContent={'space-between'}>
                          <PopoverUserMenuItem
                            LinkComponent={IntLink}
                            href='/create-bot'
                            disabled={botTemporaries.length >= 3}
                          >
                            <ListItemIcon>
                              <AppSvgIcon
                                width={24}
                                height={24}
                                icon={<SmartToyIcon />}
                              />
                            </ListItemIcon>
                            <ListItemText>{t('create_bot')}</ListItemText>
                          </PopoverUserMenuItem>
                          {botTemporaries.length >= 3 && (
                            <AppTooltip
                              title={t('warning_max_temporary')}
                              className='white-color'
                              arrow
                            >
                              <IconButton>
                                <InfoIcon />
                              </IconButton>
                            </AppTooltip>
                          )}
                        </Stack>
                      </Box>
                    </PopoverUserAnchor>
                  </Hidden>

                  {isConnected && (
                    <>
                      <Hidden smDown>
                        <WalletInfoContainer>
                          <BoxMetamask>
                            <AppSvgIcon
                              width={32}
                              height={32}
                              icon={<MetamaskLogoSvg />}
                            />
                          </BoxMetamask>
                          <Box>
                            <Typography
                              px={1.5}
                              variant={'body2Semi' as any}
                              component='span'
                            >
                              {FormatUtil.ellipsisCenter(
                                wallet as string,
                                6,
                                6
                              )}
                            </Typography>
                          </Box>
                        </WalletInfoContainer>
                      </Hidden>
                      <Box>
                        <UserAvatar
                          className='user-avatar'
                          alt={myProfile?.avatar || ''}
                          src={GenerateUtil.url(myProfile?.avatar) || ''}
                          sx={{
                            width: 36,
                            height: 36,
                            border: '2px solid #ffffff',
                            cursor: 'pointer',
                          }}
                          onClick={handleClick}
                        />
                        <PopoverUserAnchor
                          id={id}
                          open={open}
                          anchorEl={openAccountMenu}
                          onClose={handleClose}
                          anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'right',
                          }}
                          transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                        >
                          <Box p={2}>
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<ProfileSvg />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('profile')}</ListItemText>
                            </PopoverUserMenuItem>
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile?tab=ALPHA'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<InsertChartIcon />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('alpha')}</ListItemText>
                            </PopoverUserMenuItem>
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile?tab=BOT'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<SmartToyIcon />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('bot')}</ListItemText>
                            </PopoverUserMenuItem>

                            {/* <PopoverUserMenuItem onClick={handleClose}>
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<HeartOutlineSvg />}
                                />
                              </ListItemIcon>
                              <ListItemText>
                                {t('favorite_list')}
                              </ListItemText>
                            </PopoverUserMenuItem> */}
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile?tab=WALLET'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<WalletIcon />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('wallet')}</ListItemText>
                            </PopoverUserMenuItem>
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile?tab=INVESTMENT'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<CurrencyExchangeIcon />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('investment')}</ListItemText>
                            </PopoverUserMenuItem>
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile?tab=HISTORY'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<HistoryIcon />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('history')}</ListItemText>
                            </PopoverUserMenuItem>
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile?tab=API'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<KeyIcon />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('api_key')}</ListItemText>
                            </PopoverUserMenuItem>
                            <PopoverUserMenuItem
                              LinkComponent={IntLink}
                              href='/my-profile?tab=BILLING'
                              onClick={handleClose}
                            >
                              <ListItemIcon>
                                <AppSvgIcon
                                  width={24}
                                  height={24}
                                  icon={<ArticleIcon />}
                                />
                              </ListItemIcon>
                              <ListItemText>{t('billing')}</ListItemText>
                            </PopoverUserMenuItem>
                            <Divider />
                            <PopoverUserMenuItem onClick={handleClose}>
                              <ListItemText>{t('language')}</ListItemText>
                              <Stack spacing={1}>
                                <img
                                  width={24}
                                  height={24}
                                  src='/images/english-flag.png'
                                  alt='english flag'
                                />
                                <Typography>EN</Typography>
                              </Stack>
                            </PopoverUserMenuItem>
                            <Divider />
                            <PopoverUserMenuItem
                              onClick={() => {
                                dispatch(disconnectWallet());
                              }}
                            >
                              <ListItemText>{t('log_out')}</ListItemText>
                            </PopoverUserMenuItem>
                          </Box>
                        </PopoverUserAnchor>
                      </Box>
                    </>
                  )}
                  {showConnectButton && (
                    <NavigationLink
                      href='/login'
                      onClick={() => {
                        dispatch(setRedirectUrl(window.location.href));
                        handleLoginRedirect();
                      }}
                    >
                      <Button className='custom' variant='contained'>
                        {t('connect_wallet')}
                      </Button>
                    </NavigationLink>
                  )}
                  <Hidden smUp>
                    <IconButtonSvg
                      onClick={openExpandMenuMobile}
                      icon={<HeaderMenuSvg />}
                      width={24}
                      height={24}
                    />
                  </Hidden>
                </Stack>
              </AppGrid>
            )}
          </AppGrid>
        </AppContainer>
        <HeaderExpandMenu
          visible={visibleExpandMenuMobile}
          onClose={closeExpandMenuMobile}
        />
      </HeaderApp>
    </>
  );
}
