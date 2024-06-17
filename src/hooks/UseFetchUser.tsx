import {
  getUserProfileByIdStart,
  updateUserProfile,
} from '@/redux/slices/user-slice';
import { useAppDispatch } from '@/redux/store';
import { useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { UserDto } from '@/dto/user-dto/user-dto';

export function useFetchUserInfo({ id }: { id: number }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    fetchUserInfo(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchUserInfo = (id: number) => {
    dispatch(getUserProfileByIdStart(id));
  };

  const handleUpdateProfile = (data: UserDto) => {
    dispatch(updateUserProfile(data));
  };

  const formik = useFormik({
    initialValues: {
      name: '' as any,
      email: '' as any,
      phoneNumber: '' as any,
      degree: '' as any,
      region: '' as any,
      description: '' as any,
      twitterUrl: '' as any,
      instagramUrl: '' as any,
      avatar: '' as any,
    },
    validationSchema: Yup.object({}),
    onSubmit: handleUpdateProfile,
  });

  return { formik };
}
