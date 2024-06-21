import { Web3Provider } from '@ethersproject/providers';
import { Contract } from 'ethers';
import { toast } from 'react-toastify';
import ABI from './abi/ERC20.abi.json';
import { ContractService } from './base.contract';

export class ERC20Contract extends ContractService {
  private address: string;

  private instance: Contract;

  constructor(library: Web3Provider, account: string, contractAddress: string) {
    super(library, account);
    this.address = contractAddress;
    this.instance = this.getContract(this.address, ABI);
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

  approve = async (spender: string, amount: string, callback) => {
    try {
      const transaction = await this.instance.approve(spender, amount);
      const transactionReceipt = await transaction.wait(1);
      callback(transactionReceipt);
      toast.success('Approve success');
    } catch (error: any) {
      console.log('error: ', error);
      callback(null);
      toast.warning(error?.message);
    }
  };
}
