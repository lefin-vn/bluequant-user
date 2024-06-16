import { AppModal } from '@/components/modal/AppModal';
import { LinkedinSvg } from '@/components/svgs/Linkedin';
import { TwitterSvg } from '@/components/svgs/Twitter';
import { useVisible } from '@/hooks/UseVisible';
import { Stack } from '@mui/material';
import Button from '@mui/material/Button';
import { AppSvgIcon } from '../icon/SvgIcon';
import { CloseIconSvg } from '../svgs/CloseIcon';
import { useTranslations } from 'next-intl';
export function ModalFaq() {
  const t = useTranslations('index');
  const {
    open: visibleModalFaq,
    handleOpen: openModalFaq,
    handleClose: closeModalFaq,
  } = useVisible();
  return (
    <div>
      <Button onClick={openModalFaq}>Faq</Button>
      <AppModal open={visibleModalFaq} width={543} onClose={closeModalFaq}>
        <Stack spacing={2}>
          <img
            style={{
              borderRadius: '50%',
              border: '2px solid #0137CB',
              width: 100,
              height: 100,
            }}
            src='/images/background/avatar-default1.png'
            alt=''
          />
          <div>
            <Stack justifyContent='space-between'>
              <div style={{ fontSize: '18px' }}>
                <b>{t('title')}</b>
              </div>
              <AppSvgIcon
                onClick={closeModalFaq}
                width={24}
                height={24}
                icon={<CloseIconSvg />}
              />
            </Stack>
            <div style={{ fontSize: '12px', marginTop: 4 }}>
              {' '}
              {t('label_founder')}
            </div>
            <p style={{ fontSize: '14px', marginTop: 16 }}>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industrys standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book (short
              introduce).
            </p>

            <Stack spacing={3}>
              <AppSvgIcon width={40} height={40} icon={<LinkedinSvg />} />
              <AppSvgIcon width={40} height={40} icon={<TwitterSvg />} />
            </Stack>
          </div>
        </Stack>
      </AppModal>
    </div>
  );
}
