import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { MenuItem, Select } from '@mui/material';
import { useTranslations } from 'next-intl';

export const TransactionSelectType = ({ onChange }) => {
  const t = useTranslations('index');

  return (
    <Select
      onChange={onChange}
      defaultValue='ALL'
      sx={{
        width: 200,
      }}
    >
      <MenuItem value={'ALL'}>{t(`all`)}</MenuItem>
      <MenuItem value={TransactionType.BUY_ALPHA}>
        {t(`enum_${TransactionType.BUY_ALPHA}` as any)}
      </MenuItem>
      <MenuItem value={TransactionType.ERC20_APPROVE}>
        {t(`enum_${TransactionType.ERC20_APPROVE}` as any)}
      </MenuItem>
      <MenuItem value={TransactionType.MINT_ALPHA}>
        {t(`enum_${TransactionType.MINT_ALPHA}` as any)}
      </MenuItem>
      <MenuItem value={TransactionType.MINT_BOT}>
        {t(`enum_${TransactionType.MINT_BOT}` as any)}
      </MenuItem>
      <MenuItem value={TransactionType.TOKEN_WITHDRAW}>
        {t(`enum_${TransactionType.TOKEN_WITHDRAW}` as any)}
      </MenuItem>
      <MenuItem value={TransactionType.UPDATE_ALPHA}>
        {t(`enum_${TransactionType.UPDATE_ALPHA}` as any)}
      </MenuItem>
    </Select>
  );
};
