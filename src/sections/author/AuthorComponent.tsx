// 'use client';

// import { AlphaListShare } from '@/common/alpha/AlphaListShare';
// import { BotListShare } from '@/common/bot/BotList';
// import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
// import FavoriteButton from '@/components/button/FavoriteButton';
// import {
//   AppContainer,
//   ChildPaddingContainer,
// } from '@/components/card/Container';
// import { AppSvgIcon } from '@/components/icon/SvgIcon';
// import FavoriteModal from '@/components/modal/ModalFavorite';
// import { DeleteIconSvg } from '@/components/svgs/DeleteIcon';
// import { FacebookSvg } from '@/components/svgs/Facebook';
// import { HeartFillSvg } from '@/components/svgs/HeartFill';
// import { InstagramSvg } from '@/components/svgs/Instagram';
// import { LinkedinSvg } from '@/components/svgs/Linkedin';
// import { TwitterSvg } from '@/components/svgs/Twitter';
// import { ServerSideContext } from '@/context/ServerSideContext';
// import { AuthorPageTabName } from '@/dto/user-dto/user.enum';
// import useUserFavorite from '@/hooks/use-favorite-user';
// import { useVerifyLogin } from '@/hooks/use-verify-login';
// import { useIntlRouter } from '@/navigation';
// import {
//   SnackBarMessage,
//   setSnackBarMessage,
// } from '@/redux/slices/layout-slice';
// import { getUserSlice, updateAuthorList } from '@/redux/slices/user-slice';
// import { useAppDispatch, useAppSelector } from '@/redux/store';
// import { userAuthRequest, userRequest } from '@/request/user.request';
// import { DefaultLayout } from '@/sections/layout/DefaultLayout';
// import { UserOverview } from '@/sections/user/overview/UserOverview';
// import Constants from '@/utils/constant';
// import { GenerateUtil } from '@/utils/generate';
// import {
//   Avatar,
//   Box,
//   Divider,
//   Grid,
//   Stack,
//   SxProps,
//   Theme,
//   Typography,
//   styled,
//   useMediaQuery,
// } from '@mui/material';
// import { useTranslations } from 'next-intl';
// import { useSearchParams } from 'next/navigation';
// import { useCallback, useContext } from 'react';
// import { IThemeCustom } from '../theme/theme';
// import { AuthorTab } from './AuthorTab';

// const AuthorCoverImage = styled('img')(({ theme }) => ({
//   width: '100%',
//   height: '100%',
//   borderBottomRightRadius: '8px',
//   borderBottomLeftRadius: '8px',
// }));

// const AuthorAvatar = styled(Avatar)(({ theme }) => ({
//   width: 150,
//   height: 150,
//   border: '2px solid #ffffff',
// }));

// const UserName = styled(Typography)(({ theme }) => ({
//   ...(theme as IThemeCustom).typography.title1Big,
// }));

// const TotalFavorite = styled(Typography)(({ theme }) => ({
//   ...(theme as IThemeCustom).typography.bodyRegular,
//   fontSize: 14,
//   fontWeight: 400,
//   color: '#6F767E',
// }));

// const AuthorDetailInformation = styled(Stack)(({ theme }) => ({
//   position: 'relative',
//   width: '100%',
//   justifyContent: 'space-between',
//   translate: '0 -37px',
//   [theme.breakpoints.down('sm')]: {
//     flexDirection: 'column',
//     alignItems: 'center',
//     translate: 'none',
//     backgroundColor: 'rgba(252, 252, 252, 1)',
//     width: '100vw',
//     marginLeft: -16,
//   } as SxProps,
// }));

// const SocialNetworkList = styled(Stack)(({ theme }) => ({
//   gap: 20,
//   alignItems: 'center',
//   paddingTop: '20px',
//   [theme.breakpoints.down('sm')]: {
//     flexDirection: 'column',
//     width: '100%',
//   } as SxProps,
// }));

