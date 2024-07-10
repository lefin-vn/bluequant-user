import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { BrowserProvider, ContractTransactionResponse } from 'ethers';
import { toast } from 'react-toastify';
import ABI from './abi/ERC20.abi.json';
import { ContractService } from './base.contract';

export class ERC20Contract extends ContractService {
  constructor(library: BrowserProvider, contractAddress: string) {
    super(library, contractAddress, ABI);
  }

  getBalance = async (address: string): Promise<any> => {
    return await this.instance.balanceOf(address);
  };

  getAllowance = async (account: string, spender): Promise<any> => {
    return await this.instance.allowance(account, spender);
  };

  getSymbol = async (): Promise<string> => {
    return await this.instance.symbol();
  };

  approve = async ({
    spender,
    amount,
    callback = null,
    successMsg = '',
  }: {
    spender: string;
    amount: any;
    callback?: any;
    successMsg?: any;
  }) => {
    try {
      await this.readyCall();

      const transaction: ContractTransactionResponse =
        await this.instance.approve(spender, amount);

      await this.handleVerifyTransaction(
        transaction.hash,
        TransactionType.ERC20_APPROVE
      );

      const receipt = await transaction.wait(1);

      await this.handleVerifyTransaction(
        transaction.hash,
        TransactionType.ERC20_APPROVE
      );

      toast.success(successMsg);

      return receipt;
    } catch (error: any) {
      console.log('error: ', error);
      await this.handleWriteErrorLog({
        type: TransactionType.ERC20_APPROVE,
        error: error?.toString(),
      });
      // callback && callback(null);
      toast.warning(error?.toString());
    }
  };
}
