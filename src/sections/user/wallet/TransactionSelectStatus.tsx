import { NetworkTxStatus } from '@/dto/transaction-dto/transaction.enum';
import { MenuItem, Select, SxProps, Theme } from '@mui/material';
import { useTranslations } from 'next-intl';

export const TransactionSelectStatus = ({
  onChange,
  sx,
}: {
  onChange: any;
  sx?: SxProps<Theme>;
}) => {
  const t = useTranslations('index');

  return (
    <Select sx={sx} defaultValue={NetworkTxStatus.ALL} onChange={onChange}>
      <MenuItem value={NetworkTxStatus.ALL}>{t('all_status')}</MenuItem>
      <MenuItem value={NetworkTxStatus.SUCCESS}>{t('success')}</MenuItem>
      <MenuItem value={NetworkTxStatus.PENDING}>{t('pending')}</MenuItem>
      <MenuItem value={NetworkTxStatus.FAIL}>{t('fail')}</MenuItem>
    </Select>
  );
};
