import { IOrderStatus } from '@/dto/order-dto/order-dto';
import { MenuItem, Select, SxProps, Theme } from '@mui/material';
import { useTranslations } from 'next-intl';

export const BotHistorySelectStatus = ({
  value,
  onChange,
  sx,
}: {
  value: any;
  onChange: any;
  sx?: SxProps<Theme>;
}) => {
  const t = useTranslations('index');

  return (
    <Select sx={sx} onChange={onChange} value={value}>
      <MenuItem value={'ALL'}>{t(`all`)}</MenuItem>
      <MenuItem value={IOrderStatus.NEW}>
        {t(`enum_${IOrderStatus.NEW}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.PARTIALLY_FILLED}>
        {t(`enum_${IOrderStatus.PARTIALLY_FILLED}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.FILLED}>
        {t(`enum_${IOrderStatus.FILLED}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.CANCELLED}>
        {t(`enum_${IOrderStatus.CANCELLED}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.REJECTED}>
        {t(`enum_${IOrderStatus.REJECTED}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.EXPIRED}>
        {t(`enum_${IOrderStatus.EXPIRED}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.STOPPED}>
        {t(`enum_${IOrderStatus.STOPPED}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.LIQUIDATED}>
        {t(`enum_${IOrderStatus.LIQUIDATED}` as any)}
      </MenuItem>
      <MenuItem value={IOrderStatus.OCO}>
        {t(`enum_${IOrderStatus.OCO}` as any)}
      </MenuItem>
    </Select>
  );
};
