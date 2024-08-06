export class FilterUtils {
  static cleanObject(obj) {
    for (const propName in obj) {
      if (
        obj[propName] === null ||
        obj[propName] === undefined ||
        obj[propName] === '' ||
        obj[propName] === 'ALL' ||
        obj[propName] === false ||
        obj[propName] === 'NaN'
      ) {
        delete obj[propName];
      }
    }
    return obj;
  }
}
