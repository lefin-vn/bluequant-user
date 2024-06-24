import { JsonRpcSigner, Web3Provider } from '@ethersproject/providers';
import { Contract, ethers } from 'ethers';
import { toast } from 'react-toastify';

export enum EventPayment {
  ACCEPT_PAYMENT,
  PAYMENT_SUCCESS,
  PAYMENT_STATUS_ERROR,
  PAYMENT_REQUEST_REJECT,
  PAYMENT_RECEIVE_HASH,
}

export class ContractService {
  private library: Web3Provider;
  private account: string;

  static errorCode = {
    METAMASK_PENDING: -32002,
    USER_NOT_ENOUGH_PRICE: -32000,
    USER_REJECT_REQUEST: 4001,
    USER_NOT_PERMISSION: 4003,
    UNPREDICTABLE_GAS_LIMIT: 'UNPREDICTABLE_GAS_LIMIT',
  };

  constructor(library: Web3Provider, account: string) {
    this.library = library;
    this.account = account;
  }

  private _getProviderOrSigner = (
    library: Web3Provider,
    account?: string
  ): Web3Provider | JsonRpcSigner => {
    return account ? this.getSigner() : library;
  };

  protected getSigner = (): JsonRpcSigner => {
    return this.library.getSigner(this.account).connectUnchecked();
  };

  protected getContract = (address: string, ABI: any): Contract => {
    if (!ethers.isAddress(address)) {
      throw Error(`Invalid 'address' parameter '${address}'.`);
    }
    return new Contract(
      address,
      ABI,
      this._getProviderOrSigner(this.library) as any
    );
  };

  protected renderRevertMessage = (error: any) => {
    const errMsg = error?.toString();
    const indexStartOf = errMsg.indexOf('execution reverted: ');
    const startMsg = errMsg.slice(indexStartOf, errMsg.length);
    return startMsg.slice(0, startMsg.indexOf('"'));
  };

  protected isRevert = (error: any) =>
    error?.toString()?.indexOf('execution reverted: ') !== -1;

  protected sendTransaction = async (
    abiCode: string,
    to: string,
    callbackTransaction: (event: EventPayment, data: any) => void
  ) => {
    try {
      const singer = this.getSigner();
      const address = await singer.getAddress();
      const gasPrice = await singer.getGasPrice();
      const nonce = await singer.getTransactionCount();
      const sendResponse = await singer.sendTransaction({
        from: address,
        to,
        data: abiCode,
        gasPrice,
        nonce,
      });

      const transactionReceipt = await sendResponse.wait();

      callbackTransaction(EventPayment.PAYMENT_SUCCESS, transactionReceipt);
    } catch (e: any) {
      console.log('error: ', e);
      if (this.isRevert(e)) {
        toast.warning(this.renderRevertMessage(e));
      } else {
        toast.error('Please try again or contact admin');
      }
    }
  };
}
