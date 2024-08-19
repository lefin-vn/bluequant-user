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

const SkeletonComponent = () => {
  const skeletonItems = GenerateUtil.generateSkeletonArray(5);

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
}: {
  visible: boolean;
  data: UserDto[];
  onLoadMore: (d: any) => void;
  onClose: () => void;
  itemCount: number;
}) => {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const t = useTranslations('index');
  const limit = 15;
  const loadMore = page * limit < itemCount;
  const handleLoadMore = async () => {
    setLoading(true);
    await onLoadMore(page);
    setPage(page + 1);
    setLoading(false);
  };

  return (
    <AppModal onClose={onClose} open={visible}>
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
            <ListItem key={index}>
              <ListItemAvatar>
                <Avatar
                  alt={'alpha avatar'}
                  src={
                    GenerateUtil.url(user?.avatar) ||
                    Constants.defaultAlphaImage
                  }
                />
              </ListItemAvatar>
              <Typography sx={{ fontWeight: 600 }}>{user.name}</Typography>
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
