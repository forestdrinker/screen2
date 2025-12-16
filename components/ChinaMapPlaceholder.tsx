import React from 'react';
import { Database, Server, Wifi, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

export const ChinaMapPlaceholder: React.FC = () => {
  // 核心基地数据 - 不再依赖地理坐标，而是抽象分布
  const hubs = [
    { name: '江西·井冈山', angle: 0, type: 'core' },
    { name: '湖南·韶山', angle: 52, type: 'core' },
    { name: '陕西·延安', angle: 104, type: 'core' },
    { name: '河北·西柏坡', angle: 156, type: 'core' },
    { name: '贵州·遵义', angle: 208, type: 'core' },
    { name: '四川·广安', angle: 260, type: 'node' },
    { name: '上海·一大会址', angle: 312, type: 'node' },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-transparent overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.15)_0%,rgba(0,0,0,0)_70%)]"></div>
      
      {/* 动态网格地面 */}
      <div className="absolute inset-0 z-0 opacity-20" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(253, 208, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(253, 208, 0, 0.1) 1px, transparent 1px)', 
            backgroundSize: '30px 30px',
            transform: 'perspective(500px) rotateX(20deg)'
          }}>
      </div>

      {/* 外部旋转装饰圈 */}
      <div className="absolute w-[80%] h-[80%] border border-dashed border-red-900/40 rounded-full animate-[spin_60s_linear_infinite]"></div>
      <div className="absolute w-[60%] h-[60%] border border-gold-dark/10 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>

      {/* 中央核心枢纽 */}
      <div className="relative z-20 flex flex-col items-center justify-center">
        <div className="relative">
           <div className="w-20 h-20 rounded-full bg-red-950/80 border-2 border-gold-main flex items-center justify-center shadow-[0_0_50px_rgba(253,208,0,0.4)] relative z-10">
              <Database className="text-gold-light w-8 h-8 animate-pulse" />
           </div>
           {/* 核心脉冲波 */}
           <div className="absolute inset-0 rounded-full border border-gold-main animate-ping opacity-30"></div>
           <div className="absolute -inset-4 rounded-full border border-dashed border-red-500/50 animate-[spin_10s_linear_infinite]"></div>
        </div>
        <div className="mt-6 bg-black/80 px-4 py-1 rounded-full border border-gold-dark text-gold-main font-bold text-sm tracking-widest shadow-lg z-20">
          全国数据中心
        </div>
      </div>

      {/* 环绕节点网络 */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
         {hubs.map((hub, idx) => {
            const angleRad = (hub.angle * Math.PI) / 180;
            // 计算节点位置，距离中心一定半径
            const radius = 35; // 35% of container size
            const x = 50 + radius * Math.cos(angleRad);
            const y = 50 + radius * Math.sin(angleRad);

            return (
              <React.Fragment key={idx}>
                {/* 连接线 */}
                <svg className="absolute inset-0 w-full h-full z-0 overflow-visible">
                  <line 
                    x1="50%" y1="50%" 
                    x2={`${x}%`} y2={`${y}%`} 
                    stroke="url(#lineGradient)" 
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    className="opacity-40"
                  />
                  {/* 数据流粒子动画 - 使用circle模拟沿路径运动比较复杂，这里用简单的CSS动画模拟线条流动 */}
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FDD000" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#8B0000" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <circle r="2" fill="#FDD000">
                    <animateMotion 
                      dur={`${3 + idx * 0.5}s`} 
                      repeatCount="indefinite"
                      path={`M ${window.innerWidth < 768 ? 150 : 300},${window.innerWidth < 768 ? 150 : 250} L ${x*6},${y*5}`} // 简化处理，实际CSS更好控制
                    />
                  </circle>
                </svg>

                {/* 节点本体 */}
                <motion.div 
                  className="absolute flex flex-col items-center justify-center z-10"
                  style={{ left: `${x}%`, top: `${y}%`, x: '-50%', y: '-50%' }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                   <div className={`
                     relative flex items-center justify-center
                     ${hub.type === 'core' ? 'w-10 h-10' : 'w-8 h-8'} 
                     rounded-full bg-black/80 border 
                     ${hub.type === 'core' ? 'border-red-500 text-red-400' : 'border-gold-dark text-gold-light'}
                     shadow-[0_0_15px_rgba(255,0,0,0.3)]
                   `}>
                      {hub.type === 'core' ? <Server size={14} /> : <Wifi size={12} />}
                      <div className={`absolute inset-0 rounded-full border border-current animate-ping opacity-20`} style={{animationDuration: '3s'}}></div>
                   </div>

                   {/* 标签 */}
                   <div className="absolute top-full mt-2 bg-red-950/90 text-gray-200 text-xs px-2 py-0.5 rounded border-l-2 border-gold-main whitespace-nowrap backdrop-blur-sm">
                      {hub.name}
                   </div>
                </motion.div>
              </React.Fragment>
            );
         })}
      </div>

      {/* 角落装饰数据块 */}
      <div className="absolute top-4 left-4 flex flex-col gap-1 opacity-70">
         <div className="text-[10px] text-gray-400">网络状态</div>
         <div className="flex items-center gap-1 text-gold-main text-xs font-mono">
           <Radio size={10} className="animate-pulse"/> 在线监控中
         </div>
      </div>

      <div className="absolute bottom-4 right-4 flex flex-col gap-1 text-right opacity-70">
         <div className="text-[10px] text-gray-400">数据吞吐量</div>
         <div className="text-gold-main text-xs font-mono">
           845 TB/s
         </div>
      </div>

    </div>
  );
};