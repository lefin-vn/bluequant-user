import { AlphaStatus } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';

export class FilterUtils {
  static cleanObject(obj) {
    for (const propName in obj) {
      if (
        obj[propName] === null ||
        obj[propName] === undefined ||
        obj[propName] === '' ||
        obj[propName] === 'ALL' ||
        obj[propName] === false
      ) {
        delete obj[propName];
      }
    }
    return obj;
  }
}
