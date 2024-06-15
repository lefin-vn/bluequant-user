'use client';

import { ReactNode, createContext } from 'react';

interface IBotContext {
  children?: ReactNode;
  isCreation?: boolean;
}

export const BotContext = createContext<IBotContext>({});

export function BotContextProvider(props: IBotContext) {
  return (
    <BotContext.Provider value={props}>{props.children}</BotContext.Provider>
  );
}
