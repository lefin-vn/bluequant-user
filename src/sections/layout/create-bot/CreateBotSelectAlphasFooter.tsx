'use client';

import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';

import {
  Button,
  Hidden,
  MenuItem,
  Select,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';

const MainComponent = styled(Stack)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  height: 60,
  backgroundColor: '#FFFFFF',
  width: '100%',
  alignItems: 'center',
  [`${theme.breakpoints.down('sm')}`]: {
    height: 130,
  } as SxProps,
}));

const LabelSaveTo = styled(Typography)(({ theme }) => ({
  color: '#6F767E',
  fontSize: 16,
  marginRight: 16,
  textWrap: 'nowrap',
}));

const SelectTemporary = styled(Select)(({ theme }) => ({
  width: 222,
  [`${theme.breakpoints.down('sm')}`]: {
    width: '100%',
  } as SxProps,
}));

const StackSelectTemporary = styled(Stack)(({ theme }) => ({
  [`${theme.breakpoints.down('sm')}`]: {
    width: '100%',
    marginBottom: 6,
  } as SxProps,
}));

const StackBtnGroup = styled(Stack)(({ theme }) => ({
  [`${theme.breakpoints.down('sm')}`]: {
    width: '100%',
    '& button': {
      width: '100%',
    },
  } as SxProps,
}));

export function CreateBotSelectAlphasFooter({
  onReview,
  onSave,
  onCancel,
}: {
  onReview: any;
  onSave: any;
  onCancel: any;
}) {
  return (
    <MainComponent>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack
            justifyContent='space-between'
            flexDirection={{ xs: 'column', sm: 'row' }}
          >
            <Hidden smDown>
              <Button variant='outlined' onClick={onCancel}>
                Cancel
              </Button>
            </Hidden>
            <Stack
              alignItems='center'
              gap={1}
              flexDirection={{ xs: 'column', sm: 'row' }}
            >
              <StackSelectTemporary alignItems='center'>
                <LabelSaveTo>Save to</LabelSaveTo>
                <SelectTemporary defaultValue={GetAlphaPStatisticsSort.all}>
                  <MenuItem value={GetAlphaPStatisticsSort.all}>
                    Temporary bot #1
                  </MenuItem>
                  <MenuItem value={GetAlphaPStatisticsSort.topReturns}>
                    Temporary bot #2
                  </MenuItem>
                  <MenuItem value={GetAlphaPStatisticsSort.topAum}>
                    Temporary bot #3
                  </MenuItem>
                </SelectTemporary>
              </StackSelectTemporary>
              <StackBtnGroup alignItems='center' gap={1}>
                <Hidden smUp>
                  <Button variant='outlined' onClick={onCancel}>
                    Cancel
                  </Button>
                </Hidden>
                <Button variant='outlined' onClick={onReview}>
                  Review
                </Button>
                <Button className='custom' variant='contained' onClick={onSave}>
                  Save change
                </Button>
              </StackBtnGroup>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </MainComponent>
  );
}
