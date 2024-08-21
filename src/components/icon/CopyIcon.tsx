import { ContentCopy } from '@mui/icons-material';
import { toast } from 'react-toastify';
export const CopyIcon = ({ CopyValue }) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CopyValue);
      toast.success('Copied to the clipboard succesfully!');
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
