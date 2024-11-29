import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { ErrorTxMetadata } from '@/dto/transaction-dto/write-transaction-error-log-dto';
import { transactionAuthAPI } from '@/request/transaction.request';
import { BrowserProvider, Contract, JsonRpcSigner, ethers } from 'ethers';
import { toast } from 'react-toastify';

export enum EventPayment {
  ACCEPT_PAYMENT,
  PAYMENT_SUCCESS,
  PAYMENT_STATUS_ERROR,
  PAYMENT_REQUEST_REJECT,
  PAYMENT_RECEIVE_HASH,
}

export class ContractService {
  private library: BrowserProvider;
  private singer: JsonRpcSigner = null as any;
  protected instance: Contract = null as any;
  public address: string = '';
  private ABI: any;

  static errorCode = {
    METAMASK_PENDING: -32002,
    USER_NOT_ENOUGH_PRICE: -32000,
    USER_REJECT_REQUEST: 4001,
    USER_NOT_PERMISSION: 4003,
    UNPREDICTABLE_GAS_LIMIT: 'UNPREDICTABLE_GAS_LIMIT',
  };

  constructor(library: BrowserProvider, address, ABI) {
    this.library = library;
    this.ABI = ABI;
    this.address = address;
    this.instance = this.getContract(address, this.ABI, library);
  }

  async readyCall() {
    this.singer = await this.library.getSigner();
    this.instance = this.getContract(this.address, this.ABI, this.singer);
  }

  protected getContract = (
    address: string,
    ABI: any,
    singerOrProvider: JsonRpcSigner | BrowserProvider
  ): Contract => {
    if (!ethers.isAddress(address)) {
      throw Error(`Invalid 'address' parameter '${address}'.`);
    }
    return new Contract(address, ABI, singerOrProvider);
  };

  protected renderRevertMessage = (error: any) => {
    const errMsg = error?.toString();
    const indexStartOf = errMsg.indexOf('execution reverted: ');
    const startMsg = errMsg.slice(indexStartOf, errMsg.length);
    return startMsg.slice(0, startMsg.indexOf('"'));
  };

  protected isRevert = (error: any) =>
    error?.toString()?.indexOf('execution reverted: ') !== -1;

  protected isReject = (error: any) =>
    error?.toString()?.indexOf('user rejected action') !== -1;

  protected handleVerifyTransaction = async (hash, type) => {
    await transactionAuthAPI.verifyTransaction({
      txHash: hash,
      type,
    });
  };

  protected handleWriteErrorLog = async (data: ErrorTxMetadata) => {
    await transactionAuthAPI.writeErrorLog({
      metadata: JSON.stringify(data),
    });
  };

  public sendTransaction = async (
    abiCode: string,
    to: string,
    type: TransactionType,
    callbackStatus?: () => void
  ) => {
    try {
      await this.readyCall();
      const address = this.singer.address;
      // const gasPrice = (await this.library.getFeeData()).gasPrice;
      const nonce = await this.singer.getNonce();
      const transaction = await this.singer.sendTransaction({
        from: address,
        to,
        data: abiCode,
        nonce,
      });
      callbackStatus && callbackStatus();
      await this.handleVerifyTransaction(transaction.hash, type);
      const receipt = await transaction.wait(1);
      await this.handleVerifyTransaction(transaction.hash, type);
      return receipt;
    } catch (error: any) {
      await this.handleWriteErrorLog({
        type: TransactionType.BUY_ALPHA,
        error: error?.toString(),
      });
      if (this.isRevert(error)) {
        toast.warning(this.renderRevertMessage(error));
      } else if (!this.isReject(error)) {
        toast.error('Please try again or contact admin');
      }
      throw error;
    }
  };
}
