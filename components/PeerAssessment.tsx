
import React, { useState } from 'react';
import { USERS, EMPTY_ASSESSMENT } from '../constants';
import { Assessment, Rating, CATEGORIES, CategoryId } from '../types';

interface PeerAssessmentProps {
  currentUserId: string;
  assessments: Record<string, Assessment>;
  onUpdate: (targetId: string, assessment: Assessment) => void;
  onNext: () => void;
}

const PeerAssessment: React.FC<PeerAssessmentProps> = ({ currentUserId, assessments, onUpdate, onNext }) => {
  const targets = USERS.filter(user => user.id !== currentUserId);
  const [selectedTargetId, setSelectedTargetId] = useState<string>(targets[0]?.id || '');

  const currentAssessment = assessments[selectedTargetId] || { ...EMPTY_ASSESSMENT };

  const handleRatingChange = (catId: CategoryId, rating: Rating) => {
    onUpdate(selectedTargetId, {
      ...currentAssessment,
      [catId]: rating
    });
  };

  const isCompleted = (assessment: Assessment) => {
    return Object.values(assessment).every(v => v !== null);
  };

  const completedCount = targets.filter(t => isCompleted(assessments[t.id] || EMPTY_ASSESSMENT)).length;

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-2">给他人评级</h2>
        <p className="text-slate-500 text-sm">请对除您以外的其他成员在六个维度上进行 A/B/C 评级 (A最高, C最低)</p>
        <div className="mt-4 flex items-center space-x-2">
          <div className="flex-grow bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-500 h-full transition-all duration-500" 
              style={{ width: `${(completedCount / targets.length) * 100}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-slate-600">{completedCount}/{targets.length} 已评价</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Left sidebar: Target List */}
        <div className="md:col-span-1 space-y-2 bg-white p-3 rounded-2xl shadow-sm border border-slate-100 h-fit">
          {targets.map(user => {
            const completed = isCompleted(assessments[user.id] || EMPTY_ASSESSMENT);
            return (
              <button
                key={user.id}
                onClick={() => setSelectedTargetId(user.id)}
                className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-all flex justify-between items-center ${
                  selectedTargetId === user.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{user.name}</span>
                {completed && (
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${selectedTargetId === user.id ? 'text-white' : 'text-green-500'}`} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        {/* Main: Rating Panel */}
        <div className="md:col-span-3 space-y-4">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
              正在评价: <span className="ml-2 text-indigo-600 underline decoration-indigo-300 decoration-2 underline-offset-4">{USERS.find(u => u.id === selectedTargetId)?.name}</span>
            </h3>

            <div className="space-y-8">
              {CATEGORIES.map(cat => (
                <div key={cat.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-semibold text-slate-700 w-24 text-lg">{cat.name}</span>
                  <div className="flex space-x-2 sm:space-x-4">
                    {(['A', 'B', 'C'] as Rating[]).map(r => (
                      <button
                        key={r}
                        onClick={() => handleRatingChange(cat.id, r)}
                        className={`w-12 h-12 sm:w-16 sm:h-12 flex items-center justify-center rounded-xl font-bold transition-all ${
                          currentAssessment[cat.id] === r
                            ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 shadow-lg scale-105'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={onNext}
              className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all ${
                completedCount === targets.length
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-slate-400 cursor-not-allowed'
              }`}
            >
              进入自我评估
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeerAssessment;
