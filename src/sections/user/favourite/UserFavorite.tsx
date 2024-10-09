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
import { useSearchParams } from 'next/navigation';
import { IUserFavoriteBtn } from '@/dto/user-dto/user.enum';
import { ALPHA_LIST_TYPE } from '@/dto/alpha-dto/alpha.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useIntlRouter } from '@/navigation';

export const UserFavorite = ({
  userInfo,
  isMyProfile = false,
}: {
  userInfo: UserDto;
  isMyProfile?: boolean;
}) => {
  const t = useTranslations('index');
  const searchParams = useSearchParams();
  const route = useIntlRouter();
  const favoriteOwnerTabParams = searchParams?.get('favoriteOwnerTab');

  const favoriteOwnertab =
    favoriteOwnerTabParams || IUserFavoriteBtn.AUTHOR_FAVORITE;

  const onChangeFavoriteOwnerTab = (valueParam) => {
    route.push(`/my-profile?tab=FAVORITE&favoriteOwnerTab=${valueParam}`);
  };

  const botIds = userInfo?.userFavorite?.botIds || [];
  return (
    <Fragment>
      <UserSubTabContainer>
        <AppToggle
          width={530}
          onChange={onChangeFavoriteOwnerTab}
          defaultValue={favoriteOwnertab}
          data={{
            ariaLabel: 'user favorite tab toggle',
            options: [
              { value: IUserFavoriteBtn.AUTHOR_FAVORITE, label: t('author') },
              { value: IUserFavoriteBtn.BOT_FAVORITE, label: t('bot') },
              { value: IUserFavoriteBtn.ALPHA_FAVORITE, label: t('alpha') },
            ],
          }}
        />
      </UserSubTabContainer>
      <MainUserContentTab>
        {favoriteOwnertab === IUserFavoriteBtn.AUTHOR_FAVORITE && (
          <UserAuthorFavorite />
        )}
        {favoriteOwnertab === IUserFavoriteBtn.BOT_FAVORITE && (
          <BotListShare
            isMyProfile={isMyProfile}
            userInfo={userInfo}
            params={{
              botIds: botIds?.length > 0 ? botIds : [-1],
            }}
          />
        )}
        {favoriteOwnertab === IUserFavoriteBtn.ALPHA_FAVORITE && (
          <AlphaListShare apiType={ALPHA_LIST_TYPE.FAVORITE} />
        )}
      </MainUserContentTab>
    </Fragment>
  );
};
