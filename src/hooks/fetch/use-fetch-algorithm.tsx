import { getAlgorithms, getBotSlice } from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { algorithmRequest } from '@/request/algorithm.request';
import { useEffect } from 'react';

export const useFetchAlgorithm = () => {
  const dispatch = useAppDispatch();

  const { algorithms } = useAppSelector(getBotSlice);
  const fetchAlgorithm = async () => {
    if (algorithms.length > 0) return;

    const response = await algorithmRequest.getAll();
    dispatch(getAlgorithms(response));
  };

  useEffect(() => {
    fetchAlgorithm();
  }, []);

  return {};
};
