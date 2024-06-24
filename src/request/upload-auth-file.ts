import { UploadFileAlphaDto } from '@/dto/alpha-dto/upload';
import { AxiosCSRequest } from './axios';
import { SSRequest } from './server-side';

class UploadAuthFile extends AxiosCSRequest {
  File = async (body: FormData): Promise<any> => {
    return await this.postFormData(`/file`, body);
  };
}

export const uploadAuthFile = new UploadAuthFile(SSRequest.uploadAuthFileUrl);
