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

export const UserBot = () => {
  const t = useTranslations('index');
  const [tab, setTab] = useState<string>(IUserBotBtn.CREATED_BOT);
  const [tabOne, setTabOne] = useState<string>(IUserCreatedBotBtn.REGULAR_BOT);

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={300}
          onChange={setTab}
          defaultValue={IUserBotBtn.CREATED_BOT}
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
            onChange={setTabOne}
            defaultValue={IUserCreatedBotBtn.REGULAR_BOT}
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
          tabOne === IUserCreatedBotBtn.REGULAR_BOT && (
            <BotContextProvider isCreation={true}>
              <BotListShare />
            </BotContextProvider>
          )}

        {tab === IUserBotBtn.CREATED_BOT &&
          tabOne === IUserCreatedBotBtn.TEMPORARY_BOT && (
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
