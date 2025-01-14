import { AppModal } from '@/components/modal/AppModal';
import {
  Stack,
  Theme,
  styled,
  useMediaQuery,
  Box,
  Typography,
  Link,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppSvgIcon } from '../icon/SvgIcon';
import { CloseIconSvg } from '../svgs/CloseIcon';

const IconClose = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  right: 0,
}));
const Avata = styled('img')(({ theme }) => ({
  borderRadius: '50%',
  border: '2px solid #0137CB',
  width: 100,
  height: 100,
}));

export function ModalBlog({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const t = useTranslations('index');
  return (
    <AppModal open={open} width={isSmDown ? 323 : 543} onClose={handleClose}>
      <Box className='main-modal-content'>
        <Stack
          direction={isSmDown ? 'column' : 'row'}
          spacing={2}
          position='relative'
        >
          <Stack justifyContent='space-between'>
            <Avata src='/images/background/avatar-default1.png' alt='' />
            <IconClose>
              <AppSvgIcon
                onClick={handleClose}
                width={24}
                height={24}
                icon={<CloseIconSvg />}
              />
            </IconClose>
          </Stack>

          <Box>
            <Typography variant={'title2Semi' as any} component='p'>
              {t('member_name')}
            </Typography>
            <Typography variant={'sub' as any} mt={0.5} component='p'>
              {t('founder')}
            </Typography>
            <Typography variant={'body2' as any} my={2}>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industrys standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book (short
              introduce).
            </Typography>
            <Stack spacing={3}>
              <Link href=''>
                <img src='/images/linkedin.png' width={isSmDown ? 40 : 26} />
              </Link>
              <Link href=''>
                <img src='/images/twitter.png' width={isSmDown ? 40 : 26} />
              </Link>
            </Stack>
          </Box>
        </Stack>
      </Box>
    </AppModal>
  );
}
