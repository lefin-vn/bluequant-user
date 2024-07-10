import AddIcon from '@mui/icons-material/Add';
import { Theme, useMediaQuery } from '@mui/material';
import { CardWhiteShadow } from '../card/Card';

export function EmptyCard({ onClick }: { onClick?: any }) {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <CardWhiteShadow
      sx={{
        cursor: 'pointer',
        borderColor: '#9A9FA5',
        borderStyle: 'dotted',
        height: isSmDown ? 205 : '100%',
      }}
      display='flex'
      alignItems='center'
      justifyContent='center'
      onClick={onClick || undefined}
    >
      <AddIcon fontSize='large' sx={{ color: '#494E5B' }} />
    </CardWhiteShadow>
  );
}
