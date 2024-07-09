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

  const botTabParams = searchParams?.get('botTab');
  const botTypeParams = searchParams?.get('botType');

  const tab = botTabParams || IUserBotBtn.CREATED_BOT;
  const botType = botTypeParams || IUserCreatedBotBtn.REGULAR_BOT;

  const onChangeTab = (tab) => {
    window.location.href = `/my-profile?tab=BOT&botTab=${tab}`;
  };
  const onChangetabOne = (tab) => {
    window.location.href = `/my-profile?tab=BOT&botType=${tab}`;
  };
  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={300}
          onChange={onChangeTab}
          defaultValue={tab}
          data={{
            ariaLabel: 'user bot tab toggle',
            options: [
              { value: IUserBotBtn.CREATED_BOT, label: t('created_bot') },
              { value: IUserBotBtn.COPIED_BOT, label: t('copied_bot') },
            ],
          }}
        />
        {tab === IUserBotBtn.CREATED_BOT && (
          <AppToggle
            width={300}
            onChange={onChangetabOne}
            defaultValue={botType}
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
        {tab === IUserBotBtn.CREATED_BOT &&
          botType === IUserCreatedBotBtn.REGULAR_BOT && (
            <BotContextProvider isCreation={true}>
              <BotListShare />
            </BotContextProvider>
          )}

        {tab === IUserBotBtn.CREATED_BOT &&
          botType === IUserCreatedBotBtn.TEMPORARY_BOT && (
            <UserBotTemporaryList />
          )}
        {tab === IUserBotBtn.COPIED_BOT && (
          <BotContextProvider isCreation={false}>
            <BotListShare />
          </BotContextProvider>
        )}
      </MainUserContentTab>
    </Fragment>
  );
};
