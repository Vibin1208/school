export enum FilterLevel {
  COLLEGE = '学院',
  MAJOR = '专业',
  GRADE = '年级',
}

export interface KPIMetric {
  id: string;
  label: string;
  value: number | string;
  trend: number; // percentage change
  trendDirection: 'up' | 'down';
  unit: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondaryValue?: number;
  tertiaryValue?: number;
}

export interface TeacherStat {
  range: string;
  count: number;
}

export interface ResourceType {
  name: string;
  value: number;
}
