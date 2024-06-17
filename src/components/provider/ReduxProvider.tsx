'use client';

import { store } from '@/redux/store';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { toast } from 'react-toastify';
import { persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    process.env.NODE_ENV != 'production' &&
      toast.info('Client side ready', {
        position: 'bottom-right',
        autoClose: 3000,
      });
  }, []);

  const onBeforeInit = () => {
    // const token = store.getState().authSlice.token;
    // if (token) store.dispatch(getUserProfileStart());
  };

  return (
    <Provider store={store}>
      {typeof window !== 'undefined' ? (
        <PersistGate
          persistor={persistStore(store)}
          onBeforeLift={onBeforeInit}
          loading={null}
        >
          {children}
        </PersistGate>
      ) : (
        children
      )}
    </Provider>
  );
}
