'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { NavigationLink } from '@/components/NavigationLink';
import { styled, Typography } from '@mui/material';

const ImgBlogCard = styled('img')(({ theme }) => ({
  width: '100%',
  borderRadius: 2,
}));

export const BlogCard = () => {
  return (
    <CardWhiteShadow className='cm-hv-card'>
      <ImgBlogCard src='/images/blog_temp.png' alt='blog main image' />
      <NavigationLink
        href={'/blog-list/1'}
        style={{ textDecoration: 'none', color: 'unset' }}
      >
        <Typography variant='h5' mt={2}>
          EVERYTHING WE SHOULD HAVE SAID
        </Typography>
      </NavigationLink>
      <Typography variant='body2' mt={1}>
        Blank Street isn’t a coffee shop. It’s a thesis on the future of urban
        pickup and brand discovery.
      </Typography>
      <Typography variant={'sub' as any} mt={1.5}>
        15 Oct 2022 at 09:42 AM
      </Typography>
    </CardWhiteShadow>
  );
};
