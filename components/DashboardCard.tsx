import React from 'react';

interface DashboardCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ title, children, className = '', icon }) => {
  return (
    <div className={`glass-panel rounded-xl p-4 flex flex-col h-full relative overflow-hidden ${className}`}>
      {/* Decorative Corner Accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold-main opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold-main opacity-50"></div>
      
      <div className="flex items-center gap-2 mb-4 border-b border-red-800 pb-2">
        {icon && <span className="text-gold-main">{icon}</span>}
        <h3 className="text-lg font-bold text-gold-light uppercase tracking-wider">{title}</h3>
      </div>
      <div className="flex-1 min-h-0 relative">
        {children}
      </div>
    </div>
  );
};