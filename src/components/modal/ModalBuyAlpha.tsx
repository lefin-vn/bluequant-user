import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/UseVisible';
import { Checkbox, FormControlLabel, Stack, styled } from '@mui/material';
import Button from '@mui/material/Button';
import { useTranslations } from 'next-intl';
import { AppSvgIcon } from '../icon/SvgIcon';
import { UserWalletMetamask } from '../svgs/MypageWalletMetamask';
import { ModalBuyAlphaSuccessfully } from './ModalBuyAlphaSuccessfully';

const TitleCreateApi = styled('h1')(({ theme }) => ({
  fontSize: '24px',
  textAlign: 'center',
}));
const Box1 = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  padding: '12px 16px ',
  background: '#F4F4F4',
  marginTop: 24,
}));
const LabelAlphaName = styled('div')(({ theme }) => ({
  fontSize: '20px',
}));
const LabelCreatorName = styled('div')(({ theme }) => ({
  fontSize: '16px',
}));
const Box2 = styled('div')(({ theme }) => ({
  width: '100%',
  marginTop: 35,
}));
const Box3 = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  padding: ' 16px',
  marginTop: 40,
  border: '1px solid #EFEFEF',
}));

const ButtonCancel = styled(Button)(({ theme }) => ({
  width: 110,
}));

const ButtonCreateApi = styled(Button)(({ theme }) => ({
  width: 110,
}));

export function ModalBuyAlpha({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) {
  const t = useTranslations('index');
  const {
    open: visibleModalBuyAlphaSuccessfully,
    handleOpen: openModalBuyAlphaSuccessfully,
    handleClose: closeModalBuyAlphaSuccessfully,
  } = useVisible();

  return (
    <div>
      <AppModal open={open} onClose={handleClose}>
        <TitleCreateApi>{t('title')}</TitleCreateApi>
        <Box1>
          <LabelAlphaName>
            <b>{t('label_alpha')}</b>
          </LabelAlphaName>
          <Stack alignItems='center' spacing={1}>
            <img src='/images/background/avatar-default2.png' alt='' />
            <LabelCreatorName>{t('label_creator')}</LabelCreatorName>
          </Stack>
        </Box1>
        <Box2>
          <Stack justifyContent={'space-between'} style={{ fontSize: '14px' }}>
            <div>
              <b>{t('label_price')}</b>
            </div>
            <div style={{ marginTop: '12px' }}>
              <b>500 USDT</b>
            </div>
          </Stack>
          <Stack justifyContent={'space-between'} style={{ fontSize: '14px' }}>
            <div>
              <b>{t('label_service')}</b>
            </div>
            <div>
              <b>0.00</b>
            </div>
          </Stack>
          <div
            style={{
              borderBottom: '1px solid #EFEFEF',
              margin: '12px 0',
            }}
          ></div>
          <Stack justifyContent={'space-between'} style={{ fontSize: '18px' }}>
            <div>
              <b>{t('label_total_alphas')}</b>
            </div>
            <div>
              <b>500 USDT</b>
            </div>
          </Stack>
        </Box2>
        <Box3>
          <Stack alignItems={'center'} spacing={2}>
            <div
              style={{
                width: '40px',
                height: '40px',
                background: '#F5F5F5',
                borderRadius: '5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AppSvgIcon
                width={20}
                height={17}
                icon={<UserWalletMetamask />}
              />
            </div>
            <div>{t('label_metamask')}</div>
            <div>0x1234...1234</div>
          </Stack>
          <div
            style={{
              borderBottom: '1px solid #EFEFEF',
              margin: '12px 0',
            }}
          ></div>
          <div style={{ textAlign: 'right' }}>
            <b>1,000.5 USDT</b>
          </div>
        </Box3>
        <FormControlLabel
          style={{
            marginTop: 25.5,
          }}
          control={<Checkbox defaultChecked />}
          label={
            <span>
              <span style={{ fontWeight: 'bold' }}>{t('label_i_agree')}</span>
              <span style={{ fontWeight: 'bold', color: '#336AEA' }}>
                {t('label_i_agree1')}
              </span>
            </span>
          }
        ></FormControlLabel>
        <Stack
          justifyContent={'center'}
          spacing={2}
          style={{ marginTop: '24px' }}
        >
          <ButtonCancel onClick={handleClose}>{t('btn_cancel')}</ButtonCancel>
          <ButtonCreateApi
            className='custom'
            variant='contained'
            onClick={() => {
              openModalBuyAlphaSuccessfully(), handleClose();
            }}
          >
            {t('btn_buy_alpha')}
          </ButtonCreateApi>
        </Stack>
      </AppModal>

      <ModalBuyAlphaSuccessfully
        handleClose={closeModalBuyAlphaSuccessfully}
        open={visibleModalBuyAlphaSuccessfully}
      />
    </div>
  );
}
