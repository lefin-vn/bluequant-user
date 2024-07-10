import React, { Fragment } from 'react';

import { CardWhiteShadow } from '@/components/card/Card';
import { EmptyData } from '@/components/EmptyData';
import { AppPagination } from '@/components/Pagination';
import { FormikInputDate } from '@/components/formik/FormikInputDate';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { DeleteIconSvg } from '@/components/svgs/DeleteIcon';
import { TopAuthorData } from '@/data/top-author-data';
import {
  Box,
  Button,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { MainUserContentTab } from '../styles/user-component-style';

export const UserApi = () => {
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const alginNumber = isSmDown ? 'left' : 'right';
  // temp
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
    onReset: () => {},
  });
  return (
    <MainUserContentTab>
      <CardWhiteShadow>
        <Stack
          justifyContent='space-between'
          alignItems={'center'}
          sx={{ mb: 1 }}
        >
          <Typography variant={'title1Semi' as any}>{t('api_list')}</Typography>
          <Button
            sx={{ height: 40, fontWeight: 600 }}
            className='custom'
            variant='contained'
          >
            {t('create_api')}
          </Button>
        </Stack>
        <Box sx={{ display: 'flex', marginBottom: '16px' }}>
          <Box sx={{ flex: '0 1 500px' }}>
            <Stack spacing={{ xs: 1 }} useFlexGap flexWrap={'wrap-reverse'}>
              <Box sx={{ flex: '1 0 100px' }}>
                <FormikInputDate
                  name='from'
                  placeholder={t('from')}
                  formik={formik}
                />
              </Box>
              <Box sx={{ flex: '1 0 100px' }}>
                <FormikInputDate
                  name='to'
                  placeholder={t('to')}
                  formik={formik}
                />
              </Box>
              <Box sx={{ flex: '1 0 200px' }}>
                <Select value={'all'} onChange={() => {}}>
                  <MenuItem value={'all'}>{t('all_status')}</MenuItem>
                </Select>
              </Box>
            </Stack>
          </Box>
        </Box>

        <TableContainer className='app-table' component={Paper}>
          <Table sx={{ minWidth: 900 }} aria-label='simple table'>
            {TopAuthorData && TopAuthorData?.length > 0 ? (
              <>
                <TableHead>
                  <TableRow>
                    <TableCell align='left' sx={{ width: '20%' }}>
                      {t('name')}
                    </TableCell>

                    <TableCell align='left' sx={{ width: '15%' }}>
                      {t('api_key')}
                    </TableCell>
                    <TableCell align='left' sx={{ width: '20%' }}>
                      {t('api_secret')}
                    </TableCell>
                    <TableCell align='left' sx={{ width: '20%' }}>
                      {t('passphrase')}
                    </TableCell>
                    <TableCell align='left' sx={{ width: '15%' }}>
                      {t('status')}
                    </TableCell>
                    <TableCell
                      align={alginNumber}
                      sx={{ width: '5%' }}
                    ></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {React.Children.toArray(
                    TopAuthorData.map((row, index) => (
                      <TableRow
                        sx={{
                          borderBottom: '1px solid #DCDCDC',
                        }}
                      >
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '20%' }}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            <Typography variant={'body2Semi' as any}>
                              Name
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '15%' }}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            <Typography variant={'body2Semi' as any}>
                              8237f4...as1
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '20%' }}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            <Typography variant={'body2Semi' as any}>
                              823******************as1
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '20%' }}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            <Typography variant={'body2Semi' as any}>
                              823******************as1
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '15%' }}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            <Button
                              // variant='contained'
                              style={{
                                color: 'white',
                                padding: '4px 20px',
                                height: '24px',
                              }}
                              sx={{ backgroundColor: 'green' }}
                              disabled
                            >
                              Running
                            </Button>
                          </Box>
                        </TableCell>
                        <TableCell align={alginNumber} sx={{ width: '5%' }}>
                          <AppSvgIcon
                            width={24}
                            height={24}
                            icon={DeleteIconSvg()}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </>
            ) : (
              <EmptyData />
            )}
          </Table>
        </TableContainer>
        <Fragment>
          <AppPagination callbackChangePage={() => {}} count={10} page={1} />
        </Fragment>
      </CardWhiteShadow>
    </MainUserContentTab>
  );
};
