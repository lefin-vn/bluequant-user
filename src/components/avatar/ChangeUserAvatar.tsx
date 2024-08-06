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

export const DialogChangeUserAvatar = ({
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
  const avatarRef: any = useRef();

  const confirmChangeAvatar = debounce(async () => {
    if (!selectedImage) {
      toast.error('Photo required');
      return;
    }
    setIsLoading(true);
    try {
      const canvasScaled = avatarRef.current.getImageScaledToCanvas();
      const base64 = canvasScaled.toDataURL();
      const file = fileUtil.dataURLtoFile(base64, `${userName}.png`);
      const formData = new FormData();
      formData.append('uploadFiles', file);
      formData.append('type', AvatarType.USER_AVATAR);
      const path = await uploadAuthAPI.image(formData);
      await userAuthRequest.updateMyProfile({
        avatar: path,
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

  const {
    getRootProps,
    getInputProps,
    open: openDropzone,
  } = useDropzone({
    accept: {
      'image/*': [],
    },
    multiple: false,
    onDrop: (acceptedFiles) => {
      setSelectedImage(URL.createObjectURL(acceptedFiles[0] as any));
      setZoom(1);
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
      title={t('change_avatar_user')}
      isLoading={isLoading}
      open={open}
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
            onClick={confirmChangeAvatar}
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
        <DropzoneAfterUpload onClick={openDropzone} className='hover'>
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
            ref={avatarRef}
            image={selectedImage}
            width={250}
            height={250}
            border={50}
            color={[0, 0, 0, 0.4]}
            scale={zoom}
            rotate={0}
          />
          <Slider
            sx={{ mt: 1, mb: 1 }}
            aria-label='raceSlider'
            value={zoom}
            min={1}
            max={10}
            step={0.1}
            onChange={handleSlider}
          />
        </Stack>
      )}
    </AppDialog>
  );
};
