import { useModalLayout } from '@/hooks/use-modal-layout';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
import { NavigationLink } from '../NavigationLink';
import { AppModal } from './AppModal';

export function ModalNotificationEmail({ onClose }) {
  const { visibleModalLayout } = useModalLayout();
  const { myProfile } = useAppSelector(getUserSlice);
  const dispatch = useAppDispatch();

  const t = useTranslations('index');

  const modalContent =
    myProfile?.email && !myProfile.isEmailVerify
      ? {
          title: t('verify_email'),
          description: t('need_email_verify_copy_bot'),
          buttonText: t('click_verify_email'),
          hrefLink: '/my-profile?openVerifyEmail=true',
        }
      : {
          title: t('add_val', { value: 'email' }),
          description: t('email_not_verify_copy_bot'),
          buttonText: t('add_email'),
          hrefLink: '/my-profile?openEditProfile=true',
        };

  const handleCloseModal = () =>
    dispatch(
      setModalFullLayout({
        visible: false,
        modalLayout: ModalLayout.NOTIFICATION_EMAIL,
      })
    );

  return (
    <AppModal open={visibleModalLayout} onClose={onClose}>
      <div style={{ padding: '10px 20px' }}>
        <Typography
          id='modal-modal-title'
          variant='h5'
          component='h2'
          textAlign='center'
        >
          {modalContent.title}
        </Typography>
        <Typography id='modal-modal-description' sx={{ mt: 2 }}>
          {modalContent.description}
        </Typography>
        <NavigationLink
          onClick={handleCloseModal}
          href={modalContent.hrefLink}
          style={{
            textDecoration: 'none',
            color: 'unset',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Button
            variant='contained'
            className='custom'
            sx={{
              mt: 3,
              minWidth: '100px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {modalContent.buttonText}
            <ArrowRightAltIcon sx={{ marginLeft: '5px' }} />
          </Button>
        </NavigationLink>
      </div>
    </AppModal>
  );
}
