import React from 'react';
import Button from '@mui/material/Button';

interface FavoriteButtonProps {
  checkMyAuthor?: boolean;
  startIcon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  checkMyAuthor,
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
      disabled={checkMyAuthor}
    >
      {label}
    </Button>
  );
};

export default FavoriteButton;
