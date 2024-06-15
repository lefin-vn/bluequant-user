'use client';

import { Provider } from 'react-redux';
import { persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import { store } from './store';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    process.env.NODE_ENV != 'production' &&
      toast.info('Client side ready', {
        position: 'bottom-right',
        autoClose: 3000,
      });
  }, []);

  const onBeforeInit = () => {
    // const token = store.getState().authSlice.token;
    // if (token) store.dispatch(getUserInfoStart());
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

export default ReduxProvider;
