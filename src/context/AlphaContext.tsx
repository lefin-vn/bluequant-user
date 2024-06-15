'use client';

import { ReactNode, createContext } from 'react';

interface IAlphaContext {
  children?: ReactNode;
  isOwned?: boolean;
}

export const AlphaContext = createContext<IAlphaContext>({});

export function AlphaContextProvider(props: IAlphaContext) {
  return (
    <AlphaContext.Provider value={props}>
      {props.children}
    </AlphaContext.Provider>
  );
}
