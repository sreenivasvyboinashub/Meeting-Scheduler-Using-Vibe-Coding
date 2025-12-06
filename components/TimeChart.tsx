import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AgendaItem } from '../types';

interface TimeChartProps {
  items: AgendaItem[];
}

export const TimeChart: React.FC<TimeChartProps> = ({ items }) => {
  const data = items.map(item => ({
    name: item.topic,
    value: item.durationMinutes
  }));

  const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e'];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center h-full min-h-[300px]">
      <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 w-full text-left">Time Distribution</h2>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
              ))}
            </Pie>
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#1e293b', fontSize: '12px', fontWeight: 500 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-4 w-full">
          {data.slice(0, 4).map((entry, index) => (
              <div key={index} className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <span className="truncate text-slate-600">{entry.name}</span>
              </div>
          ))}
          {data.length > 4 && (
              <div className="text-xs text-slate-400 pl-4">+ {data.length - 4} more</div>
          )}
      </div>
    </div>
  );
};