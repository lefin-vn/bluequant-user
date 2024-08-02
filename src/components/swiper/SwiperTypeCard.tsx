import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { AlphaCard } from '../card/AlphaCard';
import { BotCard } from '@/sections/bot-list/BotCard';

export enum listDataProps {
  Alpha = 'Alpha',
  Bot = 'Bot',
}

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
      case listDataProps.Alpha:
        const alpha = listData[currentIndex] as AlphaDto;

        return (
          <AlphaCard
            alphaPerformance={alpha?.alphaPerformance as AlphaPerformanceDto}
            alpha={alpha}
          />
        );
      case listDataProps.Bot:
        return <BotCard bot={listData[currentIndex] as BotDto} />;
      default:
        return <></>;
    }
  };
  return TypeCard();
};
