import React from 'react';
import Button from '@mui/material/Button';

interface FavoriteButtonProps {
  isMyProfile?: boolean;
  startIcon: React.ReactNode;
  label: any;
  onClick?: () => void;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  isMyProfile,
  startIcon,
  label,
  onClick,
}) => {
  return (
    <Button
      variant='outlined'
      onClick={onClick}
      startIcon={startIcon}
      className='custom'
      disabled={isMyProfile}
      sx={{ minWidth: '165px' }}
    >
      {label}
    </Button>
  );
};

export default FavoriteButton;
