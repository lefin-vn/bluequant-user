import { Box, styled } from '@mui/material';

export const ContainerDotted = styled(Box)(({ theme }) => ({
  border: '1px dotted #7F8596',
}));

export const BackgroundImageMove = styled('img')(({ theme }) => ({
  position: 'absolute',
  backgroundImage: `url('/images/background.svg')`,
  backgroundRepeat: 'repeat-y',
  backgroundPosition: 'top center',
  backgroundSize: '100% auto',
  zIndex: -1,
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  animation: 'backgroundMove 7s infinite',
  content: '""',
}));
