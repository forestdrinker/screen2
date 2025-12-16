export interface Metric {
  label: string;
  value: string;
  trend?: number; // percentage
  icon?: React.ReactNode;
}

export interface RegionData {
  name: string;
  value: number;
  growth: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number; // Used for secondary dataset (e.g., Target or 2031)
  fullMark?: number; // For radar chart range
}

export interface NewsItem {
  id: number;
  date: string;
  title: string;
  category: string;
}

export interface CompanyData {
  name: string;
  type: string;
  valuation: string;
  growth: string;
}

export enum TabView {
  OVERVIEW = 'OVERVIEW',
  REGIONAL = 'REGIONAL',
  CORPORATE = 'CORPORATE'
}