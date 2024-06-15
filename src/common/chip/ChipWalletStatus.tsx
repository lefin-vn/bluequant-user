import { Chip, styled } from '@mui/material';

export const MyContractDtoStatus = {
  SUCCESS: 'Success',
  PENDING: 'Pending',
  CANCELED: 'Cencel',
};
export const ChipWalletStatus = styled(Chip)(({ theme }) => ({
  fontWeight: '600 ',
  height: 'unset',
  color: '#fff',
  [`&.${MyContractDtoStatus.SUCCESS}`]: {
    background: '#0F8A6F',
  },
  [`&.${MyContractDtoStatus.PENDING}`]: {
    background: '#E45F35',
  },
  [`&.${MyContractDtoStatus.CANCELED}`]: {
    background: '#D2311B',
  },
}));
