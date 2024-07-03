import { AlphaListShare } from '@/common/alpha/AlphaList';
import { AppToggle } from '@/components/toggle/AppToggle';
import { useVisible } from '@/hooks/use-visible';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import { Button, Stack, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';
import { CreateAlphaFC } from '../modal-create-alpha/UserCreateAlpha';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';

export const UserAlpha = () => {
  const t = useTranslations('index');
  const [tab, setTab] = useState<string>(IUserAlphaBtn.CREATED_ALPHA);

  const {
    open: isOpenCreateAlpha,
    handleOpen: openCreateAlpha,
    handleClose: closeCreateAlpha,
  } = useVisible();

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={300}
          onChange={setTab}
          defaultValue={IUserAlphaBtn.CREATED_ALPHA}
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
        <AlphaListShare />
        {/* <AlphaContextProvider
          isOwned={userAlphaBtn === IUserAlphaBtn.OWNED_ALPHA ? true : false}
        ></AlphaContextProvider> */}
      </MainUserContentTab>
      <CreateAlphaFC open={isOpenCreateAlpha} handleClose={closeCreateAlpha} />
    </Fragment>
  );
};
