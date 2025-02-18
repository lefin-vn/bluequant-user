import BigNumber from 'bignumber.js';
import dayjs from 'dayjs';
import Constants from './constant';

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
  static formatCurrency = (value, defaultValue: any = '', fixed = 2) => {
    if (!value) return defaultValue;
    const num = new BigNumber(value.toString());
    return num.toFormat(Math.abs(num.toNumber()) < 1 ? 5 : fixed);
  };

  static formatDate = (
    date: string | Date,
    format = Constants.formatDateTimeSortYear,
    defaultValue = ''
  ) => (date ? dayjs(date).format(format) : defaultValue);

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
  static capitalizeFirstLetter = (string) => {
    return string
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };
  static ellipsisAddress = (address: string) =>
    FormatUtil.ellipsisCenter(address, 6, 6);

  static convertCurrency = (value: number, defaultValue: number = 0) => {
    if (value > 1 || value < -1) return FormatUtil.formatCurrency(value);
    else return value ? value.toFixed(5) : defaultValue.toFixed(5);
  };

  static formatNumberWithLimit = (num: number, limit: number) => {
    const numStr = num.toString();
    if (numStr.length > limit) {
      return `${numStr.slice(0, limit)}...`;
    }
    return numStr;
  };

  static formatPercentage = (value, defaultValue: any = 0, fixed = 2) => {
    if (!value) return defaultValue;
    return `${Number(value).toFixed(fixed)}`;
  };

  static formatShortCurrency = (
    value?: number,
    defaultValue: any = 0,
    fixed = 0
  ): string => {
    if (!value) return defaultValue;
    const absValue = Math.abs(value);
    if (absValue >= 1_000_000_000) {
      return new BigNumber(value / 1_000_000_000).toFixed(fixed) + 'B';
    } else if (absValue >= 1_000_000) {
      return BigNumber(value / 1_000_000).toFixed(fixed) + 'M';
    } else if (absValue >= 1_000) {
      return BigNumber(value / 1_000).toFixed(fixed) + 'K';
    }
    return value.toString() + ' $';
  };

  static formatFeeCurrency = (value, defaultValue: any = 0, fixed = 2) => {
    if (value === undefined || value === null) return defaultValue;

    const num = new BigNumber(value);
    if (num.isNaN() || num.isLessThan(0)) return defaultValue;

    return num.toFormat(num.abs().isLessThan(1) ? 5 : fixed);
  };
}
