import * as CryptoJS from 'crypto-js';

export class HashUtil {
  static aesEncrypt = (plainText: string) => {
    return CryptoJS.AES.encrypt(
      plainText,
      process.env.NEXT_PUBLIC_API_KEY
    ).toString();
  };

  static aesDecrypt = (encrypted: string) => {
    return encrypted
      ? CryptoJS.AES.decrypt(
          encrypted,
          process.env.NEXT_PUBLIC_API_KEY
        ).toString(CryptoJS.enc.Utf8)
      : encrypted;
  };
}
