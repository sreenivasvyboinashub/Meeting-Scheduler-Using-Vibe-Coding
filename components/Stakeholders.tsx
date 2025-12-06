import React from 'react';
import { Users } from 'lucide-react';
import { Stakeholder } from '../types';

interface StakeholdersProps {
  stakeholders: Stakeholder[];
}

export const Stakeholders: React.FC<StakeholdersProps> = ({ stakeholders }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-full">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-indigo-50 rounded-lg">
            <Users className="w-5 h-5 text-indigo-600" />
        </div>
        <h2 className="text-lg font-semibold text-slate-800">Stakeholders</h2>
      </div>
      
      {stakeholders.length === 0 ? (
        <p className="text-slate-400 text-sm italic">No specific stakeholders identified.</p>
      ) : (
        <div className="space-y-4">
          {stakeholders.map((person, idx) => (
            <div key={idx} className="flex items-start gap-3 group">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-500 font-medium text-xs group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                {person.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">{person.name}</p>
                <p className="text-xs text-slate-500">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};