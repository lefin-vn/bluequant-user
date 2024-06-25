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
  const [state, setState] = useState<string | null>(GetAlphaStatus.CREATED);
  const t = useTranslations('index');

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    setState(newAlignment || state);
    handleFilter({
      status: newAlignment as GetAlphaStatus,
    });
  };

  return (
    <Fragment>
      <Stack>
        <Box
          sx={{
            width: 300,
            ...sx,
            border: '3px solid #FFFFFF',
            borderRadius: 3,
          }}
        >
          <ToggleButtonGroup
            value={state}
            className='app-toggle'
            exclusive
            onChange={handleChangeState}
            aria-label='Range time - toggle'
          >
            <AppGrid container>
              <AppGrid xs={6}>
                <ToggleButton value={GetAlphaStatus.APPROVE} aria-label='2'>
                  {t('approve')}
                </ToggleButton>
              </AppGrid>
              <AppGrid xs={6}>
                <ToggleButton value={GetAlphaStatus.CREATED} aria-label='2'>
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
