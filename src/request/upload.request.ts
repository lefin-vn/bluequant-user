import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class UploadAuthAPI extends AxiosCSRequest {
  file = async (body: FormData): Promise<any> => {
    return await this.postFormData(`/file`, body);
  };
}

export const uploadAuthAPI = new UploadAuthAPI(SSRequest.uploadAuthAPIUrl);
