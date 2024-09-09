import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { alphaRequest } from '@/request/alpha.request';
import { useEffect, useState } from 'react';

export const HomeListAlpha = ({
  orderBy,
}: {
  orderBy: GetAlphaPStatisticsSort;
}) => {
  const [alphas, setAlphas] = useState<AlphaDto[]>([]);

  useEffect(() => {
    fetchAlphas();
  }, [orderBy]);

  const fetchAlphas = async () => {
    const params: GetAlphaListDto = {
      page: 0,
      take: 8,
      orderBy: orderBy as any,
      sortBy: Sort.DESC,
    };
    const res = await alphaRequest.marketplace(params);
    setAlphas(res.data);
  };
  return (
    <CardAlphaGridShare
      alphas={alphas}
      itemProps={{
        sm: 3,
        xs: 12,
      }}
    />
  );
};
