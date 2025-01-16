import styled from '@emotion/styled';
import { TableCell } from '@mui/material';

interface StickyTableCellProps {
  left?: number;
  width?: number;
}
export const StickyTableCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'left' && prop !== 'width',
})<StickyTableCellProps>(({ left = 0, width }) => ({
  position: 'sticky',
  left: `${left}px`,
  zIndex: 2,
  background: '#fff',
  color: '#6F767E',
  ...(width && { width }),
}));
