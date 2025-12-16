import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Share2, Users, Building2, FileText, 
  Activity, Globe2, Landmark 
} from 'lucide-react';
import { DashboardCard } from './components/DashboardCard';
import { 
  MarketTrendChart, RegionalBarChart, DemographicsPieChart, TechRadarChart 
} from './components/Charts';
import { ChinaMapPlaceholder } from './components/ChinaMapPlaceholder';
import { 
  GROWTH_DATA, REGIONAL_DATA, DEMOGRAPHICS_DATA, 
  KEY_TRENDS, NEWS_FEED, TOP_COMPANIES 
} from './constants';

const App: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black bg-hero-pattern bg-cover bg-center text-white font-sans selection:bg-red-900 selection:text-gold-main p-2 md:p-4 lg:p-6 flex flex-col gap-4">
      
      {/* Header Section */}
      <header className="relative h-20 mb-4 flex items-center justify-between px-6 bg-gradient-to-r from-red-900/80 via-black/80 to-red-900/80 border-b-2 border-gold-dark shadow-[0_0_20px_rgba(184,134,11,0.3)] rounded-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center border-2 border-gold-light shadow-lg">
             <Globe2 className="text-gold-light animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-gold-light to-gold-dark uppercase drop-shadow-sm">
              中国红色旅游产业发展数字大屏
            </h1>
            <p className="text-xs text-red-200 tracking-wider">产业情报与战略指挥中心</p>
          </div>
        </div>
        <div className="text-right hidden md:block">
           <div className="text-2xl font-mono font-bold text-gold-light">
             {currentTime.toLocaleTimeString('en-GB')}
           </div>
           <div className="text-sm text-red-300">
             {currentTime.toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
           </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-4 auto-rows-min md:auto-rows-auto">
        
        {/* Left Column (3 spans) */}
        <section className="col-span-1 md:col-span-4 lg:col-span-3 flex flex-col gap-4 h-full">
          <DashboardCard title="市场预测 (2025-2031)" icon={<TrendingUp size={20} />} className="h-64 lg:h-1/3">
             <MarketTrendChart data={GROWTH_DATA} />
          </DashboardCard>
          
          <DashboardCard title="游客画像分析" icon={<Users size={20} />} className="h-64 lg:h-1/3">
             <DemographicsPieChart data={DEMOGRAPHICS_DATA} />
          </DashboardCard>

          <DashboardCard title="政策与新闻动态" icon={<FileText size={20} />} className="h-64 lg:h-1/3 overflow-hidden">
             <div className="flex flex-col gap-2 h-full overflow-y-auto pr-2 custom-scrollbar">
                {NEWS_FEED.map((news) => (
                  <div key={news.id} className="bg-red-900/20 border-l-2 border-gold-dark p-2 hover:bg-red-900/40 transition-colors cursor-pointer">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] text-gold-dark border border-gold-dark/30 px-1 rounded">{news.category}</span>
                      <span className="text-[10px] text-gray-400">{news.date}</span>
                    </div>
                    <p className="text-xs md:text-sm text-gray-200 line-clamp-2">{news.title}</p>
                  </div>
                ))}
             </div>
          </DashboardCard>
        </section>

        {/* Center Column (6 spans) - Map & KPIs */}
        <section className="col-span-1 md:col-span-4 lg:col-span-6 flex flex-col gap-4 h-full">
           {/* Top Stats Row */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "市场规模 (2031)", value: "165亿", unit: "人民币" },
                { label: "年增长率", value: "+12.5%", unit: "YoY" },
                { label: "核心景区", value: "300+", unit: "国家级" },
                { label: "数字化覆盖", value: "85%", unit: "全国" },
              ].map((stat, i) => (
                <div key={i} className="bg-red-950/80 border border-red-800 p-3 rounded-lg flex flex-col items-center justify-center shadow-inner relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gold-main/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                   <span className="text-gray-400 text-xs uppercase">{stat.label}</span>
                   <div className="flex items-baseline gap-1">
                     <span className="text-2xl font-bold text-white">{stat.value}</span>
                     <span className="text-xs text-gold-main">{stat.unit}</span>
                   </div>
                </div>
              ))}
           </div>

           {/* Main Visualization - CHANGED from Map to Network */}
           <div className="flex-1 min-h-[400px] relative">
              <DashboardCard title="数字文旅协同网络" icon={<Share2 size={20} />} className="h-full">
                <ChinaMapPlaceholder />
              </DashboardCard>
           </div>

           {/* Innovation Radar */}
           <div className="h-48 md:h-64">
             <DashboardCard title="创新趋势对比" icon={<Activity size={20} />} className="h-full">
                <div className="flex items-center h-full">
                  <div className="w-1/2 h-full">
                    <TechRadarChart data={KEY_TRENDS} />
                  </div>
                  <div className="w-1/2 pl-4 text-xs space-y-2">
                     <p className="text-gray-300 mb-2 font-bold text-gold-main">趋势洞察：</p>
                     <ul className="space-y-2">
                       <li className="flex items-center gap-2">
                         <span className="w-2 h-2 rounded-full bg-red-500"></span>
                         <span className="text-gray-300">2025现状：基础设施完善，但数字化体验有待提升。</span>
                       </li>
                       <li className="flex items-center gap-2">
                         <span className="w-2 h-2 rounded-full bg-gold-main"></span>
                         <span className="text-gray-300">2031目标：全面实现沉浸式VR/AR与红色研学深度融合。</span>
                       </li>
                     </ul>
                  </div>
                </div>
             </DashboardCard>
           </div>
        </section>

        {/* Right Column (3 spans) */}
        <section className="col-span-1 md:col-span-4 lg:col-span-3 flex flex-col gap-4 h-full">
           <DashboardCard title="区域热度 Top 7" icon={<Landmark size={20} />} className="h-1/2">
              <RegionalBarChart data={REGIONAL_DATA} />
           </DashboardCard>

           <DashboardCard title="主要市场主体数据" icon={<Building2 size={20} />} className="h-1/2">
              <div className="h-full overflow-y-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-red-800 text-xs text-gray-400 sticky top-0 bg-[#2d0a0a] z-10">
                      <th className="py-2 pl-2">企业名称</th>
                      <th className="py-2 text-right">市值/估值</th>
                      <th className="py-2 text-right pr-2">同比</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOP_COMPANIES.map((company, idx) => (
                      <tr key={idx} className="border-b border-red-900/30 group hover:bg-white/5 transition-colors">
                        <td className="py-3 pl-2">
                           <div className="text-sm text-gray-200 group-hover:text-gold-main font-medium">{company.name}</div>
                           <div className="text-[10px] text-gray-500">{company.type}</div>
                        </td>
                        <td className="py-3 text-right text-gold-light font-mono">{company.valuation}</td>
                        <td className="py-3 text-right pr-2 font-mono text-red-400">{company.growth}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </DashboardCard>
        </section>
      </main>
    </div>
  );
};

export default App;