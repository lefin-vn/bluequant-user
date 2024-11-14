import { BotListShare } from '@/common/bot/BotList';
import { AppToggle } from '@/components/toggle/AppToggle';
import { UserDto } from '@/dto/user-dto/user-dto';
import { IUserBotBtn, IUserCreatedBotBtn } from '@/dto/user-dto/user.enum';
import { useFetchBotTemporary } from '@/hooks/fetch/use-fetch-bot-temporary';
import { useIntlRouter } from '@/navigation';
import { useAppDispatch } from '@/redux/store';
import { Button, Stack } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Fragment } from 'react';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { UserBotTemporaryList } from './UserBotTemporaryList';

export const UserBot = ({
  userInfo,
  relativePathUrl,
  isMyProfile,
}: {
  userInfo: UserDto;
  relativePathUrl: string;
  isMyProfile?: boolean;
}) => {
  const t = useTranslations('index');
  const searchParams = useSearchParams();
  const { botTemporaries } = useFetchBotTemporary();

  const botOwnerTabParams = searchParams?.get('botOwnerTab');
  const botStatusParams = searchParams?.get('botStatus');

  const botOwnerTab = botOwnerTabParams || IUserBotBtn.CREATED_BOT;
  const botStatus = botStatusParams || IUserCreatedBotBtn.REGULAR_BOT;
  const route = useIntlRouter();
  const onChangeBotOwnerTab = (valueParam) => {
    window.location.href = `${relativePathUrl}?tab=BOT&botOwnerTab=${valueParam}`;
  };

  const onChangeBotStatusTab = (valueParam) => {
    window.location.href = `${relativePathUrl}?tab=BOT&botStatus=${valueParam}`;
  };
  const dispatch = useAppDispatch();

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        {botStatus !== IUserCreatedBotBtn.TEMPORARY_BOT && (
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
        )}
        <Stack
          direction={{
            xs: 'column',
            sm: 'row',
          }}
          gap={2}
          width={'100%'}
          justifyContent='end'
        >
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
          {isMyProfile && botTemporaries.length < 3 && (
            <Button
              className='custom'
              variant='outlined'
              onClick={() => {
                route.push('/create-bot');
              }}
              sx={{
                maxWidth: '120px',
              }}
            >
              {t('submit_bot')}
            </Button>
          )}
        </Stack>
      </UserSubTabContainer>
      <MainUserContentTab>
        {botOwnerTab === IUserBotBtn.CREATED_BOT &&
          botStatus === IUserCreatedBotBtn.REGULAR_BOT && (
            <BotListShare
              isMyProfile={isMyProfile}
              userInfo={userInfo}
              params={{
                creatorId: userInfo?.id,
              }}
            />
          )}

        {botOwnerTab === IUserBotBtn.CREATED_BOT &&
          botStatus === IUserCreatedBotBtn.TEMPORARY_BOT && (
            <UserBotTemporaryList
              isMyProfile={isMyProfile}
              userInfo={userInfo}
            />
          )}
        {botOwnerTab === IUserBotBtn.COPIED_BOT && (
          <BotListShare
            isMyProfile={isMyProfile}
            userInfo={userInfo}
            params={{
              userCopiedId: userInfo?.id,
            }}
          />
        )}
      </MainUserContentTab>
    </Fragment>
  );
};
