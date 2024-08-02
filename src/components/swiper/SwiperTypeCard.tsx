import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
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
  listData: AlphaPerformanceDto[] | BotPStatisticDto[];
  currentIndex: number;
}) => {
  const TypeCard = () => {
    switch (type) {
      case listDataProps.Alpha:
        return (
          <AlphaCard
            alphaPerformance={listData[currentIndex]}
            alpha={
              (listData[currentIndex] as AlphaPerformanceDto)?.alpha as AlphaDto
            }
          />
        );
      case listDataProps.Bot:
        return (
          <BotCard botPStatistic={listData[currentIndex] as BotPStatisticDto} />
        );
      default:
        return <></>;
    }
  };
  return TypeCard();
};
