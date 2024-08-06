import { AppModal } from '@/components/modal/AppModal';
import { Stack, styled } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

const Images1 = styled('img')(({ theme }) => ({
  marginLeft: 133.5,
}));
export function ModalAlphaSuccessfully({
  open,
  handleClose,
  title,
  width = 410,
}: {
  open: boolean;
  handleClose: () => void;
  title: string;
  width?: number;
}) {
  const t = useTranslations('index');
  return (
    <div>
      <AppModal open={open} width={width} onClose={handleClose}>
        <Stack
          direction={'column'}
          justifyContent={'center'}
          spacing={1}
          alignItems={'center'}
        >
          <CheckCircleIcon sx={{ fontSize: '65px', color: 'green' }} />
          {/* <Images1
            src='images/background/login-back-ground6.png'
            alt=''
          ></Images1> */}
          <Typography
            id='title'
            variant='h5'
            component='h1'
            style={{ fontSize: 24 }}
          >
            {title}
          </Typography>
        </Stack>
      </AppModal>
    </div>
  );
}
