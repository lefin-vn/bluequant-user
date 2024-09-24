import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { SkeletonItemHome } from '@/components/skeleton/skeletion-item-home';
import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { Sort } from '@/dto/common.dto';
import { alphaRequest } from '@/request/alpha.request';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

export const HomeListAlpha = ({ orderBy }: { orderBy: any }) => {
  const [alphas, setAlphas] = useState<AlphaDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchAlphas();
  }, [orderBy]);

  const fetchAlphas = async () => {
    try {
      setIsLoading(true);
      const params: GetAlphaListDto = {
        page: 0,
        take: 8,
        orderBy: orderBy as any,
        sortBy: Sort.DESC,
      };
      const res = await alphaRequest.marketplace(params);
      setAlphas(res.data);
    } catch (e: any) {
      await toast.error(e.data.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      {isLoading ? (
        <SkeletonItemHome />
      ) : (
        <CardAlphaGridShare
          alphas={alphas}
          itemProps={{
            sm: 3,
            xs: 12,
          }}
        />
      )}
    </>
  );
};
