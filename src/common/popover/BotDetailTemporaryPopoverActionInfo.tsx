/* eslint-disable react/jsx-key */
'use client';

import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
  Alert,
  Box,
  BoxProps,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  SxProps,
  Typography,
  listItemIconClasses,
  listItemTextClasses,
  styled,
  svgIconClasses,
} from '@mui/material';
import React from 'react';

const Description = styled(Typography)(({ theme }) => ({
  color: '#22252D',
  fontSize: 13,
  lineHeight: '16px',
  fontWeight: 400,
}));

const DescriptionHL = styled('span')(({ theme }) => ({
  color: '#E45F35',
}));

const ListItemStyle = styled(ListItem)(({ theme }) => ({
  padding: `4px 0`,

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

export function BotDetailTemporaryMoreInfoPopover(props: BoxProps) {
  const ListContent = [
    <Description>
      <DescriptionHL>2%</DescriptionHL> for the bot owner
    </Description>,
    <Description>
      <DescriptionHL>16%</DescriptionHL> for the alpha owner
    </Description>,
    <Description>
      <DescriptionHL>2%</DescriptionHL> for the BlueQuant platform
    </Description>,
  ];

  return (
    <Box {...props}>
      <Alert
        severity='info'
        icon={false}
        sx={{
          borderRadius: 2.5,
        }}
      >
        <Description>In which:</Description>
        <List dense={true} sx={{ p: 0 }}>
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
      </Alert>
    </Box>
  );
}
