const BigNumber = require('bignumber.js');

export class NumUtil {
  static isGreaterThanOrEqual = (a: any, b: any) =>
    new BigNumber(a).isGreaterThanOrEqualTo(b);

  static getRandomInteger = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  static add(a, b) {
    const num1 = new BigNumber(a);
    const num2 = new BigNumber(b);
    return num1.plus(num2).toString();
  }

  static subtract(a, b) {
    const num1 = new BigNumber(a);
    const num2 = new BigNumber(b);
    return num1.minus(num2).toString();
  }

  static multiply(a, b) {
    const num1 = new BigNumber(a);
    const num2 = new BigNumber(b);
    return num1.times(num2).toString();
  }

  static divide(a, b) {
    const num1 = new BigNumber(a);
    const num2 = new BigNumber(b);
    return num1.dividedBy(num2).toString();
  }

  static isNumber(value) {
    return typeof value === 'number' && !isNaN(value);
  }

  static percentage = (part, total) =>
    total ? ((part / total) * 100).toFixed(2) : 0;
}
