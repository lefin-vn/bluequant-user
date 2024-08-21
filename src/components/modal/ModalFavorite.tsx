import React, { useEffect, useState } from 'react';
import {
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  Typography,
  DialogTitle,
  Box,
  Button,
  Stack,
  Skeleton,
} from '@mui/material';
import { UserDto } from '@/dto/user-dto/user-dto';
import { AppModal } from './AppModal';
import { GenerateUtil } from '@/utils/generate';
import Constants from '@/utils/constant';
import { AppScroll } from '../Scroll';
import { useTranslations } from 'next-intl';
import { NavigationLink } from '../NavigationLink';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import { CopyIcon } from '../icon/CopyIcon';

const SkeletonComponent = () => {
  const skeletonItems = GenerateUtil.generateSkeletonArray(4);

  return (
    <Box>
      {skeletonItems.map((item, index) => (
        <Box key={index} display='flex' alignItems='center' mb={2}>
          <Stack alignItems='center' ml={2}>
            <Skeleton variant='circular'>
              <Avatar />
            </Skeleton>
            <Box sx={{ width: 150 }} ml={1}>
              <Skeleton animation='wave' sx={{ height: '30px' }} />
            </Box>
          </Stack>
        </Box>
      ))}
    </Box>
  );
};

const FavoriteModal = ({
  visible,
  data,
  onLoadMore,
  onClose,
  itemCount,
  fetchData,
  loading,
  setLoading,
}: {
  visible: boolean;
  data: UserDto[];
  onLoadMore: (d: any) => void;
  onClose: () => void;
  itemCount: number;
  fetchData;
  setLoading: (d: any) => void;
  loading: boolean;
}) => {
  const [page, setPage] = useState(1);
  const t = useTranslations('index');

  const { myProfile } = useAppSelector(getUserSlice);
  useEffect(() => {
    if (visible && loading) {
      const getFavoriteList = async () => {
        await fetchData();
        setLoading(false);
      };
      getFavoriteList();
    }
  }, [visible]);
  const checkMyAuthor = (user) => myProfile?.id === user?.id;
  const limit = 15;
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
        <Typography variant='h5'>{t('user_favorite')}</Typography>
      </DialogTitle>
      <AppScroll
        sx={{
          maxHeight: '300px',
          overflowY: 'auto',
          paddingRight: '16px',
          marginTop: '16px',
        }}
      >
        <List>
          {data?.map((user, index) => (
            <ListItem
              key={index}
              sx={{ display: 'flex', justifyContent: 'space-between' }}
            >
              <>
                <Stack alignItems='center'>
                  <NavigationLink
                    href={
                      checkMyAuthor(user)
                        ? `/my-profile`
                        : `/author/${user.name}_${user.id}`
                    }
                    style={{
                      textDecoration: 'none',
                      color: 'unset',
                    }}
                  >
                    <Stack alignItems='center'>
                      <Avatar
                        alt={'alpha avatar'}
                        src={
                          GenerateUtil.url(user?.avatar) ||
                          Constants.defaultAlphaImage
                        }
                      />
                      <Typography
                        sx={{
                          fontWeight: 600,
                          marginLeft: '13px',
                          fontSize: '16px',
                          maxWidth: '180px',
                        }}
                      >
                        {user.name}
                      </Typography>
                    </Stack>
                  </NavigationLink>

                  <Stack
                    alignItems='center'
                    sx={{
                      marginTop: '5px',
                      marginLeft: user?.name ? '8px' : '0',
                    }}
                  >
                    <Typography
                      variant={'body2Semi' as any}
                      sx={{
                        fontSize: '13px',
                      }}
                    >
                      <a
                        href={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${user?.evmAddress}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='hover'
                        style={{ textDecoration: 'none', color: '#000000ad' }}
                      >
                        {FormatUtil.ellipsisAddress(user?.evmAddress as any)}
                      </a>
                    </Typography>
                    <CopyIcon CopyValue={user?.evmAddress} />
                  </Stack>
                </Stack>
              </>
              <NavigationLink
                href={
                  checkMyAuthor(user)
                    ? `/my-profile`
                    : `/author/${user.name}_${user.id}`
                }
                style={{ textDecoration: 'none' }}
              >
                <Button
                  variant='outlined'
                  className='custom'
                  sx={{ padding: '0 8px', height: '35px', fontSize: '13px' }}
                >
                  View profile
                </Button>
              </NavigationLink>
            </ListItem>
          ))}
          {loading && <SkeletonComponent />}
        </List>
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

export default FavoriteModal;
