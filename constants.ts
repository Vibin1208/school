import { FilterLevel, KPIMetric, ChartDataPoint, ResourceType } from './types';

// KPI Data
export const KPI_DATA: KPIMetric[] = [
  { id: '1', label: '当日活跃人数', value: 3421, trend: 12.5, trendDirection: 'up', unit: '人' },
  { id: '2', label: '实时在线课程', value: 128, trend: 4.2, trendDirection: 'up', unit: '门' },
  { id: '3', label: '资源总访问量', value: '1.2M', trend: 8.7, trendDirection: 'up', unit: '次' },
];

// Student Analysis Data (Mocked for different levels)
export const MOCK_TREND_DATA: Record<FilterLevel, ChartDataPoint[]> = {
  [FilterLevel.COLLEGE]: [
    { name: '智能制造', value: 85, secondaryValue: 78 },
    { name: '信息工程', value: 92, secondaryValue: 88 },
    { name: '经贸管理', value: 76, secondaryValue: 70 },
    { name: '艺术设计', value: 81, secondaryValue: 75 },
    { name: '交通运输', value: 79, secondaryValue: 72 },
  ],
  [FilterLevel.MAJOR]: [
    { name: '软件技术', value: 95, secondaryValue: 90 },
    { name: '大数据', value: 91, secondaryValue: 85 },
    { name: '云计算', value: 88, secondaryValue: 82 },
    { name: '物联网', value: 84, secondaryValue: 80 },
    { name: '人工智能', value: 93, secondaryValue: 89 },
  ],
  [FilterLevel.GRADE]: [
    { name: '2021级', value: 65, secondaryValue: 60 },
    { name: '2022级', value: 78, secondaryValue: 72 },
    { name: '2023级', value: 88, secondaryValue: 85 },
    { name: '2024级', value: 94, secondaryValue: 91 },
  ],
};

// Score Distribution
export const SCORE_DISTRIBUTION: ChartDataPoint[] = [
  { name: '<60', value: 5 },
  { name: '60-69', value: 15 },
  { name: '70-79', value: 35 },
  { name: '80-89', value: 30 },
  { name: '90-100', value: 15 },
];

// Teacher Structure
export const TEACHER_TITLE_DATA: ChartDataPoint[] = [
  { name: '教授', value: 15 },
  { name: '副教授', value: 35 },
  { name: '讲师', value: 40 },
  { name: '助教', value: 10 },
];

export const TEACHER_DOUBLE_QUALIFIED_RATIO = 72; // Percentage

export const TEACHER_PERFORMANCE: ChartDataPoint[] = [
  { name: '信息学院', value: 12, secondaryValue: 96 }, // value: Avg Courses, secondary: Avg Rating
  { name: '机电学院', value: 14, secondaryValue: 94 },
  { name: '经管学院', value: 10, secondaryValue: 97 },
  { name: '艺术学院', value: 8, secondaryValue: 95 },
  { name: '建工学院', value: 11, secondaryValue: 93 },
];

// Resource Data
export const RESOURCE_TYPE_DATA: ResourceType[] = [
  { name: '视频课程', value: 4500 },
  { name: '电子教案', value: 3200 },
  { name: '习题库', value: 15000 },
  { name: '虚拟仿真', value: 800 },
  { name: '案例库', value: 1200 },
];

// Comparative Analysis
export const COMPARATIVE_DATA: ChartDataPoint[] = [
  { name: '软件技术', value: 92, secondaryValue: 150, tertiaryValue: 88 }, // Pass Rate, Resource Count, Interaction Rate
  { name: '数控技术', value: 85, secondaryValue: 120, tertiaryValue: 75 },
  { name: '电子商务', value: 95, secondaryValue: 90, tertiaryValue: 92 },
  { name: '视觉传达', value: 88, secondaryValue: 110, tertiaryValue: 80 },
  { name: '汽车维修', value: 82, secondaryValue: 100, tertiaryValue: 70 },
];

export const THEME_COLORS = {
  primary: '#06b6d4',   // Cyan 500
  secondary: '#8b5cf6', // Violet 500
  accent: '#f59e0b',    // Amber 500
  danger: '#ef4444',    // Red 500
  success: '#10b981',   // Emerald 500
  grid: '#334155',      // Slate 700 (for charts)
};
