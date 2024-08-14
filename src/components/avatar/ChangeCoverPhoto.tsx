import { useAppDispatch } from '@/redux/store';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Button, DialogActions, Slider, Stack, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import AvatarEditor from 'react-avatar-editor';
import { useDropzone } from 'react-dropzone';
import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { uploadAuthAPI } from '@/request/upload.request';
import { fileUtil } from '@/utils/file';
import { toast } from 'react-toastify';
import { AppDialog } from '../dialog/Dialog';
import UploadPlaceholder from './UploadPlaceholder';
import { useTranslations } from 'next-intl';
import { getMyProfileStart } from '@/redux/slices/user-slice';
import { AvatarType } from '@/dto/avatar';
import { userAuthRequest } from '@/request/user.request';

const debounce = require('lodash.debounce');

const DropzoneBeforeUpload = styled('div')(({ theme }) => ({
  outline: 'none',
  overflow: 'hidden',
  position: 'relative',
  marginBottom: 16,
  padding: 30,
  borderRadius: theme.shape.borderRadius,
  transition: theme.transitions.create('padding'),
  backgroundColor: theme.palette.background.paper,
  border: `dashed 1px ${theme.palette.primary['main']}`,
  '&:hover': { opacity: 0.8, cursor: 'pointer' },
  [theme.breakpoints.down('sm')]: {
    padding: '0 7px 0 0 ',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    marginBottom: 5,
  },
}));

const DropzoneAfterUpload = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 1,
  cursor: 'pointer',
  padding: '12px 0',
  color: theme.palette.primary['main'],
  border: `dashed 1px ${theme.palette.primary['main']}`,
}));
const checkImageDimensions = (file: File) => {
  return new Promise<boolean>((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e) => {
      if (e.target?.result) {
        img.src = e.target.result as string;
      }
    };

    reader.readAsDataURL(file);

    img.onload = () => {
      const { width } = img;
      if (width < 400) {
        resolve(false);
      } else {
        resolve(true);
      }
    };

    img.onerror = (error) => reject(error);
  });
};
export const DialogChangeCoverPhoto = ({
  open,
  onClose,
  userName,
}: {
  open: boolean;
  onClose: any;
  userName?: string;
}) => {
  const t = useTranslations('index');
  const dispatch = useAppDispatch();
  const [error, setError] = useState<string>();
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    undefined
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1.2);
  const coverPhotoRef: any = useRef();

  const confirmChangeCoverPhoto = debounce(async () => {
    if (!selectedImage) {
      toast.error('Photo required');
      return;
    }
    setIsLoading(true);
    try {
      const canvasScaled = coverPhotoRef.current.getImageScaledToCanvas();
      const base64 = canvasScaled.toDataURL();
      const file = fileUtil.dataURLtoFile(base64, `${userName}.png`);
      const formData = new FormData();
      formData.append('uploadFiles', file);
      formData.append('type', AvatarType.USER_COVER_IMAGE);
      const path = await uploadAuthAPI.image(formData);
      await userAuthRequest.updateMyProfile({
        coverPhoto: path,
        name: userName as string,
        email: '',
        phoneNumber: '',
        degree: '',
        region: '',
        description: '',
        instagramUrl: '',
        evmAddress: '',
      });
      await dispatch(getMyProfileStart());
      onClose();
    } catch (err: any) {
      const data = err?.data;
      if (data?.code && data?.message) {
        setError(data.code);
      }
    }
    setIsLoading(false);
  }, 300);

  const handleSlider = (event, value) => {
    setZoom(value);
  };
  const Width = Math.min(700, window.innerWidth);
  const Height = (Width / 700) * 200;
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': [],
    },
    multiple: false,
    onDrop: async (acceptedFiles) => {
      const file = acceptedFiles[0] as File;
      try {
        const isValid = await checkImageDimensions(file);
        if (!isValid) {
          toast.error(
            'This cover photo is too small. Please choose a larger image'
          );
          return;
        }
        setSelectedImage(URL.createObjectURL(file));
        setZoom(1);
      } catch (error) {
        toast.error('An error occurred while processing the image.');
      }
    },
  });

  useEffect(() => {
    if (!open) {
      setSelectedImage(undefined);
      setError('');
    }
  }, [open]);

  return (
    <AppDialog
      title='Change Cover Photo'
      isLoading={isLoading}
      open={open}
      width='54%'
      onClose={onClose}
      actions={
        <DialogActions
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Button onClick={onClose} sx={{ width: 100, marginRight: '20px' }}>
            {t('cancel')}
          </Button>
          <Button
            onClick={confirmChangeCoverPhoto}
            variant='contained'
            className='custom'
            sx={{ width: 100 }}
          >
            {t('save')}
          </Button>
        </DialogActions>
      }
    >
      {!selectedImage ? (
        <DropzoneBeforeUpload {...getRootProps()}>
          <input {...getInputProps()} />
          <UploadPlaceholder />
        </DropzoneBeforeUpload>
      ) : (
        <DropzoneAfterUpload {...getRootProps()} className='hover'>
          <input {...getInputProps()} />
          <CloudUploadIcon sx={{ marginRight: '10px' }} />
          {t('reupload')}
        </DropzoneAfterUpload>
      )}
      {selectedImage && (
        <Stack
          direction='column'
          mt={2}
          justifyContent='center'
          alignItems='center'
        >
          <AvatarEditor
            ref={coverPhotoRef}
            image={selectedImage}
            width={Width}
            height={Height}
            style={{ maxWidth: '100%' }}
            onTouchMove={(e) => e.preventDefault()}
          />
          {/* <Slider
            sx={{ mt: 1, mb: 1 }}
            aria-label='zoomSlider'
            value={zoom}
            min={1}
            max={10}
            step={0.1}
            onChange={handleSlider}
          /> */}
        </Stack>
      )}
    </AppDialog>
  );
};
