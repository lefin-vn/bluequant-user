'use client';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { NavigationLink } from '@/components/NavigationLink';
import { IconAddSvg } from '@/components/svgs/IconAdd';
import { Metamask20Svg } from '@/components/svgs/Metamask-20';
import { useVisible } from '@/hooks/use-visible';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import CloseIcon from '@mui/icons-material/Close';
import {
  Badge,
  Box,
  Button,
  Drawer,
  Stack,
  badgeClasses,
  drawerClasses,
  styled,
} from '@mui/material';
import { CreateAlphaModal } from '../user/modal-create-alpha/CreateAlphaModal';
import { useTranslations } from 'next-intl';
import { useVerifyLogin } from '@/hooks/use-verify-login';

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
const BoxSix = styled('div')(({ theme }) => ({
  borderRadius: 16,
  maxWidth: 350,
  width: '100%',
  margin: 'auto',
  marginTop: 25,
  height: 50,
  background: 'white',
  border: '1px solid #E7E7E1',
}));
const BadgeComingSoon = styled(Badge)(({ theme }) => ({
  height: 40,
  [`& .${badgeClasses.standard}`]: {
    fontSize: 10,
    fontWeight: 400,
    lineHeight: 12,
    width: 'max-content',
  },
}));
const ButtonCreate = styled(Button)(({ theme }) => ({
  color: '#7F8596',
  padding: 0,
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
export function HeaderExpandMenu({ visible, onClose }) {
  const t = useTranslations('index');
  const { checkLogin } = useVerifyLogin();

  const {
    handleOpen: openExpandMenuMobile,
    handleClose: closeExpandMenuMobile,
  } = useVisible();

  const {
    open: isOpenCreateAlpha,
    handleOpen: openCreateAlpha,
    handleClose: closeCreateAlpha,
  } = useVisible();

  const { wallet, status } = useAppSelector(getWalletSlice);

  return (
    <ExpandMenuMobile
      anchor='right'
      open={visible}
      onClose={onClose}
      disableScrollLock
    >
      <BoxFour sx={{ position: 'relative' }}>
        <Stack
          direction='row'
          justifyContent='right'
          sx={{ marginTop: `24px`, marginRight: `16px` }}
        >
          <div onClick={closeExpandMenuMobile}>
            <CloseIcon
              onClick={onClose}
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
          marginTop={10}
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
            href='/bot'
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
        <Stack justifyContent='center' alignItems='center'>
          <Button
            onClick={checkLogin(openCreateAlpha)}
            className='custom'
            variant='outlined'
            sx={{
              width: '70%',
              marginTop: 5,
              height: 50,
            }}
          >
            {t('create_new_alpha')}
          </Button>
          <CreateAlphaModal
            open={isOpenCreateAlpha}
            handleClose={closeCreateAlpha}
            url='/my-profile?tab=ALPHA&alphaOwnerTab=created_alpha'
          />
        </Stack>
      </BoxFour>
    </ExpandMenuMobile>
  );
}
