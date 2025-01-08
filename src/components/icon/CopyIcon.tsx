import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { ContentCopy } from '@mui/icons-material';
export const CopyIcon = ({ CopyValue, preventDefault }) => {
  const dispatch = useAppDispatch();
  const handleCopy = async (e) => {
    preventDefault && e.preventDefault();
    navigator.clipboard.writeText(CopyValue).then(
      () => {
        dispatch(
          setSnackBarMessage({
            visible: true,
            snackbarMessage: SnackBarMessage.COPY_SUCCESS,
          })
        );
        console.log('Text copied to clipboard!');
      },
      (err) => {
        console.error('Failed to copy text: ', err);
      }
    );
  };

  return (
    <>
      <ContentCopy
        fontSize='small'
        sx={{ marginLeft: '6px', fontSize: '13px', color: 'black' }}
        className='hover'
        onClick={handleCopy}
      />
    </>
  );
};
