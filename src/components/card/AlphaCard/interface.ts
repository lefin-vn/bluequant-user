import { AlphaDto, AlphaStatisticDto } from '@/dto/alpha-dto/alpha-dto';
import { UserDto } from '@/dto/user-dto/user-dto';

export interface IAlphaCardProps {
  enableCheckBox?: boolean;
  enableFollowHeart?: boolean;
  isChecked?: boolean;
  unCheckedRed?: boolean;
  showBtnBuy?: boolean;
  isOnProfile?: boolean;
  alphaStatistic?: AlphaStatisticDto;
  alpha: AlphaDto;
  openModalBuyAlpha?: () => void;
  handleBuyAlpha?: (alpha: AlphaDto) => void;
  onCheckSelect?: (alphas: AlphaDto, checked: boolean) => void;
  isOverview?: boolean;
  isMonthDataPnl?: boolean;
  isBotWaitingComposition?: boolean;
}

export interface AlphaTopInfoProps {
  alpha?: AlphaDto;
  myProfile?: UserDto;
  enableCheckBox?: boolean;
  enableFollowHeart?: boolean;
  isChecked?: boolean;
  unCheckedRed?: boolean;
  onCheckSelect?: (alphas: AlphaDto, checked: boolean) => void;
}

export interface BuyInfoStackProps {
  alpha?: AlphaDto;
  showBtnBuy?: boolean;
  buyAlpha: () => void;
  isOwner?: boolean;
  isOnProfile?: boolean;
}
