import { NumUtil } from '@/utils/number';
export type CompositionState = {
  id: number;
  percent: number;
};

export class CompositionUtil {
  static equalWeight = (state: CompositionState[]): CompositionState[] => {
    if (!state.length) return [];
    const percent = 100 / state.length;
    return state.map((item) => ({
      id: item.id,
      percent: Number(percent),
    }));
  };

  static recalculatePercentages = (
    state: CompositionState[]
  ): CompositionState[] => {
    let percentages = state.map((item) => Number(item.percent));
    const totalPercent = percentages.reduce((sum, percent) => sum + percent, 0);

    // Recalculate each percentage to make the sum 100%
    percentages = percentages.map((percent) => (percent / totalPercent) * 100);

    return state.map((item, index) => ({
      id: item.id,
      percent: Number(percentages[index]),
    }));
  };
  static sumPercentages = (state: CompositionState[]): number => {
    const preciseResult1 = state.reduce((accumulator, current) => {
      return accumulator + Number(current?.percent);
    }, 0);

    const adjustedResult1 =
      Math.round((preciseResult1 + Number.EPSILON) * 1) / 1;

    return adjustedResult1;
  };
}
