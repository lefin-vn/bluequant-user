/* eslint-disable react/jsx-key */
'use client';
import { usePopover } from '@/hooks/use-popover';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
  Box,
  BoxProps,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Popover,
  SxProps,
  Typography,
  listItemIconClasses,
  listItemTextClasses,
  popoverClasses,
  styled,
  svgIconClasses,
} from '@mui/material';
import React from 'react';

const PopoverInfoAnchor = styled(Popover)(({ theme }) => ({
  [`& .${popoverClasses.paper}`]: {
    width: 300,
    boxShadow: 'rgba(0, 0, 0, 0.2) 0px 6px 32px',
    borderRadius: 12,
    [`${theme.breakpoints.down('sm')}`]: {
      left: 'unset !important',
      right: 30,
    },
  } as SxProps,
}));
const Description = styled(Typography)(({ theme }) => ({
  color: '#22252D',
  fontSize: 12,
  lineHeight: '16px',
  fontWeight: 400,
}));
const DescriptionHL = styled('span')(({ theme }) => ({
  color: '#E45F35',
}));
const ListItemStyle = styled(ListItem)(({ theme }) => ({
  padding: `4px 8px`,

  [`& .${listItemTextClasses.root}`]: {
    margin: 0,
  } as SxProps,

  [`& .${listItemIconClasses.root}`]: {
    minWidth: 20,
  } as SxProps,

  [`& .${svgIconClasses.root}`]: {
    height: 6,
    color: '#E45F35',
  },
}));

export function InvestmentPopover(props: BoxProps) {
  const { anchorEl, handleClick, handleClose } = usePopover();

  const ListContent = [
    <Description>
      <DescriptionHL>20%</DescriptionHL> lợi nhuận
    </Description>,
    <Description>
      <DescriptionHL>2%</DescriptionHL> bot owner hưởng
    </Description>,
    <Description>
      <DescriptionHL>2%</DescriptionHL> được chia cho alpha owners theo trọng số
      của alpha cấu phần lên bot
    </Description>,
    <Description>
      <DescriptionHL>2%</DescriptionHL> trả cho platform
    </Description>,
  ];

  return (
    <Box {...props}>
      <div style={{ color: '#336AEA' }} onClick={handleClick}>
        List of investments
      </div>
      <PopoverInfoAnchor
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        disableScrollLock
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        <Description px={1} pt={1}>
          Tổng người dùng bot phải trả:
        </Description>
        <List dense={true} sx={{ pt: 0 }}>
          {React.Children.toArray(
            ListContent.map((content) => (
              <ListItemStyle>
                <ListItemIcon>
                  <FiberManualRecordIcon />
                </ListItemIcon>
                <ListItemText primary={content} />
              </ListItemStyle>
            ))
          )}
        </List>
      </PopoverInfoAnchor>
    </Box>
  );
}
