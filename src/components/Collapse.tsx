'use client';
import { useVisible } from '@/hooks/use-visible';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Box,
  Collapse,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { Fragment } from 'react';

const Underline = styled('div')(({ theme }) => ({
  marginTop: 24,
  height: 3,
  backgroundColor: '#F4F4F4',
  [theme.breakpoints.down('sm')]: {
    marginTop: 24,
  } as SxProps,
}));

export function AppCollapse({
  children,
  text,
  disableUnderline,
}: {
  children: string;
  text?: any;
  disableUnderline?: boolean;
}) {
  const { open, handleToggle } = useVisible();
  const defaultText = `Lorem Ipsum is simply dummy text of the printing and typesetting
  industry. Lorem Ipsum has been the industry standard dummy text ever
  since the 1500s, when an unknown printer took a galley of type and
  scrambled it to make a type specimen book. It has survived not only
  five centuries, but also the leap into electronic typesetting,
  remaining essentially unchanged. It was popularised in the 1960s with
  the release of Letraset sheets containing Lorem Ipsum passages, and
  more recently with desktop publishing software like Aldus PageMaker
  including versions of Lorem Ipsum.`;
  return (
    <Fragment>
      {!disableUnderline && <Underline></Underline>}
      <Stack justifyContent='space-between' mt={3}>
        <Typography
          style={{
            fontWeight: 600,
            fontSize: 18,
            lineHeight: `28px`,
          }}
        >
          {children}
        </Typography>
        <Box onClick={handleToggle}>{open ? <RemoveIcon /> : <AddIcon />}</Box>
      </Stack>
      <Collapse in={open}>
        <Typography
          component='div'
          dangerouslySetInnerHTML={{ __html: text || defaultText }}
        />
      </Collapse>
    </Fragment>
  );
}
