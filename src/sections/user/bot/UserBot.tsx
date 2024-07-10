import { BotListShare } from '@/common/bot/BotList';
import { AppToggle } from '@/components/toggle/AppToggle';
import { BotContextProvider } from '@/context/BotContext';
import {
  IUserBotBtn,
  IUserCreatedBotBtn,
} from '@/interface/user-interface/user-bot-btn-interface';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { UserBotTemporaryList } from './UserBotTemporaryList';
import { useSearchParams } from 'next/navigation';

export const UserBot = () => {
  const t = useTranslations('index');
  const searchParams = useSearchParams();

  const botOwnerTabParams = searchParams?.get('botOwnerTab');
  const botStatusParams = searchParams?.get('botStatus');

  const botOwnerTab = botOwnerTabParams || IUserBotBtn.CREATED_BOT;
  const botStatus = botStatusParams || IUserCreatedBotBtn.REGULAR_BOT;

  const onChangeBotOwnerTab = (valueParam) => {
    window.location.href = `/my-profile?tab=BOT&botOwnerTab=${valueParam}`;
  };
  const onChangeBotStatusTab = (valueParam) => {
    window.location.href = `/my-profile?tab=BOT&botStatus=${valueParam}`;
  };
  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={300}
          onChange={onChangeBotOwnerTab}
          defaultValue={botOwnerTab}
          data={{
            ariaLabel: 'user bot tab toggle',
            options: [
              { value: IUserBotBtn.CREATED_BOT, label: t('created_bot') },
              { value: IUserBotBtn.COPIED_BOT, label: t('copied_bot') },
            ],
          }}
        />
        {botOwnerTab === IUserBotBtn.CREATED_BOT && (
          <AppToggle
            width={300}
            onChange={onChangeBotStatusTab}
            defaultValue={botStatus}
            data={{
              ariaLabel: 'user bot created tab toggle',
              options: [
                {
                  value: IUserCreatedBotBtn.REGULAR_BOT,
                  label: t('regular_bot'),
                },
                {
                  value: IUserCreatedBotBtn.TEMPORARY_BOT,
                  label: t('temporary_bot'),
                },
              ],
            }}
          />
        )}
      </UserSubTabContainer>
      <MainUserContentTab>
        {botOwnerTab === IUserBotBtn.CREATED_BOT &&
          botStatus === IUserCreatedBotBtn.REGULAR_BOT && (
            <BotContextProvider isCreation={true}>
              <BotListShare />
            </BotContextProvider>
          )}

        {botOwnerTab === IUserBotBtn.CREATED_BOT &&
          botStatus === IUserCreatedBotBtn.TEMPORARY_BOT && (
            <UserBotTemporaryList />
          )}
        {botOwnerTab === IUserBotBtn.COPIED_BOT && (
          <BotContextProvider isCreation={false}>
            <BotListShare />
          </BotContextProvider>
        )}
      </MainUserContentTab>
    </Fragment>
  );
};
