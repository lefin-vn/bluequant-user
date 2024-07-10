'use client';

import { AppCheckbox } from '@/components/input/Checkbox';
import {
  Button,
  InputBase,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';

export default function StoryBookPage() {
  return (
    <Stack
      sx={{ height: '100vh' }}
      alignItems='center'
      justifyContent='center'
      direction='column'
      gap={2}
    >
      <Stack direction='column' gap={2}>
        <Typography variant='h5'>Form Field</Typography>
        <Stack gap={2}>
          <InputBase placeholder='InputBase' />
          <InputBase placeholder='InputBase disabled' disabled />
        </Stack>
        <Stack gap={2}>
          <Select value='1'>
            <MenuItem value='1'>Select</MenuItem>
            <MenuItem value='2'>Option 2</MenuItem>
          </Select>{' '}
          <Select value='1' disabled>
            <MenuItem value='1'>Select disabled</MenuItem>
            <MenuItem value='2'>Option 2</MenuItem>
          </Select>
        </Stack>
        <Stack>
          <AppCheckbox isChecked />
          <AppCheckbox isChecked partChecked />
          <AppCheckbox />
          <AppCheckbox disabled />
        </Stack>
      </Stack>
      <Stack direction='column' gap={2}>
        <Typography variant='h5'>Button</Typography>
        <Stack gap={2}>
          <Button variant='contained' className='custom'>
            Button contained custom
          </Button>

          <Button variant='contained' className='custom' disabled>
            Button contained custom disabled
          </Button>
        </Stack>
        <Stack gap={2}>
          <Button variant='contained' color='error'>
            Button contained red
          </Button>
          <Button variant='contained' color='error' disabled>
            Button contained red disabled
          </Button>
        </Stack>
        <Stack gap={2}>
          <Button variant='outlined' className='custom'>
            Button outlined custom
          </Button>
          <Button variant='outlined' className='custom' disabled>
            Button outlined custom disabled
          </Button>
        </Stack>
        <Stack gap={2}>
          <Button variant='outlined'>Button outlined</Button>
          <Button variant='outlined' disabled>
            Button outlined disabled
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}
