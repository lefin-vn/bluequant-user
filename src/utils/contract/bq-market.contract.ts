import { BrowserProvider } from 'ethers';
import ABI from './abi/BQMarket.json';
import { ContractService } from './base.contract';

export class BQMarketContract extends ContractService {
  constructor(library: BrowserProvider, contractAddress: string) {
    super(library, contractAddress, ABI);
  }
}
