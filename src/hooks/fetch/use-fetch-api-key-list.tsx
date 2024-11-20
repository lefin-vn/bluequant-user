// import { GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
// import {
//   AlphaStatus,
//   GetAlphaPStatisticsSort,
// } from '@/dto/alpha-dto/alpha.enum';
// import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';
// import { Sort } from '@/dto/common.dto';
// import { getApiKeySlice, getApiKeyStart } from '@/redux/slices/api-key-slice';
// import { useAppDispatch, useAppSelector } from '@/redux/store';
// import { FilterUtils } from '@/utils/filter';
// import { useFormik } from 'formik';
// import { useEffect } from 'react';
// import * as Yup from 'yup';

// export function useFetchApiKeyList(
//   params: SearchApiKeyDto,
//   isFirstGetData: boolean = true
// ) {
//   const dispatch = useAppDispatch();

//   const { paramsGetApiKeyList } = useAppSelector(getApiKeySlice);

//   const paramsDefault: SearchApiKeyDto = {
//     page: 0,
//     take: params.take || 12,
//     sortBy: Sort.DESC,
//     ...params,
//   };

//   useEffect(() => {
//     isFirstGetData && fetchApiKeyList(paramsDefault, true);
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   const fetchApiKeyList = (params: SearchApiKeyDto, filterReset = false) => {
//     let requestParams: SearchApiKeyDto = {
//       ...(!filterReset && { ...paramsGetApiKeyList }),
//       ...params,
//     };
//     requestParams = FilterUtils.cleanObject(requestParams);
//     dispatch(getApiKeyStart(requestParams));
//   };

//   const handleFilter = (data: SearchApiKeyDto) => {
//     fetchApiKeyList({
//       ...data,
//       page: 0,
//     });
//   };

//   const handleResetFilter = () => {
//     fetchApiKeyList(
//       {
//         ...paramsDefault,
//         orderBy: paramsGetApiKeyList?.orderBy,
//       },
//       true
//     );
//   };

//   const handleChangeSort = (orderBy: GetAlphaPStatisticsSort) => {
//     fetchApiKeyList({
//       orderBy,
//       sortBy: Sort.DESC,
//       page: 0,
//     });
//   };

//   const handleChangePage = (page: number) => {
//     fetchApiKeyList({
//       ...paramsGetApiKeyList,
//       page: page - 1,
//     });
//   };

//   const formik = useFormik({
//     initialValues: {},
//     validationSchema: Yup.object({}),
//     onSubmit: handleFilter,
//     onReset: handleResetFilter,
//   });

//   return {
//     formik,
//     handleChangePage,
//     handleChangeSort,
//     handleFilter,
//   };
// }
