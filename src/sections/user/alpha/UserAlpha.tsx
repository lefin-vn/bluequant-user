import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import { NavigationLink } from '@/components/NavigationLink';
import { AppToggle } from '@/components/toggle/AppToggle';
import { SearchAlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { IUserAlphaBtn } from '@/dto/user-dto/user.enum';
import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Fragment } from 'react';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { AlphaHistory } from './AlphaHistory';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';

export const UserAlpha = ({
  userInfo,
  relativePathUrl,
  isMyProfile = false,
}: {
  userInfo: UserDto;
  relativePathUrl: string;
  isMyProfile?: boolean;
}) => {
  const t = useTranslations('index');
  const searchParams = useSearchParams();

  const alphaOwnerTabParams = searchParams?.get('alphaOwnerTab');

  const alphaOwnerTab = alphaOwnerTabParams || IUserAlphaBtn.CREATED_ALPHA;

  const isOwnerFilter = alphaOwnerTab === IUserAlphaBtn.OWNED_ALPHA;

  const query: SearchAlphaDto = {
    status: !isMyProfile ? AlphaStatus.APPROVE : undefined,
    ownerId: isOwnerFilter ? userInfo?.id : undefined,
    creatorId: isOwnerFilter ? undefined : userInfo.id,
  };

  const onChangeAlphaOwnerTab = (valueParam) => {
    window.location.href = `${relativePathUrl}?tab=ALPHA&alphaOwnerTab=${valueParam}`;
  };

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={450}
          onChange={onChangeAlphaOwnerTab}
          defaultValue={alphaOwnerTab}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [
              { value: IUserAlphaBtn.CREATED_ALPHA, label: t('created_alpha') },
              { value: IUserAlphaBtn.OWNED_ALPHA, label: t('owned_alpha') },
              { value: IUserAlphaBtn.ALPHA_HISTORY, label: t('alpha_history') },
            ],
          }}
        />
        {!!isMyProfile && (
          <NavigationLink
            href={'/create-alpha'}
            style={{
              textDecoration: 'none',
              color: 'unset',
            }}
          >
            <Button className='custom' variant='outlined'>
              {t('create_new_alpha')}
            </Button>
          </NavigationLink>
        )}
      </UserSubTabContainer>
      <MainUserContentTab>
        {(alphaOwnerTab === IUserAlphaBtn.CREATED_ALPHA ||
          alphaOwnerTab === IUserAlphaBtn.OWNED_ALPHA) && (
          <AlphaListShare
            params={query}
            isOnProfile
            enableFilterStatus={isMyProfile}
          />
        )}
        {alphaOwnerTab === IUserAlphaBtn.ALPHA_HISTORY && (
          <AlphaHistory userInfo={userInfo} />
        )}
      </MainUserContentTab>
    </Fragment>
  );
};
