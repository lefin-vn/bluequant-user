import createWebStorage from 'redux-persist/lib/storage/createWebStorage';

const createNoopStorage = () => {
  return {
    getItem(_key) {
      return Promise.resolve(null);
    },
    setItem(_key, value) {
      return Promise.resolve(value);
    },
    removeItem(_key) {
      return Promise.resolve();
    },
  };
};

const storageSSR =
  typeof window !== 'undefined'
    ? createWebStorage('local')
    : createNoopStorage();

export default storageSSR;

export const getPersistConfig = (key = '', nested = {}): any => {
  return {
    key,
    storage: storageSSR,
    ...nested,
  };
};
