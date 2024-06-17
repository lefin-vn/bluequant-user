import { PayloadName } from '@/dto/common.dto';

export type LoginByWallet = Record<
  PayloadName,
  {
    evmAddress: string;
    signature: string;
    timestamp: number;
  }
>;
