import { useState } from 'react';

export function usePopover() {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  //   const open = Boolean(anchorEl);
  //   const id = open ? 'account-popover' : undefined;

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return {
    handleClose,
    handleClick,
    anchorEl,
  };
}
