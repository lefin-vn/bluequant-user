'use client';

import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { createContext, useState } from 'react';

interface IServerSideContext {
  children?: any;
  alpha?: AlphaDto;
  setAlpha?: any;
  bot?: BotDto;
  setBot?: any;
  setUser?: any;
  user?: UserDto;
}

export const ServerSideContext = createContext<IServerSideContext>({});

export function ServerSideContextProvider(props: IServerSideContext) {
  const [alpha, setAlpha] = useState(props.alpha);
  const [user, setUser] = useState(props.user);
  return (
    <ServerSideContext.Provider
      value={{ ...props, alpha, setAlpha, user, setUser }}
    >
      {props.children}
    </ServerSideContext.Provider>
  );
}
export function ServerSideContextBot(props: IServerSideContext) {
  const [bot, setBot] = useState(props.bot);
  return (
    <ServerSideContext.Provider value={{ ...props, bot, setBot }}>
      {props.children}
    </ServerSideContext.Provider>
  );
}
