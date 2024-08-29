import { UserAvatarAddress } from '@/common/user/UserAvatarAddress';
import { UserDto } from '@/dto/user-dto/user-dto';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { GenerateUtil } from '@/utils/generate';
import {
  Avatar,
  Box,
  Button,
  DialogTitle,
  List,
  ListItem,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { NavigationLink } from '../NavigationLink';
import { AppScroll } from '../Scroll';
import { AppModal } from './AppModal';

export const SkeletonComponent = () => {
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
              <UserAvatarAddress
                evmAddress={user?.evmAddress}
                name={user?.name}
                userId={user?.id}
                avatar={user.avatar}
                takeAll
              />
              <NavigationLink
                href={
                  GenerateUtil.isMyProfile(myProfile?.id, user?.id)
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
