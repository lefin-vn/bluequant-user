import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import { CardMedia, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function UploadPlaceholder({ type }: { type?: string }) {
  const t = useTranslations('index');
  return (
    <>
      <Stack
        spacing={2}
        alignItems='center'
        justifyContent='center'
        direction={{ xs: 'column', md: 'row' }}
        sx={{ padding: '40px 0' }}
      >
        <CloudUploadIcon sx={{ fontSize: 100, color: '#2a80b9' }} />

        <Stack sx={{ pl: 4 }} direction='column'>
          <Typography sx={{ fontSize: '19px', fontWeight: 600 }} mb={1}>
            {t('drag_drop_photos')}
          </Typography>
          <Typography color='#8c8c8c'>
            {t('upload_photos')}
            &nbsp;
            <Typography
              component='span'
              color='primary'
              sx={{ textDecoration: 'underline' }}
            >
              {t('your_device')}
            </Typography>
            &nbsp;
          </Typography>
        </Stack>
      </Stack>
    </>
  );
}
