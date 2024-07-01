import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';

export const useVerifyLogin = () => {
  const { wallet } = useAppSelector(getWalletSlice);
  const dispatch = useAppDispatch();

  const checkLogin = (callback) => () => {
    if (!wallet) {
      dispatch(
        setModalFullLayout({
          visible: true,
          modalLayout: ModalLayout.SUGGEST_LOGIN,
          isHideMainContent: false,
        })
      );
    } else {
      callback();
    }
  };

  return {
    checkLogin,
  };
};
