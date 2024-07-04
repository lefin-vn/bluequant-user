import BigNumber from 'bignumber.js';
import dayjs from 'dayjs';
import Constants from './constant';
import { TActiveState } from '@/dto/transaction-dto/transaction-dto';

const fmt = {
  prefix: '',
  decimalSeparator: '.',
  groupSeparator: ',',
  groupSize: 3,
  secondaryGroupSize: 0,
  fractionGroupSeparator: ' ',
  fractionGroupSize: 0,
  suffix: '',
};

BigNumber.config({ FORMAT: fmt });
export class FormatUtil {
  static formatCurrency = (value, defaultValue: any = '') =>
    value ? new BigNumber(value.toString()).toFormat() : defaultValue;

  static formatDate = (
    date: string | Date,
    format = Constants.formatDateTimeSortYear
  ) => dayjs(date).format(format);

  static ellipsisCenter = (
    value: string,
    startLength: number,
    endLength: number
  ) => {
    if (!value?.length) return '';
    if (value.length < startLength + endLength) return value;
    return `${value?.substring(0, startLength)}...${value.substring(
      value.length - endLength
    )}`;
  };
  static formatTypeTransaction(type?: TActiveState) {
    if (!type) return '';
    switch (type) {
      case TActiveState.SELL_ALPHA:
        return 'Sell alpha';
      case TActiveState.BUY_ALPHA:
        return 'Buy alpha';
      case TActiveState.APPROVE:
        return 'Approve';
      default:
        return type;
    }
  }
}