// const DividerItem = styled(Divider)(({ theme }) => ({
//   background: '#6F767E',
//   width: '1px',
//   height: '40px',
//   [theme.breakpoints.down('sm')]: {
//     display: 'none',
//   } as SxProps,
// }));

// const AuthorAvatarInfo = styled(Stack)(({ theme }) => ({
//   flexDirection: 'column',
//   gap: 8,
//   [theme.breakpoints.down('sm')]: {
//     alignItems: 'center',
//   } as SxProps,
// }));

// const ListItem = styled(Stack)(({ theme }) => ({
//   [theme.breakpoints.down('sm')]: {
//     gap: '4px',
//   } as SxProps,
// }));

// const ChildContainer = styled(ChildPaddingContainer)(({ theme }) => ({
//   [theme.breakpoints.down('sm')]: {} as SxProps,
// }));

// const InfoWrapper = styled(Stack)(({ theme }) => ({
//   width: '100%',
//   justifyContent: 'space-between',
//   [theme.breakpoints.down('sm')]: {
//     flexDirection: 'column',
//     position: 'relative',
//     top: '-50px',
//   } as SxProps,
// }));

// export const AuthorComponent = () => {
//   const { author, setAuthor } = useContext(ServerSideContext);
//   const { checkLogin } = useVerifyLogin();
//   const {
//     handleClose: closeUserFavorite,
//     handleOpen: openUserFavorite,
//     open: visibleUserFavorite,
//     data: dataUserFavorite,
//     itemCount: itemCountUserFavorite,
//     fetchData: fetchDataUserFavorite,
//     onLoadMore,
//     setLoading: setLoadingUserFavorite,
//     loading: loadingUserFavorite,
//   } = useUserFavorite(author?.id as number);
//   const dispatch = useAppDispatch();

//   const t = useTranslations('index');
//   const searchParams = useSearchParams();
//   const router = useIntlRouter();
//   const isSmDown = useMediaQuery((theme: Theme) =>
//     theme.breakpoints.down('sm')
//   );
//   const { myProfile } = useAppSelector(getUserSlice);

//   const search = searchParams?.get('tab');
//   const tabName = AuthorPageTabName[search || ''] || AuthorPageTabName.OVERVIEW;
//   const checkFavoriteAuthor =
//     !!myProfile?.id &&
//     !!author?.userFavorite?.followerIds?.includes(myProfile?.id);
//   const handleFavoriteAlpha = useCallback(async () => {
//     if (!author?.id || !myProfile?.id) return;
//     const newFavoriteUserIds = await userAuthRequest.changeFavoriteAuthor(
//       author.id,
//       checkFavoriteAuthor
//     );
//     dispatch(
//       updateAuthorList({
//         authorId: author.id,
//         newFollowerIds: newFavoriteUserIds,
//       })
//     );

//     dispatch(
//       setSnackBarMessage({
//         visible: true,
//         snackbarMessage: !checkFavoriteAuthor
//           ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
//           : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
//       })
//     );
//     const res = await userRequest.getInfoById(author.id);
//     setAuthor(res);
//     setLoadingUserFavorite(true);
//   }, [author?.id, checkFavoriteAuthor, dispatch, myProfile?.id]);
//   return (
//     <DefaultLayout>
//       <BreadCrumbsNav />

//       <Box
//         sx={{
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           textAlign: 'end',
//           height: '300px',
//           marginTop: '40px',
//           width: '100%',
//           ...(isSmDown && {
//             height: '110px',
//             maxWidth: '500px',
//             padding: '0 25px',
//             background: '#fcfcfc',
//           }),
//         }}
//       >
//         <Box
//           sx={{
//             maxWidth: '1250px',
//             width: '100%',
//             height: '100%',
//             margin: 'auto',
//             padding: { xs: '0', sm: '0 32px' },
//           }}
//         >
//           <AuthorCoverImage
//             src={
//               GenerateUtil.url(author?.coverPhoto) ||
//               Constants.defaultCoverPhoto
//             }
//             alt='Cover photo'
//           />
//         </Box>
//       </Box>
//       <AppContainer sx={{ pb: 20 }} maxWidth='xl'>
//         <ChildContainer>
//           <Box>
//             <AuthorDetailInformation className={'author-detail-information'}>
//               <InfoWrapper>
//                 <AuthorAvatarInfo>
//                   <AuthorAvatar
//                     alt='author avatar'
//                     src={
//                       GenerateUtil.url(author?.avatar) ||
//                       Constants.defaultUserImage
//                     }
//                   />
//                   <Stack justifyContent='space-between' alignItems='center'>
//                     <UserName>{author?.name || 'Unnamed'}</UserName>
//                   </Stack>

