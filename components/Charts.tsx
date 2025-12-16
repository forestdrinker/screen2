import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie, Legend, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, LabelList
} from 'recharts';
import { ChartDataPoint, RegionData } from '../types';

interface ChartProps {
  data: any[];
}

const PIE_COLORS = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5'];

export const MarketTrendChart: React.FC<ChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FDD000" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#FDD000" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorValue2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#D32F2F" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#D32F2F" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
        <XAxis dataKey="name" stroke="#999" tick={{fontSize: 10}} />
        <YAxis stroke="#999" tick={{fontSize: 10}} />
        <Tooltip 
          contentStyle={{ backgroundColor: 'rgba(20,0,0,0.9)', borderColor: '#FDD000', color: '#fff' }}
          itemStyle={{ color: '#fff' }}
        />
        <Legend />
        <Area type="monotone" dataKey="value" name="市场规模 (百万元)" stroke="#FDD000" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
        <Area type="monotone" dataKey="value2" name="投资额 (百万元)" stroke="#D32F2F" strokeWidth={2} fillOpacity={1} fill="url(#colorValue2)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export const RegionalBarChart: React.FC<{ data: RegionData[] }> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart layout="vertical" data={data} margin={{ top: 5, right: 40, left: 10, bottom: 5 }}>
        <defs>
          <linearGradient id="barGradientGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="100%" stopColor="#FDD000" />
          </linearGradient>
          <linearGradient id="barGradientRed" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4a0404" />
            <stop offset="100%" stopColor="#D32F2F" />
          </linearGradient>
        </defs>
        <XAxis type="number" hide />
        <YAxis dataKey="name" type="category" stroke="#ddd" width={40} tick={{fontSize: 11, fill: '#ccc'}} />
        <Tooltip 
           cursor={{fill: 'rgba(255,255,255,0.05)'}}
           contentStyle={{ backgroundColor: '#2d0a0a', borderColor: '#FDD000', color: '#fff' }}
        />
        <Bar dataKey="value" name="热度指数" radius={[0, 4, 4, 0]} barSize={18}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={index < 3 ? 'url(#barGradientGold)' : 'url(#barGradientRed)'} />
          ))}
          <LabelList dataKey="value" position="right" fill="#fff" fontSize={10} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export const DemographicsPieChart: React.FC<ChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={70}
          paddingAngle={2}
          dataKey="value"
          stroke="none"
          labelLine={{ stroke: '#FDD000', strokeWidth: 1 }}
          label={({ name, percent }) => {
             return `${name} ${(percent * 100).toFixed(0)}%`;
          }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#FDD000' }} />
        <Legend verticalAlign="bottom" height={36} iconSize={8} wrapperStyle={{ fontSize: '10px' }}/>
      </PieChart>
    </ResponsiveContainer>
  );
};

export const TechRadarChart: React.FC<ChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
        <PolarGrid stroke="#444" />
        <PolarAngleAxis dataKey="name" tick={{ fill: '#FDD000', fontSize: 10 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#666" tick={false} axisLine={false} />
        <Radar
          name="2025 现状"
          dataKey="value"
          stroke="#D32F2F"
          strokeWidth={2}
          fill="#D32F2F"
          fillOpacity={0.3}
        />
        <Radar
          name="2031 目标"
          dataKey="value2"
          stroke="#FDD000"
          strokeWidth={2}
          fill="#FDD000"
          fillOpacity={0.1}
        />
        <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#FDD000' }} />
        <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
      </RadarChart>
    </ResponsiveContainer>
  );
};