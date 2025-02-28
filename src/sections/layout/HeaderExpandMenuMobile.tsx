'use client';
import { NavigationLink } from '@/components/NavigationLink';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { Metamask20Svg } from '@/components/svgs/Metamask-20';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { useVisible } from '@/hooks/use-visible';
import { IntLink } from '@/navigation';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import InfoIcon from '@mui/icons-material/Info';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import {
  Box,
  Button,
  Drawer,
  IconButton,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover,
  Stack,
  SxProps,
  drawerClasses,
  listItemIconClasses,
  popoverClasses,
  styled,
  typographyClasses,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { IThemeCustom } from '../theme/theme';
import { UserAvatar } from '../user/styles/user-component-style';
import { GenerateUtil } from '@/utils/generate';
import { getUserSlice } from '@/redux/slices/user-slice';
import { usePathname } from 'next/navigation';

const BoxFour = styled('div')(({ theme }) => ({
  borderRadius: 16,
  width: `100%`,
  background: 'white',
}));

const Close = styled('span')(({ theme }) => ({
  fontSize: 14,
  lineHeight: `21px`,
  fontWeight: 600,
}));
const BoxFive = styled('div')(({ theme }) => ({
  borderRadius: 8,
  height: 40,
  background: 'white',
  marginTop: 24,
  padding: '0 12px',
  border: '1px solid #E7E7E1',
}));
const Bnb = styled('span')(({ theme }) => ({
  fontSize: 14,
}));
const Number = styled('span')(({ theme }) => ({}));

const ExpandMenuMobile = styled(Drawer)(({ theme }) => ({
  [`& .${drawerClasses.paper}`]: {
    width: `100%`,
  },
}));

const PopoverUserMenuItem = styled(ListItemButton)(({ theme }) => ({
  padding: 5,
  [`& .${listItemIconClasses.root}`]: {
    minWidth: 32,
  } as SxProps,
  [`& .${typographyClasses.root}`]: {
    ...(theme as IThemeCustom).typography.bodyRegular,
    color: '#282736',
  },
})) as typeof ListItemButton;

const PopoverUserAnchor = styled(Popover)(({ theme }) => ({
  zIndex: `9999 !important`,
  [`& .${popoverClasses.paper}`]: {
    width: 220,
    boxShadow: 'rgba(0, 0, 0, 0.2) 0px 6px 32px',
    borderRadius: 12,
  } as SxProps,
}));

export function HeaderExpandMenu({ visible, onClose }) {
  const [openCreateMenu, setOpenCreateDrawer] =
    useState<HTMLButtonElement | null>(null);
  const { myProfile } = useAppSelector(getUserSlice);
  const { botTemporaries } = useAppSelector(getBotSlice);
  const t = useTranslations('index');
  const pathname = usePathname();

  const {
    open: isOpenCreate,
    handleOpen: openCreate,
    handleClose: closeCreate,
  } = useVisible();

  const { wallet } = useAppSelector(getWalletSlice);

  const open = Boolean(openCreateMenu);
  const id = open ? 'submit-popover' : undefined;

  return (
    <ExpandMenuMobile
      anchor='right'
      open={visible}
      onClose={onClose}
      disableScrollLock
    >
      <BoxFour sx={{ position: 'relative', height: '100%' }}>
        <Stack
          direction='row'
          justifyContent='right'
          sx={{ marginTop: `24px`, marginRight: `16px` }}
        >
          <div onClick={onClose}>
            <CloseIcon
              sx={{
                borderRadius: `8px`,
                width: 24,
                height: 24,
                background: 'white',
                border: '1px solid #E7E7E1',
                marginRight: `12px`,
              }}
            />
          </div>
          <Close>Close</Close>
        </Stack>
        <img
          src='/images/logo-horizontal.png'
          alt='logo-horizontal'
          width={170}
          style={{ display: 'block', margin: 'auto', marginTop: 40 }}
          height={40}
        />
        {wallet && (
          <Stack style={{ display: 'flex', justifyContent: 'center' }}>
            <BoxFive>
              <Stack
                direction='row'
                justifyContent='center'
                alignItems='center'
                spacing={1}
                style={{ height: '100%' }}
              >
                <AppSvgIcon icon={<Metamask20Svg />} width={20} height={20} />
                <Stack
                  justifyContent='center'
                  alignItems='center'
                  sx={{
                    borderRight: 1,
                    height: '100%',
                    paddingRight: 1,
                    borderColor: '#E7E7E1',
                  }}
                >
                  <Bnb>BNB chain</Bnb>
                </Stack>

                <Number>
                  <b>{FormatUtil.ellipsisCenter(wallet as string, 6, 6)}</b>
                </Number>
              </Stack>
            </BoxFive>
            <UserAvatar
              className='user-avatar'
              alt={myProfile?.avatar || ''}
              src={GenerateUtil.url(myProfile?.avatar) || ''}
              sx={{
                width: 40,
                height: 40,
                marginTop: 3,
                marginLeft: 2,
                border: '2px solid #ffffff',
                cursor: 'pointer',
              }}
            />
          </Stack>
        )}

        <Stack
          marginTop={5}
          direction='column'
          justifyContent='center'
          alignItems='center'
          spacing={5}
        >
          <NavigationLink
            style={{ color: 'black', textDecoration: 'none', fontSize: 25 }}
            href='/'
          >
            <b className={pathname === '/' ? 'active' : ''}>
              {t('label_home')}
            </b>
          </NavigationLink>
          <NavigationLink
            style={{
              color: 'black',
              textDecoration: 'none',
              fontSize: 25,
            }}
            href='/bot-list'
          >
            <b className={pathname === '/bot-list' ? 'active' : ''}>
              {GenerateUtil.PluralMsg(t, 'bot')}
            </b>
          </NavigationLink>

          <NavigationLink
            style={{ color: 'black', textDecoration: 'none', fontSize: 25 }}
            href='/alpha-marketplace'
          >
            <b className={pathname === '/alpha-marketplace' ? 'active' : ''}>
              {GenerateUtil.PluralMsg(t, 'alpha')}
            </b>
          </NavigationLink>
          <NavigationLink
            style={{ color: 'black', textDecoration: 'none', fontSize: 25 }}
            href='/author-list'
          >
            <b className={pathname === '/author-list' ? 'active' : ''}>
              {GenerateUtil.PluralMsg(t, 'author')}
            </b>
          </NavigationLink>
          <NavigationLink
            href='/top-performers'
            style={{ color: 'black', textDecoration: 'none', fontSize: 25 }}
          >
            <b className={pathname === '/top-performers' ? 'active' : ''}>
              {t('top_performers')}
            </b>
          </NavigationLink>
        </Stack>
        <Box
          sx={{
            padding: 4,
            width: '100%',
          }}
        >
          <Button
            onClick={(e) => {
              setOpenCreateDrawer(e.currentTarget);
              HelperUtil.checkLogin(openCreate);
            }}
            fullWidth
            aria-describedby={id}
            className='custom'
            variant='outlined'
            endIcon={<AddIcon color='primary' />}
          >
            {t('submit')}
          </Button>
        </Box>
        <PopoverUserAnchor
          id={id}
          open={isOpenCreate}
          anchorEl={openCreateMenu}
          onClose={closeCreate}
          disableScrollLock
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
        >
          <Box p={2}>
            <PopoverUserMenuItem LinkComponent={IntLink} href='/create-alpha'>
              <ListItemIcon>
                <AppSvgIcon width={24} height={24} icon={<InsertChartIcon />} />
              </ListItemIcon>
              <ListItemText>{t('submit_val', { value: 'alpha' })}</ListItemText>
            </PopoverUserMenuItem>
            <Stack justifyContent={'space-between'}>
              <PopoverUserMenuItem
                LinkComponent={IntLink}
                href='/create-bot'
                disabled={botTemporaries.length >= 3}
              >
                <ListItemIcon>
                  <AppSvgIcon width={24} height={24} icon={<SmartToyIcon />} />
                </ListItemIcon>
                <ListItemText>{t('submit_val', { value: 'bot' })}</ListItemText>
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
      </BoxFour>
    </ExpandMenuMobile>
  );
}
