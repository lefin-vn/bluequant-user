import { GetOrderDto } from '@/dto/order-dto/order-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class OrderExchangeRequest extends AxiosCSRequest {
  getHistoryTrade = async (params: GetOrderDto): Promise<any> => {
    return await this.get(`/search`, params);
  };
}

export const orderExchangeRequest = new OrderExchangeRequest(
  SSRequest.orderExchangeUrl
);
