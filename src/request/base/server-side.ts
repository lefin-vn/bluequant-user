import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto, BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import next from 'next';
import { revalidatePath } from 'next/cache';
import queryString from 'query-string';

// server side request (fetch)
export class SSRequest {
  // endpoint - url
  static alphaUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/alpha`;
  static alphaAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/alpha-auth`;
  static userUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user`;
  static userAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/user-auth`;
  static botUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot`;
  static storageUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/storage`;
  static uploadAuthAPIUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/upload-auth`;
  static transactionAuthAPIUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/transaction-auth`;
  static botAuthUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/api/bot-auth`;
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

  static getAlphaDetailById = async (id): Promise<AlphaPerformanceDto> => {
    // console.log(process.env.NODE_ENV);
    return await this.get(
      `${this.alphaUrl}/${id}`,
      {}
      // {
      //   next: { revalidate: this.reRenderExample },
      // }
    );
  };

  static getTopCorrelationToAlpha = async (): Promise<
    AlphaPerformanceDto[]
  > => {
    return await this.get(
      `${this.alphaUrl}/1/correlations`,
      {}

      // {
      //   next: { revalidate: this.reRenderExample },
      // }
    );
  };

  static getBotDetailById = async (id) => {
    return await this.get(
      `${this.botUrl}/${id}`,
      {},
      {
        next: { revalidate: 1 },
      }
      // {
      //   next: { revalidate: this.reRenderExample },
      // }
    );
  };
}
