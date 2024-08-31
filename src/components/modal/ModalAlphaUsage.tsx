import { BotAvatarName } from '@/common/bot/BotAvatarName';
import { SwapArrow } from '@/components/svgs/SwapArrow';
import { BotCompositions } from '@/dto/bot-dto/bot-dto';
import { FormatUtil } from '@/utils/format';
import {
  Button,
  DialogTitle,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppScroll } from '../Scroll';
import { AppModal } from './AppModal';
import { SkeletonComponent } from './ModalFavorite';

export const AlphaUsageModal = ({
  visible,
  data,
  onLoadMore,
  onClose,
  itemCount,
  loading,
  setLoading,
}: {
  visible: boolean;
  data: BotCompositions[];
  onLoadMore: (d: any) => void;
  onClose: () => void;
  itemCount: number;
  setLoading: (d: any) => void;
  loading: boolean;
}) => {
  const [page, setPage] = useState(1);
  const t = useTranslations('index');
  const limit = 7;
  const loadMore = page * limit < itemCount;
  const handleLoadMore = async () => {
    setLoading(true);
    await onLoadMore(page);
    setPage(page + 1);
    setLoading(false);
  };

  return (
    <AppModal onClose={onClose} open={visible} width={600}>
      <DialogTitle textAlign={'center'} sx={{ padding: 0 }}>
        <Typography variant='h5'>{t('alpha_usage')}</Typography>
      </DialogTitle>
      <AppScroll
        sx={{
          maxHeight: '300px',
          overflowY: 'auto',
          paddingRight: '16px',
          marginTop: '16px',
        }}
      >
        <Table aria-label='simple table' sx={{ borderCollapse: 'collapse' }}>
          <TableHead sx={{ marginBottom: '16px !important' }}>
            <TableRow sx={{ borderBottom: 'none !important' }}>
              <TableCell width={'50%'}>{t('bot_name')}</TableCell>
              <TableCell sx={{ textAlign: 'center' }}>
                <Stack>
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
              data?.map((row, index) => (
                <TableRow>
                  <TableCell sx={{ borderBottom: 'none' }}>
                    <Stack alignItems='flex-start'>
                      <BotAvatarName
                        name={row.bot?.name}
                        avatar={row.bot?.avatar}
                        slug={row.bot?.slug}
                        botId={row.bot?.id}
                      />
                    </Stack>
                  </TableCell>

                  <TableCell sx={{ borderBottom: 'none' }}>
                    <Stack alignItems='center' justifyContent='center'>
                      <Typography
                        sx={{
                          textAlign: 'center',
                          fontSize: '15px',
                          fontWeight: '600 !important',
                          maxWidth: '100px',
                          cursor: 'pointer',
                        }}
                        className='ellipsis'
                      >
                        {row?.aum ? `${FormatUtil.formatCurrency(row.aum)}` : 0}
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
                  </TableCell>
                  <TableCell sx={{ borderBottom: 'none' }}>
                    <Typography
                      sx={{
                        textAlign: 'center',
                        fontSize: '15px',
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
        {loading && <SkeletonComponent />}
        {loadMore && (
          <Stack alignItems='center' justifyContent='center'>
            <Button onClick={handleLoadMore} disabled={loading}>
              {loading ? 'Loading...' : 'Load More'}
            </Button>
          </Stack>
        )}
      </AppScroll>
    </AppModal>
  );
};
