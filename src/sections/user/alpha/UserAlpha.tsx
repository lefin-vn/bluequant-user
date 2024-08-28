import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import { AppToggle } from '@/components/toggle/AppToggle';
import { useVisible } from '@/hooks/use-visible';
import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';
import { CreateAlphaModal } from '../modal-create-alpha/CreateAlphaModal';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useSearchParams } from 'next/navigation';
import { IUserAlphaBtn } from '@/dto/user-dto/user.enum';
import { AlphaHistory } from './AlphaHistory';

export const UserAlpha = ({ userInfo, relativePathUrl }) => {
  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);

  const searchParams = useSearchParams();

  const alphaOwnerTabParams = searchParams?.get('alphaOwnerTab');

  const alphaOwnertab = alphaOwnerTabParams || IUserAlphaBtn.CREATED_ALPHA;

  const isOwnerFilter = alphaOwnertab === IUserAlphaBtn.OWNED_ALPHA;

  const query: GetAlphaListDto = {
    status: undefined,
    ownerId: isOwnerFilter ? userInfo?.id : undefined,
    creatorId: isOwnerFilter ? undefined : userInfo.id,
  };
  const {
    open: isOpenCreateAlpha,
    handleOpen: openCreateAlpha,
    handleClose: closeCreateAlpha,
  } = useVisible();

  const onChangeAlphaOwnerTab = (valueParam) => {
    window.location.href = `${relativePathUrl}?tab=ALPHA&alphaOwnerTab=${valueParam}`;
  };

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={450}
          onChange={onChangeAlphaOwnerTab}
          defaultValue={alphaOwnertab}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [
              { value: IUserAlphaBtn.CREATED_ALPHA, label: t('created_alpha') },
              { value: IUserAlphaBtn.OWNED_ALPHA, label: t('owned_alpha') },
              { value: IUserAlphaBtn.HISTORY_ALPHA, label: t('history_alpha') },
            ],
          }}
        />
        <Button onClick={openCreateAlpha} className='custom' variant='outlined'>
          {t('create_new_alpha')}
        </Button>
      </UserSubTabContainer>
      <MainUserContentTab>
        {(alphaOwnertab === IUserAlphaBtn.CREATED_ALPHA ||
          alphaOwnertab === IUserAlphaBtn.OWNED_ALPHA) && (
          <AlphaListShare params={query} tab={alphaOwnertab} isOnProfile />
        )}
        {alphaOwnertab === IUserAlphaBtn.HISTORY_ALPHA && (
          <AlphaHistory userInfo={userInfo} />
        )}
      </MainUserContentTab>
      <CreateAlphaModal
        open={isOpenCreateAlpha}
        handleClose={closeCreateAlpha}
      />
    </Fragment>
  );
};
