export class StorageUtils {
  static exampleStorage = `${process.env.NEXT_PUBLIC_STORAGE_URL}/images/example-image`;

  static blogImagesDir = `${process.env.NEXT_PUBLIC_STORAGE_URL}/images/blog`;

  static CSVContentToJSON = (data, delimiter = ',') => {
    const titles = data.slice(0, data.indexOf('\n')).split(delimiter);
    return data
      .slice(data.indexOf('\n') + 1)
      .split('\n')
      .map((v) => {
        const values = v.split(delimiter);
        return titles.reduce(
          (obj, title, index) => ((obj[title] = values[index]), obj),
          {}
        );
      });
  };

  static getProductContentImg = (path: string) =>
    `${this.blogImagesDir}/${path}`;
}