//                   <TotalFavorite
//                     onClick={
//                       author?.userFavorite?.followerIds?.length
//                         ? () => openUserFavorite()
//                         : undefined
//                     }
//                     className={
//                       author?.userFavorite?.followerIds?.length
//                         ? 'hover'
//                         : undefined
//                     }
//                   >
//                     {t('favorites_val', {
//                       value: author?.userFavorite?.followerIds?.length || 0,
//                     })}
//                   </TotalFavorite>
//                 </AuthorAvatarInfo>
//                 <SocialNetworkList>
//                   <Grid item md={2}>
//                     <ListItem spacing={3}>
//                       <AppSvgIcon
//                         width={27}
//                         height={27}
//                         icon={<FacebookSvg />}
//                         socialLink={author?.facebookUrl}
//                       />
//                       <AppSvgIcon
//                         width={27}
//                         height={27}
//                         icon={<LinkedinSvg />}
//                         socialLink={author?.linkedinUrl}
//                       />
//                       <AppSvgIcon
//                         width={27}
//                         height={27}
//                         icon={<TwitterSvg />}
//                         socialLink={author?.xUrl}
//                       />
//                       <AppSvgIcon
//                         width={27}
//                         height={27}
//                         icon={<InstagramSvg />}
//                         socialLink={author?.instagramUrl}
//                       />
//                     </ListItem>
//                   </Grid>
//                   <DividerItem />
//                   {checkFavoriteAuthor ? (
//                     <FavoriteButton
//                       startIcon={<DeleteIconSvg />}
//                       label={t('remove_favorite')}
//                       onClick={checkLogin(handleFavoriteAlpha)}
//                     />
//                   ) : (
//                     <FavoriteButton
//                       startIcon={<HeartFillSvg />}
//                       label={t('add_to_favorite')}
//                       onClick={checkLogin(handleFavoriteAlpha)}
//                     />
//                   )}
//                 </SocialNetworkList>
//               </InfoWrapper>
//             </AuthorDetailInformation>
//             <AuthorTab
//               tabName={tabName}
//               updateTabName={(tab) => {
//                 tab === AuthorPageTabName.OVERVIEW
//                   ? router.push(`/author/${author?.name}_${author?.id}`)
//                   : router.push(
//                       `/author/${author?.name}_${author?.id}?tab=${tab}`
//                     );
//               }}
//             />
//             <Box sx={{ pb: 20, pt: 2 }}>
//               {tabName === AuthorPageTabName.OVERVIEW && (
//                 <UserOverview isAuthorPage userInfo={author} />
//               )}
//               {tabName === AuthorPageTabName.CREATED_BOT && (
//                 <BotListShare creatorId={author?.id} />
//               )}
//               {tabName === AuthorPageTabName.CREATED_ALPHA && (
//                 <AlphaListShare params={{ creatorId: author?.id }} />
//               )}
//             </Box>
//           </Box>
//         </ChildContainer>
//         <FavoriteModal
//           visible={visibleUserFavorite}
//           data={dataUserFavorite}
//           onLoadMore={onLoadMore}
//           onClose={closeUserFavorite}
//           itemCount={itemCountUserFavorite as number}
//           fetchData={fetchDataUserFavorite}
//           setLoading={setLoadingUserFavorite}
//           loading={loadingUserFavorite}
//         />
//       </AppContainer>
//     </DefaultLayout>
//   );
// };
