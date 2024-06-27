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

  approve = async (spender: string, amount: any, callback) => {
    try {
      await this.readyCall();
      const transaction: ContractTransactionResponse =
        await this.instance.approve(spender, amount);
      console.log('transaction: ', transaction);
      const transactionReceipt = await transaction.wait(1);
      callback && callback(transactionReceipt);
      toast.success('Approve success');
    } catch (error: any) {
      console.log('error: ', error);
      callback && callback(null);
      toast.warning(error?.message);
    }
  };
}
