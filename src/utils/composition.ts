import { NumUtil } from '@/utils/number';
export type CompositionState = {
  id: number;
  percent: number;
};

export class CompositionUtil {
  static equalWeight = (state: CompositionState[]): CompositionState[] => {
    if (!state.length) return [];
    const percent = Math.floor((100 * 100) / state.length) / 100;
    return state.map((item) => ({
      id: item.id,
      percent,
    }));
  };

  static recalculatePercentages = (
    state: CompositionState[]
  ): CompositionState[] => {
    let percentages = state.map((item) => Number(item.percent));
    const totalPercent = percentages.reduce((sum, percent) => sum + percent, 0);

    // Recalculate each percentage to make the sum 100%
    percentages = percentages.map(
      (percent) => Math.floor((percent / totalPercent) * 100 * 100) / 100
    );
    return state.map((item, index) => ({
      id: item.id,
      percent: percentages[index],
    }));
  };
}
