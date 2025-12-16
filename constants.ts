import { ChartDataPoint, NewsItem, RegionData, CompanyData } from "./types";

// Derived from "2025-2031 China Red Tourism Industry Development"
export const GROWTH_DATA: ChartDataPoint[] = [
  { name: '2025', value: 8500, value2: 1200 },
  { name: '2026', value: 9200, value2: 1350 },
  { name: '2027', value: 10500, value2: 1500 },
  { name: '2028', value: 11800, value2: 1800 },
  { name: '2029', value: 13200, value2: 2100 },
  { name: '2030', value: 14800, value2: 2500 },
  { name: '2031', value: 16500, value2: 3000 },
];

// Key provinces mentioned in the report (Hebei, Hunan, Shanxi, Jiangxi, etc.)
export const REGIONAL_DATA: RegionData[] = [
  { name: '江西', value: 98, growth: 12.5 },
  { name: '湖南', value: 92, growth: 11.2 },
  { name: '陕西', value: 87, growth: 10.8 },
  { name: '河北', value: 81, growth: 9.5 },
  { name: '贵州', value: 76, growth: 14.1 },
  { name: '四川', value: 72, growth: 8.9 },
  { name: '山东', value: 68, growth: 7.8 },
];

export const DEMOGRAPHICS_DATA: ChartDataPoint[] = [
  { name: '学生研学', value: 35 },
  { name: '企业团建', value: 25 },
  { name: '亲子家庭', value: 20 },
  { name: '银发旅游', value: 15 },
  { name: '其他散客', value: 5 },
];

export const TOP_COMPANIES: CompanyData[] = [
  { name: '华侨城集团', type: '文化旅游', valuation: '480亿', growth: '+8.2%' },
  { name: '万达文化', type: '综合度假', valuation: '350亿', growth: '+6.5%' },
  { name: '宋城演艺', type: '演艺娱乐', valuation: '290亿', growth: '+12.1%' },
  { name: '中坤集团', type: '景区开发', valuation: '120亿', growth: '+4.3%' },
  { name: '陕西旅游', type: '区域龙头', valuation: '95亿', growth: '+9.8%' },
  { name: '中青旅', type: '旅行服务', valuation: '88亿', growth: '+5.7%' },
];

export const KEY_TRENDS: ChartDataPoint[] = [
  { name: 'VR/AR体验', value: 60, value2: 95, fullMark: 100 },
  { name: '乡村融合', value: 75, value2: 90, fullMark: 100 },
  { name: '红色研学', value: 80, value2: 92, fullMark: 100 },
  { name: '绿色生态', value: 50, value2: 85, fullMark: 100 },
  { name: '数字档案', value: 45, value2: 88, fullMark: 100 },
];

export const NEWS_FEED: NewsItem[] = [
  { id: 1, date: '2025-01-15', title: '发布《2025-2031红色旅游发展纲要》', category: '政策' },
  { id: 2, date: '2025-02-10', title: '江西井冈山数字化体验中心落成', category: '基建' },
  { id: 3, date: '2025-03-05', title: '华侨城启动"红色记忆"大型演艺项目', category: '企业' },
  { id: 4, date: '2025-03-22', title: '教育部推进中小学红色研学旅行标准', category: '教育' },
  { id: 5, date: '2025-04-01', title: '长征国家文化公园建设取得新进展', category: '项目' },
];