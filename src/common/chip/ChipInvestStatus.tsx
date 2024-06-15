import { Chip, styled } from '@mui/material';

export const MyContractDtoStatus = {
  RUNNING: 'Running',
  STOPED: 'Stoped',
};
export const ChipInvestmentStatus = styled(Chip)(({ theme }) => ({
  fontWeight: '600 ',
  height: 'unset',
  color: '#fff',
  [`&.${MyContractDtoStatus.RUNNING}`]: {
    background: '#0F8A6F',
  },
  [`&.${MyContractDtoStatus.STOPED}`]: {
    background: '#D2311B',
  },
}));
