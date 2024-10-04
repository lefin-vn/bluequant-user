'use client';

import { BotAvatarName } from '@/common/bot/BotAvatarName';
import { CardWhiteShadow } from '@/components/card/Card';
import { EmptyData } from '@/components/EmptyData';
import { AlphaUsageModal } from '@/components/modal/ModalAlphaUsage';
import { SwapArrow } from '@/components/svgs/SwapArrow';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { ServerSideContext } from '@/context/ServerSideContext';
import useAlphaUsage from '@/hooks/use-alpha-usage';
import { FormatUtil } from '@/utils/format';
import {
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useContext } from 'react';

const TableMain = styled(TableContainer)(({ theme }) => ({
  '& th': {
    padding: '16px 5px',
    fontSize: '12px !important',
    lineHeight: '16px !important',
  },
  '& td': {
    padding: '4px 5px !important',
  },
  '& .first-child td': {
    paddingTop: '16px !important',
  },
})) as typeof Typography;

export const AlphaDetailUsage = () => {
  const t = useTranslations('index');
  const { alpha } = useContext(ServerSideContext);
  const {
    handleClose: closeAlphaUsage,
    handleOpen: openAlphaUsage,
    open: visibleAlphaUsage,
    data: dataAlphaUsage,
    itemCount: itemCountAlphaUsage,
    onLoadMore,
    setLoading: setLoadingAlphaUsage,
    loading: loadingAlphaUsage,
  } = useAlphaUsage(alpha?.id as number);
  return (
    <CardWhiteShadow sx={{ padding: 2 }}>
      <Typography variant={'body' as any}>{t('alpha_usage')}</Typography>
      <TableMain className='app-table' component={Paper}>
        <Table aria-label='simple table'>
          <TableHead sx={{ marginBottom: '16px !important' }}>
            <TableRow>
              <TableCell width='90px'>{t('bot_name')}</TableCell>
              <TableCell>
                <Stack justifyContent='center'>
                  <Typography variant={'sub' as any} component='span'>
                    {t('aum_usdt')}
                  </Typography>
                  <SwapArrow />
                </Stack>
              </TableCell>
              <TableCell sx={{ textAlign: 'center' }}>{t('usage')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {React.Children.toArray(
              dataAlphaUsage?.slice(0, 5).map((row, index) => (
                <TableRow>
                  <TableCell>
                    <Stack alignItems='flex-start'>
                      <BotAvatarName
                        name={row.bot?.name}
                        avatar={row.bot?.avatar}
                        slug={row.bot?.slug}
                        botId={row.bot?.id}
                        sizeAvatar={20}
                        fontSizeName={13}
                        maxWidthName={70}
                      />
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Stack alignItems='center' justifyContent='center'>
                      <AppTooltip
                        title={`${FormatUtil.formatCurrency(row.aum) || 0} USDT`}
                        arrow
                        className='primary'
                      >
                        <Stack alignItems='center' justifyContent='center'>
                          <Typography
                            sx={{
                              textAlign: 'center',
                              fontSize: '13px',
                              fontWeight: '600 !important',
                              maxWidth: '80px',
                              cursor: 'pointer',
                            }}
                            className='ellipsis'
                          >
                            {row?.aum
                              ? `${FormatUtil.formatCurrency(row.aum, 0)}`
                              : 0}
                          </Typography>
                          <span
                            style={{
                              color: 'rgb(0 0 0 / 77%)',
                              fontWeight: 'normal',
                              marginLeft: '3px',
                            }}
                          >
                            $
                          </span>
                        </Stack>
                      </AppTooltip>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        textAlign: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                      }}
                    >
                      {`${row.value}%`}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableMain>
      <AlphaUsageModal
        visible={visibleAlphaUsage}
        data={dataAlphaUsage}
        onLoadMore={onLoadMore}
        onClose={closeAlphaUsage}
        itemCount={itemCountAlphaUsage as number}
        setLoading={setLoadingAlphaUsage}
        loading={loadingAlphaUsage}
      />
      {!itemCountAlphaUsage && <EmptyData />}

      <Button
        fullWidth
        disabled={!itemCountAlphaUsage}
        variant='outlined'
        color='inherit'
        sx={{ marginTop: 2 }}
        onClick={openAlphaUsage}
      >
        {t('btn_seeall')}
      </Button>
    </CardWhiteShadow>
  );
};
