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
  setAuthor?: any;
  author?: UserDto;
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
export function ServerSideContextBot(props: IServerSideContext) {
  const [bot, setBot] = useState(props.bot);
  return (
    <ServerSideContext.Provider value={{ ...props, bot, setBot }}>
      {props.children}
    </ServerSideContext.Provider>
  );
}
export function ServerSideContextAuthor(props: IServerSideContext) {
  const [author, setAuthor] = useState(props.author);
  return (
    <ServerSideContext.Provider value={{ ...props, author, setAuthor }}>
      {props.children}
    </ServerSideContext.Provider>
  );
}
