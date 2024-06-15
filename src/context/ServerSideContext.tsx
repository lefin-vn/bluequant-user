'use client';

import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { createContext, useState } from 'react';

interface IServerSideContext {
  children?: any;
  alpha?: AlphaDto;
  setAlpha?: any;
}

export const ServerSideContext = createContext<IServerSideContext>({});

export default function ServerSideContextProvider(props: IServerSideContext) {
  const [alpha, setAlpha] = useState(props.alpha);
  return (
    <ServerSideContext.Provider value={{ ...props, alpha, setAlpha }}>
      {props.children}
    </ServerSideContext.Provider>
  );
}
