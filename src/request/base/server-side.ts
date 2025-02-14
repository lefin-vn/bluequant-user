import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import queryString from 'query-string';

// server side request (fetch)
export class SSRequest {
  // endpoint - url
  static alphaUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/alpha`;
  static alphaAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/alpha-auth`;
  static userUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user`;
  static userFeeUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user-fee`;
  static orderExchangeUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/order_exchange`;
  static userAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user-auth`;
  static botUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot`;
  static storageUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/storage`;
  static uploadAuthAPIUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/upload-auth`;
  static transactionAPIUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/transaction`;
  static transactionAuthAPIUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/transaction-auth`;
  static botAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-auth`;
  static algorithmUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/algorithm`;
  static apiKeyAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/api_key-auth`;
  static apiKeyUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/api_key`;
  static blogUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/blog`;
  static botCompositionDailyUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-composition-daily`;
  static botFeeAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-fee-auth`;
  static botUserStatisticUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-user-statistic`;
  static botTransactionAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-transaction-auth`;
  static userFavoriteUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user-favorite`;
  static botCompositionUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-composition`;
  static botAlgorithmUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-algorithm`;
  static botUserStatisticDailyUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-user-statistic-daily`;
  static userStatisticUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user-statistic`;
  static userFavoriteAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user-favorite-auth`;

  // revalidate
  static reRenderExample = Number(process.env.REVALIDATE_ALPHA_LIST);
  // static reRenderBotList = Number(process.env.REVALIDATE_BOT_LIST);

  // get common function
  static get = async (url: string, data: any, options: RequestInit = {}) => {
    try {
      const res = await fetch(`${url}?${queryString.stringify(data)}`, options);
      return res.json();
    } catch (err) {
      return null as any;
    }
  };

  static getAlphaDetailById = async (id): Promise<AlphaDto> => {
    // console.log(process.env.NODE_ENV);
    return await this.get(
      `${this.alphaUrl}/${id}`,
      {},
      { cache: 'no-cache' }
      // {
      //   next: { revalidate: this.reRenderExample },
      // }
    );
  };
  static getUserById = async (id): Promise<UserDto> => {
    return await this.get(`${this.userUrl}/${id}`, {}, { cache: 'no-cache' });
  };

  static getTopCorrelationToAlpha = async (): Promise<AlphaDto[]> => {
    return await this.get(
      `${this.alphaUrl}/1/correlations`,
      {}

      // {
      //   next: { revalidate: this.reRenderExample },
      // }
    );
  };

  static getBotDetailById = async (id): Promise<BotDto> => {
    return await this.get(
      `${this.botUrl}/${id}`,
      {},
      { cache: 'no-cache' }
      // {
      //   next: { revalidate: this.reRenderExample },
      // }
    );
  };

  static getBlogDetailById = async (id) => {
    return await this.get(
      `${this.blogUrl}/${id}`,
      {},
      { cache: 'no-cache' }
      // {
      //   next: { revalidate: this.reRenderExample },
      // }
    );
  };
}
