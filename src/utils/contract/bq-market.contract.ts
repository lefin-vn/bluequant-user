import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { BrowserProvider } from 'ethers';
import { toast } from 'react-toastify';
import ABI from './abi/BQMarket.json';
import { ContractService } from './base.contract';

export class BQMarketContract extends ContractService {
  constructor(library: BrowserProvider, contractAddress: string) {
    super(library, contractAddress, ABI);
  }

  public alphaMarketMap = async (tokenId: number): Promise<any> => {
    return await this.instance.alphaMarketMap(tokenId);
  };

  public updateAlphaMarket = async (
    tokenId: number,
    isSelling: boolean,
    price: bigint
  ) => {
    try {
      await this.readyCall();
      const transaction = await this.instance.updateAlphaMarket(
        tokenId,
        isSelling,
        price
      );

      await this.handleVerifyTransaction(
        transaction.hash,
        TransactionType.UPDATE_ALPHA
      );

      const receipt = await transaction.wait(1);

      await this.handleVerifyTransaction(
        transaction.hash,
        TransactionType.UPDATE_ALPHA
      );

      return receipt;
    } catch (error: any) {
      console.log('Error in updateAlphaMarket:', error);
      await this.handleWriteErrorLog({
        type: TransactionType.UPDATE_ALPHA,
        error: error?.toString(),
      });
      if (this.isRevert(error)) {
        toast.warning(this.renderRevertMessage(error));
      } else {
        toast.error('Please try again or contact admin');
      }
      throw error;
    }
  };
  public getFeePercentage = async () => {
    try {
      await this.readyCall();
      const feePercentage = await this.instance.feePercentage();
      return feePercentage;
    } catch (error: any) {
      console.log(error);
    }
  };
}
