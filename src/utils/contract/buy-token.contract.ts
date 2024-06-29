import { BrowserProvider } from 'ethers';
import ABI from './abi/BuyNFT.json';
import { ContractService } from './base.contract';
export class BuyTokenContract extends ContractService {
  constructor(library: BrowserProvider, contractAddress: string) {
    super(library, contractAddress, ABI);
  }
}
