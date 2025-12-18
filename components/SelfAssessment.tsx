
import React, { useState } from 'react';
import { Assessment, Rating, CATEGORIES, CategoryId } from '../types';

interface SelfAssessmentProps {
  initialAssessment: Assessment;
  onUpdate: (assessment: Assessment) => void;
  onFinish: () => void;
}

const SelfAssessment: React.FC<SelfAssessmentProps> = ({ initialAssessment, onUpdate, onFinish }) => {
  const [assessment, setAssessment] = useState<Assessment>(initialAssessment);

  const handleRatingChange = (catId: CategoryId, rating: Rating) => {
    const updated = { ...assessment, [catId]: rating };
    setAssessment(updated);
  };

  const handleFinish = () => {
    onUpdate(assessment);
    onFinish();
  };

  const isComplete = Object.values(assessment).every(v => v !== null);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-indigo-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">自我评级</h2>
        <p className="text-slate-500 mb-8">请对自己过去一年的表现进行真实的评估。每一个选择都是对自己的一份诚实。</p>

        <div className="space-y-10">
          {CATEGORIES.map(cat => (
            <div key={cat.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-bold text-slate-700 text-xl">{cat.name}</span>
                <p className="text-xs text-slate-400 mt-1">
                  {cat.id === 'smoke' && '吸烟频率与自控'}
                  {cat.id === 'drink' && '饮酒量与社交饮酒'}
                  {cat.id === 'lust' && '男女关系与自律'}
                  {cat.id === 'game' && '游戏时长与投入度'}
                  {cat.id === 'sport' && '运动频率与体能'}
                  {cat.id === 'study' && '知识获取与专注力'}
                </p>
              </div>
              <div className="flex space-x-3">
                {(['A', 'B', 'C'] as Rating[]).map(r => (
                  <button
                    key={r}
                    onClick={() => handleRatingChange(cat.id, r)}
                    className={`w-16 h-14 flex items-center justify-center rounded-2xl font-black text-lg transition-all ${
                      assessment[cat.id] === r
                        ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 shadow-xl scale-110'
                        : 'bg-slate-50 text-slate-400 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={handleFinish}
            disabled={!isComplete}
            className={`px-12 py-4 rounded-2xl font-bold text-lg text-white shadow-2xl transition-all ${
              isComplete
                ? 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1'
                : 'bg-slate-300 cursor-not-allowed shadow-none'
            }`}
          >
            完成并查看提交状态
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelfAssessment;
