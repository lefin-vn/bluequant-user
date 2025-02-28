import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import dayjs, { Dayjs } from 'dayjs';
import { NestedKeyOf } from 'next-intl';
import { RegexUtils } from './regex';

export class GenerateUtil {
  static placeholder = (t: any, field: NestedKeyOf<IntlMessages['index']>) =>
    t('placeholder_common', { field: t(field).toLowerCase() });
  static requireMsg = (t: any, field: NestedKeyOf<IntlMessages['index']>) =>
    t('required_common', { field: t(field) });
  static UpdateSuccessMsg = (
    t: any,
    field: NestedKeyOf<IntlMessages['index']>
  ) => t('update_successfully_common', { field: t(field) });
  static CreateSuccessMsg = (
    t: any,
    field: NestedKeyOf<IntlMessages['index']>
  ) => t('create_successfully_common', { field: t(field) });
  static pleaseMsg = (t: any, field: NestedKeyOf<IntlMessages['index']>) =>
    t('please_common', { field: t(field) });

  static lowestMsg = (t: any, field: NestedKeyOf<IntlMessages['index']>) =>
    t('lowest_common', { field: t(field) });

  static highestMsg = (t: any, field: NestedKeyOf<IntlMessages['index']>) =>
    t('highest_common', { field: t(field) });

  static PluralMsg = (t: any, field: NestedKeyOf<IntlMessages['index']>) =>
    t('common_plural', { field: t(field) });

  static url = (path) => {
    if (!path || RegexUtils.testUrl(path || '')) return path;
    return `${process.env.NEXT_PUBLIC_STORAGE_URL}/${path}`;
  };

  static isOwnerAlpha = (userId, alpha?: AlphaDto) => {
    if (Object.keys(alpha?.owner || {}).length === 0)
      return userId === alpha?.creator?.id;
    return userId === alpha?.owner?.id;
  };

  static isMyProfile = (myId: any, userId?: number) => {
    return myId === userId;
  };

  static generateSkeletonArray = (n) => {
    return Array.from({ length: n }, (_, i) => i);
  };

  static genUserUrl = (user?: UserDto) => {
    if (user?.name) return `/author/${user?.name}_${user?.id}`;
    return `/author/${user?.evmAddress}_${user?.id}`;
  };

  static generateBotUrl = ({ slug, id }: BotDto) => {
    return slug ? `/bot/${slug}_${id}` : `/bot/${id}`;
  };

  static generateBotName = (bot?: BotDto) => {
    if (bot?.status === BotStatus.TEMPORARY) {
      return bot?.name || `Bot Temporary ${bot?.id}`;
    } else {
      return bot?.name || `Bot ${bot?.id}`;
    }
  };

  static getTimeBefore = (time: ITime, date: Date = new Date()): Dayjs => {
    switch (time) {
      case ITime.ONE_WEEK:
        return dayjs(date).subtract(1, 'week').startOf('day');
      case ITime.ONE_MONTH:
        return dayjs(date).subtract(1, 'month').startOf('day');
      case ITime.ONE_YEAR:
        return dayjs(date).subtract(1, 'year').startOf('day');
      default:
        return dayjs(date);
    }
  };
}
