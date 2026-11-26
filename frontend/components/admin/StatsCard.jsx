import React from 'react';

export default function StatsCard({ title, value, icon: Icon, trend, trendLabel, color = 'indigo' }) {
  const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400',
    green: 'bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400',
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
    yellow: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-950 dark:text-yellow-400',
    red: 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400',
  };

  const badgeColor = colorMap[color] || colorMap.indigo;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{title}</p>
        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
          {trend && (
            <span className={`text-sm font-medium ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {trend}
            </span>
          )}
        </div>
        {trendLabel && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{trendLabel}</p>}
      </div>
      {Icon && (
        <div className={`p-3 rounded-lg ${badgeColor}`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}
