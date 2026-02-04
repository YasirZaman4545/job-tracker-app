import React from 'react';
import Card from '../common/Card';

const StatsCard = ({ title, value, icon, color, trend, delay = 0 }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    red: 'from-red-500 to-red-600',
    yellow: 'from-yellow-500 to-yellow-600',
  };
  
  return (
    <Card 
      className={`relative overflow-hidden animate-fade-in`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Background Gradient */}
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClasses[color]} opacity-10 rounded-full -mr-16 -mt-16`} />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-1">
              {title}
            </p>
            <h3 className="text-4xl font-bold text-slate-800">
              {value}
            </h3>
          </div>
          <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-xl flex items-center justify-center text-white text-2xl shadow-lg`}>
            {icon}
          </div>
        </div>
        
        {trend && (
          <div className="flex items-center space-x-1 text-sm">
            <span className={`font-semibold ${trend.type === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {trend.type === 'up' ? '↑' : '↓'} {trend.value}
            </span>
            <span className="text-slate-500">from last month</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatsCard;
