'use client';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { NavigationLink } from '@/components/NavigationLink';
import { Metamask20Svg } from '@/components/svgs/Metamask-20';
import { useVisible } from '@/hooks/use-visible';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
import CloseIcon from '@mui/icons-material/Close';
import {
  Button,
  Drawer,
  ListItemIcon,
  ListItemText,
  Stack,
  drawerClasses,
  styled,
  Box,
  popoverClasses,
  Popover,
  ListItemButton,
  SxProps,
  listItemIconClasses,
  typographyClasses,
  IconButton,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import { useState } from 'react';
import { IntLink } from '@/navigation';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import { IThemeCustom } from '../theme/theme';
import AddIcon from '@mui/icons-material/Add';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { useFetchBotTemporary } from '@/hooks/fetch/use-fetch-bot-temporary';
import InfoIcon from '@mui/icons-material/Info';
import { getBotSlice } from '@/redux/slices/bot-slice';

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
const Image2 = styled('img')(({ theme }) => ({
  width: 40,
  height: 40,
  marginTop: 24,
  marginLeft: 12,
}));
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
  const t = useTranslations('index');
  useFetchBotTemporary();
  const { botTemporaries } = useAppSelector(getBotSlice);
  const [openCreateMenu, setOpenCreateDrawer] =
    useState<HTMLButtonElement | null>(null);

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
            <Image2
              src='/images/background/login-back-ground5.png'
              alt=''
            ></Image2>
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
            href='/author-list'
          >
            <b>Author</b>
          </NavigationLink>
          <NavigationLink
            style={{
              color: 'black',
              textDecoration: 'none',
              fontSize: 25,
            }}
            href='/bot-marketplaces'
          >
            <b>Bot</b>
          </NavigationLink>
          <NavigationLink
            style={{ color: 'blue', textDecoration: 'none', fontSize: 25 }}
            href='/alpha-marketplaces'
          >
            <b> Alpha</b>
          </NavigationLink>
        </Stack>
        <Box
          sx={{
            padding: 4,
            bottom: 0,
            position: 'absolute',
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
