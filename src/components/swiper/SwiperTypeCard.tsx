import { AlphaDto, AlphaStatisticDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotCard } from '@/sections/bot-list/BotCard';
import { AlphaCard } from '../card/AlphaCard';
import { BotAlphaValue } from '../toggle/BotAlphaToggle';

export const TypeCardComponent = ({
  type,
  listData,
  currentIndex,
}: {
  type: string;
  listData: AlphaDto[] | BotDto[];
  currentIndex: number;
}) => {
  const TypeCard = () => {
    switch (type) {
      case BotAlphaValue.Alpha:
        const alpha = listData[currentIndex] as AlphaDto;

        return (
          <AlphaCard
            alphaStatistic={alpha?.alphaStatistic as AlphaStatisticDto}
            alpha={alpha}
          />
        );
      case BotAlphaValue.Bot:
        return <BotCard bot={listData[currentIndex] as BotDto} />;
      default:
        return <></>;
    }
  };
  return TypeCard();
};
