class Constants {
  static formatDateTime = 'DD/MM/YYYY HH:mm:ss';
  static formatDateTime1 = 'YYYY-MM-DD HH:mm:ss';
  static formatDateTimeSortYear = 'DD/MM/YY HH:mm:ss';
  static formatOnlyFullDate = 'DD/MM/YYYY';
  static formatOnlyTime = 'hh:mm:ss';

  static formatMmmDd = 'MMM DD';
  static formatDdMmmYyy = 'DD MMM YYYY';
  static formatMmmYyyy = 'MMM YYYY';

  static supportChainId = `0x${Number(process.env.NEXT_PUBLIC_SUPPORT_CHAIN_ID).toString(16)}`;
  static defaultAlphaImage = '/images/robot-avatar.png';
  static defaultUserImage = '/images/avatar_default.png';
  static defaultCoverPhoto = '/images/cover-image-default.png';
  static GoldMedal = '/images/top1.png';
  static SilverMedal = '/images/top2.png';
  static BronzeMedal = '/images/top3.png';

  static FIVE_MB_BY_BYTE = 5242880;
}

export default Constants;
