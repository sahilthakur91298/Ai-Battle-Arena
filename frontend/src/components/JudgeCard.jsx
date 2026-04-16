import React from 'react';

const JudgeCard = ({ judge }) => {
  if (!judge) return null;

  return (
    <div className="bg-surface-container-low/50 border border-outline-variant/10 p-8 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>gavel</span>
                <h3 className="font-manrope font-bold text-lg text-on-surface">Judge Recommendation</h3>
            </div>
            <div className="flex space-x-4">
                <div className="text-center w-16">
                    <p className="text-[10px] uppercase font-bold text-outline">Model A</p>
                    <p className="text-xl font-manrope font-extrabold text-primary">{judge.solution_1_score.toFixed(1)}</p>
                </div>
                <div className="text-center w-16">
                    <p className="text-[10px] uppercase font-bold text-outline">Model B</p>
                    <p className="text-xl font-manrope font-extrabold text-on-surface-variant">{judge.solution_2_score.toFixed(1)}</p>
                </div>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-inter text-sm text-on-surface-variant">
            <div>
                <p className="font-semibold text-on-surface mb-2">Why Model A Wins:</p>
                <p className="leading-relaxed">{judge.solution_1_reasoning}</p>
            </div>
            <div>
                <p className="font-semibold text-on-surface mb-2">Model B Critique:</p>
                <p className="leading-relaxed">{judge.solution_2_reasoning}</p>
            </div>
        </div>
    </div>
  );
};

export default JudgeCard;
