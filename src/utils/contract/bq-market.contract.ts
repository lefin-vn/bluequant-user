import { BrowserProvider, ethers } from 'ethers';
import ABI from './abi/BQMarket.json';
import { ContractService } from './base.contract';

export class BQMarketContract extends ContractService {
  constructor(library: BrowserProvider, contractAddress: string) {
    super(library, contractAddress, ABI);
  }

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
      const receipt = await transaction.wait(1);
      console.log(receipt);
      return receipt;
    } catch (error: any) {
      console.log('Error in updateAlphaMarket:', error);
      // await this.handleWriteErrorLog({
      //   type: TransactionType.UPDATE_ALPHA,
      //   error: error?.toString(),
      // });
      // if (this.isRevert(error)) {
      //   toast.warning(this.renderRevertMessage(error));
      // } else {
      //   toast.error('Please try again or contact admin');
      // }
    }
  };
}
