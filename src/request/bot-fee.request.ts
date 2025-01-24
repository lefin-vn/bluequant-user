import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotFeeAuth extends AxiosCSRequest {
  encodePaymentFee = async (id): Promise<any> => {
    return await this.get(`/${id}/payment-encode`);
  };
}

export const botFeeAuth = new BotFeeAuth(SSRequest.botFeeAuthUrl);
