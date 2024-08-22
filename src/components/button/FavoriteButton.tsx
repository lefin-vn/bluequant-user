import React from 'react';
import Button from '@mui/material/Button';

interface FavoriteButtonProps {
  checkMyAuthor?: boolean;
  startIcon: React.ReactNode;
  textContent: any;
  onClick?: () => void;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  checkMyAuthor,
  startIcon,
  textContent,
  onClick,
}) => {
  return (
    <Button
      variant='outlined'
      onClick={onClick}
      startIcon={startIcon}
      className='custom'
      disabled={checkMyAuthor}
      sx={{ minWidth: '165px' }}
    >
      {textContent}
    </Button>
  );
};

export default FavoriteButton;
