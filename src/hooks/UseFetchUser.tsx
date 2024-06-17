import {
  getUserProfileByIdStart,
  updateUserProfile,
} from '@/redux/slices/user-slice';
import { useAppDispatch } from '@/redux/store';
import { useEffect } from 'react';
import { UserDto } from '@/dto/user-dto/user-dto';

export function useFetchUserInfo({ id }: { id: number }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    fetchUserInfo(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchUserInfo = (id: number) => {
    dispatch(getUserProfileByIdStart(id));
  };
}
