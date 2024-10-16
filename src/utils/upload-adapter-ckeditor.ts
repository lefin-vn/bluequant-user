import { uploadAuthAPI } from '@/request/upload.request';
import Constants from './constant';
import { StorageUtils } from './storage';

class MyUploadAdapter {
  loader: any;
  apiFunc: any;
  getUrlFunc: any;

  constructor(loader, apiFunc, getUrlFunc) {
    // CKEditor 5's FileLoader instance.
    this.loader = loader;
    this.apiFunc = apiFunc;
    this.getUrlFunc = getUrlFunc;
  }

  // Starts the upload process.
  async upload() {
    try {
      const data = new FormData();
      const file: File = await this.loader.file;
      if (file.size > Constants.FIVE_MB_BY_BYTE) {
        alert('Dung lượng ảnh phải nhỏ hơn 5MB');
        throw 'File size error';
      }
      data.append('uploadFiles', await this.loader.file);

      const url = await this.apiFunc(data);

      return {
        default: this.getUrlFunc(url[0]),
      };
    } catch (e) {
      console.log(e);
      return {
        default: '',
      };
    }
  }
}

export default function UploadProductContentAdapterPlugin(editor) {
  editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
    return new MyUploadAdapter(
      loader,
      uploadAuthAPI.image,
      StorageUtils.getProductContentImg
    );
  };
}
