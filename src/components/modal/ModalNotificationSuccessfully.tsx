import { AppModal } from '@/components/modal/AppModal';
import { Button, Stack, styled } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Typography from '@mui/material/Typography';
import { NestedKeyOf, useTranslations } from 'next-intl';
import { useIntlRouter } from '@/navigation';

const ButtonBack = styled(Button)(({ theme }) => ({
  width: 150,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
export function ModalNotificationSuccessfully({
  open,
  handleClose,
  title,
  width = 410,
  urlBack,
  textBack = 'Back',
}: {
  open: boolean;
  handleClose: () => void;
  title: string;
  width?: number;
  urlBack?: string;
  textBack: string;
}) {
  const router = useIntlRouter();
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

          <Typography
            id='title'
            variant='h5'
            component='h1'
            style={{ fontSize: 24 }}
          >
            {title}
          </Typography>

          <ButtonBack
            onClick={() => (urlBack ? router.push(urlBack) : handleClose())}
          >
            {textBack}
          </ButtonBack>
        </Stack>
      </AppModal>
    </div>
  );
}
