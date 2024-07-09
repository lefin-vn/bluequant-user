import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import { AppToggle } from '@/components/toggle/AppToggle';
import { useVisible } from '@/hooks/use-visible';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';
import { CreateAlphaFC } from '../modal-create-alpha/UserCreateAlpha';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import {
  AlphaStatus,
  GetAlphaListDto,
} from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useSearchParams } from 'next/navigation';

export const UserAlpha = () => {
  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);

  const searchParams = useSearchParams();

  const alphaOwnerTabParams = searchParams?.get('alphaOwnerTab');

  const alphaOwnertab = alphaOwnerTabParams || IUserAlphaBtn.CREATED_ALPHA;

  const isOwnerFilter = alphaOwnertab === IUserAlphaBtn.OWNED_ALPHA;

  const query: GetAlphaListDto = {
    status: AlphaStatus.APPROVE,
    ownerId: isOwnerFilter ? myProfile?.id : undefined,
    creatorId: isOwnerFilter ? undefined : myProfile?.id,
  };

  const {
    open: isOpenCreateAlpha,
    handleOpen: openCreateAlpha,
    handleClose: closeCreateAlpha,
  } = useVisible();

  const onChangeAlphaOwnerTab = (valueParam) => {
    window.location.href = `/my-profile?tab=ALPHA&alphaOwnerTab=${valueParam}`;
  };

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={300}
          onChange={onChangeAlphaOwnerTab}
          defaultValue={alphaOwnertab}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [
              { value: IUserAlphaBtn.CREATED_ALPHA, label: t('created_alpha') },
              { value: IUserAlphaBtn.OWNED_ALPHA, label: t('owned_alpha') },
            ],
          }}
        />
        <Button onClick={openCreateAlpha} className='custom' variant='outlined'>
          {t('create_new_alpha')}
        </Button>
      </UserSubTabContainer>
      <MainUserContentTab>
        <AlphaListShare params={query} tab={alphaOwnertab} />
        {/* <AlphaContextProvider
          isOwned={userAlphaBtn === IUserAlphaBtn.OWNED_ALPHA ? true : false}
        ></AlphaContextProvider> */}
      </MainUserContentTab>
      <CreateAlphaFC open={isOpenCreateAlpha} handleClose={closeCreateAlpha} />
    </Fragment>
  );
};
