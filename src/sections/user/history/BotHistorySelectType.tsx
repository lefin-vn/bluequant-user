import { IOrderSide } from '@/dto/order-dto/order-dto';
import { MenuItem, Select } from '@mui/material';
import { useTranslations } from 'next-intl';

export const BotHistorySelectType = ({ onChange }) => {
  const t = useTranslations('index');

  return (
    <Select
      onChange={onChange}
      defaultValue='ALL'
      sx={{
        width: 150,
      }}
    >
      <MenuItem value={'ALL'}>{t(`all`)}</MenuItem>
      <MenuItem value={IOrderSide.BUY}>
        {t(`enum_${IOrderSide.BUY}` as any)}
      </MenuItem>
      <MenuItem value={IOrderSide.SELL}>
        {t(`enum_${IOrderSide.SELL}` as any)}
      </MenuItem>
    </Select>
  );
};
