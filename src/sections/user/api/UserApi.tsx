import React, { Fragment } from 'react';

import { CardWhiteShadow } from '@/components/card/Card';
import { EmptyData } from '@/components/EmptyData';
import { FormikInputDate } from '@/components/formik/FormikInputDate';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalCreateApi } from '@/components/modal/ModalCreateApi';
import { AppPagination } from '@/components/Pagination';
import { DeleteIconSvg } from '@/components/svgs/DeleteIcon';
import { TopAuthorData } from '@/data/top-author-data';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFetchApiKeyList } from '@/hooks/fetch/use-fetch-api-key-list';
import { getApiKeySlice } from '@/redux/slices/api-key-slice';
import { useAppSelector } from '@/redux/store';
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
import { RegexUtils } from '@/utils/regex';

export const UserApi = ({
  userInfo,
  isMyProfile = false,
}: {
  userInfo: UserDto;
  isMyProfile?: boolean;
}) => {
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { paramsGetApiKeyList, apiKeyList } = useAppSelector(getApiKeySlice);

  const {
    handleChangePage,
    handleChangeSort,
    handleFilter,
    handleChangeStatus,
  } = useFetchApiKeyList({
    ...paramsGetApiKeyList,
    userId: userInfo.id,
  });

  const alginNumber = isSmDown ? 'left' : 'right';
  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
    onReset: () => {},
  });
  return (
    <MainUserContentTab>
      <CardWhiteShadow>
        {isMyProfile && (
          <Stack
            justifyContent='space-between'
            alignItems={'center'}
            sx={{ mb: 1 }}
          >
            <Typography variant={'title1Semi' as any}>
              {t('api_list')}
            </Typography>
            <ModalCreateApi />
          </Stack>
        )}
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
            {apiKeyList && apiKeyList?.data?.length > 0 ? (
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
                    apiKeyList?.data.map((row, index) => (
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
                              {row.name || ''}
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
                              {RegexUtils.hiddenString(row.apiKey)}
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
                              {RegexUtils.hiddenString(row.secretKey)}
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
                              {RegexUtils.hiddenString(row.passphrase)}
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
                        {isMyProfile && (
                          <TableCell align={alginNumber} sx={{ width: '5%' }}>
                            <AppSvgIcon
                              width={24}
                              height={24}
                              icon={DeleteIconSvg()}
                            />
                          </TableCell>
                        )}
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
        {!!apiKeyList?.meta?.itemCount && (
          <Fragment>
            <AppPagination
              callbackChangePage={handleChangePage}
              count={apiKeyList.meta.pageCount}
              page={apiKeyList.meta.page + 1}
            />
          </Fragment>
        )}
      </CardWhiteShadow>
    </MainUserContentTab>
  );
};
