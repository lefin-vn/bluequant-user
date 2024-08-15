import { IThemeCustom } from '@/sections/theme/theme';
import { useTheme } from '@emotion/react';
import {
  Pagination,
  PaginationItem,
  PaginationProps,
  Stack,
  paginationItemClasses,
} from '@mui/material';
import { useTranslations } from 'next-intl';

export const AppPagination = (
  props: PaginationProps & {
    callbackChangePage;
  }
) => {
  const t = useTranslations('index');
  const theme = useTheme() as IThemeCustom;

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    props?.callbackChangePage && props?.callbackChangePage(value);
  };

  return (
    <Stack alignItems='center' mt={5} justifyContent='center'>
      <Pagination
        count={props.count}
        page={props.page}
        variant='outlined'
        shape='rounded'
        onChange={handleChange}
        hidden={props.hidden || false}
        renderItem={(item) => (
          <PaginationItem
            slots={{
              previous: () => <div>{t('prev')}</div>,
              next: () => <div>{t('next')}</div>,
            }}
            {...item}
          />
        )}
        sx={{
          [`& .${paginationItemClasses.root}`]: {
            background: 'white',
            border: '1px solid #F1F1F1',
            borderRadius: '8px',
            ...theme.typography.sub,
            color: theme.palette.body,
          },
          [`& .${paginationItemClasses.ellipsis}, .${paginationItemClasses.previousNext}`]:
            {
              background: 'transparent',
              border: 'none',
            },
          [`& .${paginationItemClasses.root}.Mui-selected`]: {
            background: '#2F80ED',
            color: '#FFFFFF',
            border: 'none',
          },
        }}
      />
    </Stack>
  );
};
