import { Web3Provider } from '@ethersproject/providers';
import { Contract } from 'ethers';
import { toast } from 'react-toastify';
import ABI from './abi/BuyNFT.json';
import { ContractService, EventPayment } from './base.contract';
import { ethers } from 'ethers';
export class BuyTokenContract extends ContractService {
  private address: string;

  private instance: Contract;

  constructor(library: Web3Provider, account: string, contractAddress: string) {
    super(library, account);
    this.address = contractAddress;
    this.instance = this.getContract(this.address, ABI);
  }

  sendTransaction = async (
    abiCode: string,
    to: string,
    callbackTransaction: (event: EventPayment, data: any) => void
  ) => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);

      const singer = await provider.getSigner();
      const address = await singer.getAddress();
      const gasPrice = await singer.estimateGas({ to });
      const nonce = await singer.getNonce(address);
      const sendResponse = await singer.sendTransaction({
        from: address,
        to,
        data: abiCode,
        gasPrice,
        nonce,
      });
      const transactionReceipt = await sendResponse.wait();
      console.log('transactionReceipt: ', transactionReceipt);
      toast.success('Transaction Success, We are redirecting website');
      setTimeout(() => {
        callbackTransaction(EventPayment.PAYMENT_SUCCESS, transactionReceipt);
      }, 1000);
    } catch (e: any) {
      console.log('error: ', e);
      if (this.isRevert(e)) {
        toast.warning(this.renderRevertMessage(e));
      } else {
        toast.warning(e?.toString());
        toast.error('Please try again or contact admin');
      }
    }
  };
}
