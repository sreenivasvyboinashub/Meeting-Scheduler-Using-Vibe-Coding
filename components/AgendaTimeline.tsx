import React from 'react';
import { Clock, User } from 'lucide-react';
import { AgendaItem } from '../types';

interface AgendaTimelineProps {
  items: AgendaItem[];
}

export const AgendaTimeline: React.FC<AgendaTimelineProps> = ({ items }) => {
  let cumulativeTime = 0;

  return (
    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
      {items.map((item, index) => {
        const startTime = cumulativeTime;
        cumulativeTime += item.durationMinutes;
        
        return (
          <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Icon/Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
               <span className="text-xs font-bold text-slate-500">{index + 1}</span>
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <span className="px-2 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full">
                        {item.durationMinutes} min
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                        +{startTime}m
                    </span>
                </div>
                {item.owner && (
                    <div className="flex items-center gap-1 text-xs text-slate-500" title={`Owner: ${item.owner}`}>
                        <User className="w-3 h-3" />
                        <span className="truncate max-w-[80px]">{item.owner}</span>
                    </div>
                )}
              </div>
              <h3 className="font-semibold text-slate-800 mb-1 leading-snug">{item.topic}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
            </div>
          </div>
        );
      })}
      
      {/* Total Time Marker */}
      <div className="relative flex items-center justify-center mt-8">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full shadow-lg z-10">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Total: {cumulativeTime} mins</span>
          </div>
      </div>
    </div>
  );
};