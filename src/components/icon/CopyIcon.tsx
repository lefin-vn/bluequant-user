import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { ContentCopy } from '@mui/icons-material';
import { toast } from 'react-toastify';
export const CopyIcon = ({ CopyValue }) => {
  const dispatch = useAppDispatch();
  const handleCopy = async () => {
    try {
      const type = 'text/plain';
      const blob = new Blob([CopyValue], { type });
      const data = [new ClipboardItem({ [type]: blob })];
      await navigator.clipboard.write(data);
      dispatch(
        setSnackBarMessage({
          visible: true,
          snackbarMessage: SnackBarMessage.COPY_SUCCESS,
        })
      );
    } catch {
      toast.error('Failed to copy!');
    }
  };

  return (
    <>
      <ContentCopy
        fontSize='small'
        sx={{ marginLeft: '6px', fontSize: '13px' }}
        className='hover'
        onClick={handleCopy}
      />
    </>
  );
};
