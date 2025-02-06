import { CardWhiteShadow } from '@/components/card/Card';
import { EmptyData } from '@/components/EmptyData';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ConfirmModal } from '@/components/modal/ModalConfirm';
import { ModalCreateApi } from '@/components/modal/ModalCreateApi';
import { DeleteIconSvg } from '@/components/svgs/DeleteIcon';
import { StickyTableCell } from '@/components/table/StickyTableCell';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVisible } from '@/hooks/use-visible';
import { getApiKeySlice, getApiKeyStart } from '@/redux/slices/api-key-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { apiKeyAuthRequest } from '@/request/apiKey.request';
import { HashUtil } from '@/utils/hash';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import {
  Box,
  Hidden,
  IconButton,
  Paper,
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
  useTheme,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { MainUserContentTab } from '../styles/user-component-style';
import {
  BtnRun,
  BtnStop,
} from '../styles/user-investment-status-content-style';
import { VisibleDotWithEye } from './VisibleDotWithEye';

export const UserApi = ({
  userInfo,
  isMyProfile = false,
}: {
  userInfo: UserDto;
  isMyProfile?: boolean;
}) => {
  const [visibleApiKey, setVisibleApiKey] = useState<number[]>([]);
  const [visibleSecretRows, setVisibleSecretRows] = useState<number[]>([]);
  const [visiblePassphrases, setVisiblePassphrases] = useState<number[]>([]);

  const [apiKeyInfo, setApiKeyInfo] = useState<{ id: number; name: string }>();
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const dispatch = useAppDispatch();
  const { apiKeyList } = useAppSelector(getApiKeySlice);
  const {
    open: visibleConfirmModal,
    handleClose: closeConfirmModal,
    handleOpen: openConfirmModal,
  } = useVisible();
  const deleteAPIkey = async (id: number) => {
    await apiKeyAuthRequest.deleteApiKey(id);
    await dispatch(getApiKeyStart());
    toast.success('Delete Api key successfully');
  };
  const alignNumber = isSmDown ? 'left' : 'right';

  const toggleShowApiKey = (id: number) => {
    if (visibleApiKey.includes(id))
      setVisibleApiKey(visibleApiKey.filter((rowId) => rowId !== id));
    else setVisibleApiKey([...visibleApiKey, id]);
  };

  const toggleShowSecret = (id: number) => {
    if (visibleSecretRows.includes(id))
      setVisibleSecretRows(visibleSecretRows.filter((rowId) => rowId !== id));
    else setVisibleSecretRows([...visibleSecretRows, id]);
  };

  const toggleShowPassphrase = (id: number) => {
    if (visiblePassphrases.includes(id))
      setVisiblePassphrases(visiblePassphrases.filter((rowId) => rowId !== id));
    else setVisiblePassphrases([...visiblePassphrases, id]);
  };

  const theme = useTheme();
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

        <TableContainer className='app-table' component={Paper}>
          <Table sx={{ minWidth: 900 }} aria-label='simple table'>
            {apiKeyList && apiKeyList?.data?.length > 0 ? (
              <>
                <TableHead>
                  <TableRow>
                    <Hidden smDown>
                      <StickyTableCell align='left' sx={{ width: '5%' }}>
                        {t('id')}
                      </StickyTableCell>
                    </Hidden>
                    <StickyTableCell
                      align='left'
                      sx={{ width: '20%' }}
                      left={isSmDown ? 0 : 49}
                    >
                      {t('name')}
                    </StickyTableCell>
                    <TableCell align='left' sx={{ width: '15%' }}>
                      {t('api_key')}
                    </TableCell>
                    <TableCell align='left' sx={{ width: '20%' }}>
                      {t('api_secret')}
                    </TableCell>
                    <TableCell align='left' sx={{ width: '10%' }}>
                      {t('exchange')}
                    </TableCell>
                    <TableCell align='left' sx={{ width: '20%' }}>
                      {t('passphrase')}
                    </TableCell>
                    <TableCell align='center' sx={{ width: '15%' }}>
                      {t('status')}
                    </TableCell>
                    <TableCell align={alignNumber} sx={{ width: '5%' }} />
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
                        <Hidden smDown>
                          <StickyTableCell
                            component='th'
                            scope='row'
                            sx={{ width: '5%' }}
                          >
                            <Box style={{ paddingBottom: '20px' }}>
                              <Typography variant={'body2Semi' as any}>
                                {row?.id}
                              </Typography>
                            </Box>
                          </StickyTableCell>
                        </Hidden>
                        <StickyTableCell
                          component='th'
                          scope='row'
                          sx={{ width: '20%' }}
                          left={isSmDown ? 0 : 49}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            <Typography variant={'body2Semi' as any}>
                              {row.name || ''}
                            </Typography>
                          </Box>
                        </StickyTableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '15%' }}
                        >
                          <Stack
                            style={{ paddingBottom: '20px' }}
                            alignItems='center'
                          >
                            <Typography
                              variant={'body2Semi' as any}
                              minWidth={49}
                              maxWidth={130}
                              sx={{
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                              }}
                            >
                              {visibleApiKey.includes(row.id)
                                ? HashUtil.aesDecrypt(row.apiKey)
                                : '******'}
                            </Typography>
                            <IconButton
                              onClick={() => toggleShowApiKey(row.id)}
                              sx={{ marginLeft: '7px' }}
                            >
                              {visibleApiKey.includes(row.id) ? (
                                <VisibilityOff sx={{ fontSize: '17px' }} />
                              ) : (
                                <Visibility
                                  sx={{
                                    fontSize: '17px',
                                    paddingBottom: '2px',
                                  }}
                                />
                              )}
                            </IconButton>
                          </Stack>
                        </TableCell>

                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '20%' }}
                        >
                          <Stack
                            style={{ paddingBottom: '20px' }}
                            alignItems='center'
                          >
                            <Typography
                              variant={'body2Semi' as any}
                              minWidth={50}
                              maxWidth={130}
                              sx={{
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                              }}
                            >
                              {visibleSecretRows.includes(row.id)
                                ? HashUtil.aesDecrypt(row.secretKey)
                                : '******'}
                            </Typography>
                            <IconButton
                              onClick={() => toggleShowSecret(row.id)}
                              sx={{ marginLeft: '7px' }}
                            >
                              {visibleSecretRows.includes(row.id) ? (
                                <VisibilityOff sx={{ fontSize: '17px' }} />
                              ) : (
                                <Visibility
                                  sx={{
                                    fontSize: '17px',
                                    paddingBottom: '2px',
                                  }}
                                />
                              )}
                            </IconButton>
                          </Stack>
                        </TableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '10%' }}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            <Typography
                              variant={'body2Semi' as any}
                              color={theme.palette.secondary.main}
                            >
                              {row?.exchangeType}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '20%' }}
                        >
                          <VisibleDotWithEye
                            visible={visiblePassphrases.includes(row.id)}
                            value={HashUtil.aesDecrypt(row.passphrase)}
                            callbackToggle={() => toggleShowPassphrase(row.id)}
                          />

                          {/* <Stack
                            style={{ paddingBottom: '20px' }}
                            alignItems='center'
                          >
                            <Typography
                              variant={'body2Semi' as any}
                              minWidth={50}
                              maxWidth={130}
                              sx={{
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                              }}
                            >
                              {visiblePassphrases.includes(row.id)
                                ? HashUtil.aesDecrypt(row.passphrase)
                                : '******'}
                            </Typography>
                            <IconButton
                              onClick={() => toggleShowPassphrase(row.id)}
                              sx={{ marginLeft: '7px' }}
                            >
                              {visiblePassphrases.includes(row.id) ? (
                                <VisibilityOff sx={{ fontSize: '17px' }} />
                              ) : (
                                <Visibility
                                  sx={{
                                    fontSize: '17px',
                                    paddingBottom: '2px',
                                  }}
                                />
                              )}
                            </IconButton>
                          </Stack> */}
                        </TableCell>
                        <TableCell
                          component='th'
                          scope='row'
                          sx={{ width: '15%', textAlign: 'center' }}
                        >
                          <Box style={{ paddingBottom: '20px' }}>
                            {row?.isActive ? (
                              <BtnRun
                                style={{
                                  color: 'white',
                                  padding: '4px 20px',
                                  height: '24px',
                                  width: '100px',
                                }}
                                disabled
                              >
                                {t('running')}
                              </BtnRun>
                            ) : (
                              <BtnStop
                                style={{
                                  color: '#D2311B',
                                  padding: '4px 20px',
                                  height: '24px',
                                  width: '100px',
                                }}
                                disabled
                              >
                                {t('stop')}
                              </BtnStop>
                            )}
                          </Box>
                        </TableCell>
                        {isMyProfile && (
                          <TableCell sx={{ width: '5%' }}>
                            <Box
                              sx={{ paddingBottom: '13px' }}
                              className='hover'
                              onClick={() => {
                                setApiKeyInfo({ id: row?.id, name: row?.name });
                                openConfirmModal();
                              }}
                            >
                              <AppSvgIcon
                                width={24}
                                height={24}
                                icon={DeleteIconSvg()}
                              />
                            </Box>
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
          <ConfirmModal
            onClose={closeConfirmModal}
            onConfirm={() => deleteAPIkey(apiKeyInfo?.id as number)}
            visible={visibleConfirmModal}
            title={t('confirm_delete')}
          >
            <Typography textAlign='center' fontSize={17}>
              {`Are you sure you want to delete the API: `}
            </Typography>
            <Stack justifyContent='center' mt={1} direction='row'>
              <Typography>
                {`ID: `}
                <Typography component='span' fontWeight='bold' mr={1}>
                  {apiKeyInfo?.id}
                </Typography>
              </Typography>
              <Typography className='ellipsis' sx={{ maxWidth: '200px' }}>
                {` Name: `}
                <Typography component='span' fontWeight='bold'>
                  {apiKeyInfo?.name}
                </Typography>
              </Typography>
            </Stack>
          </ConfirmModal>
        </TableContainer>
      </CardWhiteShadow>
    </MainUserContentTab>
  );
};
