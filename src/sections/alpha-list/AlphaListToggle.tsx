import { AppGrid } from '@/components/Grid';
import { GetAlphaStatus } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import {
  Box,
  Stack,
  SxProps,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';

type IAlphaListToggle = {
  sx?: SxProps;
  handleFilter: (data: { status: GetAlphaStatus }) => void;
};
export const AlphaListToggle = ({ sx, handleFilter }: IAlphaListToggle) => {
  const [state, setState] = useState<string | null>(GetAlphaStatus.APPROVE);
  const t = useTranslations('index');

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    const newStatus = newAlignment || state;
    setState(newStatus);
    handleFilter({
      status: newStatus as GetAlphaStatus,
    });
  };

  return (
    <Fragment>
      <Stack>
        <Box
          sx={{
            ...sx,
          }}
        >
          <ToggleButtonGroup
            value={state}
            className='app-toggle'
            exclusive
            onChange={handleChangeState}
            aria-label='Range time - toggle'
            sx={{ paddingLeft: '0 !important' }}
          >
            <AppGrid container>
              <AppGrid xs={6}>
                <ToggleButton value={GetAlphaStatus.APPROVE} aria-label='2'>
                  {t('approval')}
                </ToggleButton>
              </AppGrid>
              <AppGrid xs={6}>
                <ToggleButton value={GetAlphaStatus.PENDING} aria-label='2'>
                  {t('pending')}
                </ToggleButton>
              </AppGrid>
            </AppGrid>
          </ToggleButtonGroup>
        </Box>
      </Stack>
    </Fragment>
  );
};
