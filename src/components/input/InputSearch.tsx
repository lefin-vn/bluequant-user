import { InputBase, SxProps, inputBaseClasses, styled } from '@mui/material';

export const InputSearch = styled('div')(({ theme }) => ({
  position: 'relative',
  width: '100%',
}));

export const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 1),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1,
}));

export const InputIconSearch = styled(InputBase)(({ theme }) => ({
  [`& .${inputBaseClasses.input}`]: {
    paddingLeft: `calc(1em + ${theme.spacing(3)})`,
  } as SxProps,
}));
