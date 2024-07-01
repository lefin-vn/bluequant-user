import {
  ModalLayout,
  getLayoutSlice,
  setModalFullLayout,
} from '@/redux/slices/layout-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useCallback } from 'react';

export function useModalLayout() {
  const { visibleModalLayout, modalLayout, isHideMainContent } =
    useAppSelector(getLayoutSlice);
  const dispatch = useAppDispatch();

  const handleClose = useCallback(
    (modalLayout: ModalLayout) => () => {
      dispatch(setModalFullLayout({ visible: false, modalLayout }));
    },
    []
  );

  return {
    visibleModalLayout,
    modalLayout,
    handleClose,
    isHideMainContent,
  };
}
