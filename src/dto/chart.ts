export interface PnlChartInterface {
  timestamp: 'string';
  profit_and_loss: 'string';
}

export interface AumChartInterface {
  timestamp: 'string';
  assets_under_management: 'string';
}

export interface FeeChartInterface {
  timestamp: 'string';
  generated_fees: 'string';
}

export enum ChartTime {
  LAST_MONTH,
  SINCE_DOB,
}

export interface TimeInterface {
  background?: string;
  borderRadius?: number;
  py?: number;
}

export interface ChosenChartInterface {
  type: ChartTime;
  value: PnlChartInterface[] | AumChartInterface[] | FeeChartInterface[];
}

export interface ChartInterface {
  xAxisData: string[];
  yAxisData: string[];
}
