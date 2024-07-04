import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import { BotListShare } from '@/common/bot/BotList';
import { AppToggle } from '@/components/toggle/AppToggle';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { UserAuthorFavorite } from './UserAuthorFavorite';

export const UserFavorite = () => {
  const t = useTranslations('index');
  const [tab, setTab] = useState<string>('author');

  return (
    <Fragment>
      <UserSubTabContainer>
        <AppToggle
          width={530}
          onChange={setTab}
          defaultValue={'author'}
          data={{
            ariaLabel: 'user favorite tab toggle',
            options: [
              { value: 'author', label: t('author') },
              { value: 'bot', label: t('bot') },
              { value: 'alpha', label: t('alpha') },
            ],
          }}
        />
      </UserSubTabContainer>
      <MainUserContentTab>
        {tab === 'author' && <UserAuthorFavorite />}
        {tab === 'bot' && <BotListShare />}
        {tab === 'alpha' && <AlphaListShare />}
      </MainUserContentTab>
    </Fragment>
  );
};
