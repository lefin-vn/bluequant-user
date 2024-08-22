import { NestedKeyOf } from 'next-intl';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { RegexUtils } from './regex';
import { UserDto } from '@/dto/user-dto/user-dto';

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

  static url = (path) => {
    if (!path || RegexUtils.testUrl(path || '')) return path;
    return `${process.env.NEXT_PUBLIC_STORAGE_URL}/${path}`;
  };
  static isOwnerAlpha = (userId, alpha?: AlphaDto) => {
    if (Object.keys(alpha?.owner || {}).length === 0)
      return userId === alpha?.creator?.id;
    return userId === alpha?.owner?.id;
  };
  static generateSkeletonArray = (n) => {
    return Array.from({ length: n }, (_, i) => i);
  };
  static genUserUrl = (author: UserDto) => {
    if (author.name) return `/author/${author.name}_${author.id}`;
    return `/author/${author.evmAddress}_${author.id}`;
  };
}
