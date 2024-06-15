import {
  GetStorageDto,
  GetStorageResponse,
} from '@/dto/storage-dto/get-storage-dto';
import { AxiosCSRequest } from './axios';
import { SSRequest } from './server-side';

class StorageRequest extends AxiosCSRequest {
  getStorage = async (params: GetStorageDto): Promise<GetStorageResponse> => {
    return await this.get('', params, {
      headers: {
        'Cache-Control': 'max-age=300',
      },
    });
  };
}

const storageRequest = new StorageRequest(SSRequest.storageUrl);

export default storageRequest;
