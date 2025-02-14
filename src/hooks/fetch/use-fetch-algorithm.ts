import { getAlgorithms, getBotSlice } from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAlgorithmRequest } from '@/request/bot-algorithm.request';
import { botRequest } from '@/request/bot.request';
import { useEffect } from 'react';

export const useFetchAlgorithm = () => {
  const dispatch = useAppDispatch();

  const { algorithms } = useAppSelector(getBotSlice);
  const fetchAlgorithm = async () => {
    if (algorithms.length > 0) return;

    const response = await botAlgorithmRequest.search();
    dispatch(getAlgorithms(response));
  };

  useEffect(() => {
    fetchAlgorithm();
  }, []);

  return {};
};
