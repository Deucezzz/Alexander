
import React from 'react';
import { UserData, CATEGORIES, Rating, CategoryId } from '../types';
import { USERS } from '../constants';

interface SummaryPageProps {
  allData: Record<string, UserData>;
}

const SummaryPage: React.FC<SummaryPageProps> = ({ allData }) => {
  // Helper to find most frequent rating
  const getConsensusRating = (userId: string, catId: CategoryId): Rating => {
    const ratings: Rating[] = [];
    USERS.forEach(user => {
      const rating = allData[user.id].peerAssessments[userId]?.[catId];
      if (rating) ratings.push(rating);
    });

    if (ratings.length === 0) return null;

    const counts: Record<string, number> = { A: 0, B: 0, C: 0 };
    ratings.forEach(r => { if (r) counts[r]++; });

    let maxCount = -1;
    let mode: Rating = null;
    (['A', 'B', 'C'] as Rating[]).forEach(r => {
      if (r && counts[r] > maxCount) {
        maxCount = counts[r];
        mode = r;
      }
    });
    return mode;
  };

  const getRatingColor = (rating: Rating) => {
    switch (rating) {
      case 'A': return 'text-green-600 bg-green-50 border-green-200';
      case 'B': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'C': return 'text-rose-600 bg-rose-50 border-rose-200';
      default: return 'text-slate-300 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-3xl font-bold text-slate-800">2025年度汇总汇总表</h2>
        <p className="text-slate-500">群体智慧与自我认知的交响乐</p>
      </div>

      <div className="overflow-x-auto rounded-3xl shadow-xl border border-slate-200 bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-800 text-white uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-bold sticky left-0 z-10 bg-slate-800">姓名 / 习惯</th>
              {CATEGORIES.map(cat => (
                <th key={cat.id} className="px-6 py-4 font-bold text-center border-l border-slate-700">{cat.name}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {USERS.map(user => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-700 sticky left-0 z-10 bg-white border-r">
                  <div className="flex flex-col">
                    <span>{user.name}</span>
                    <div className="flex flex-col text-[10px] text-slate-400 mt-2 space-y-1">
                      <span className="flex items-center">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full mr-1"></span> 众人评
                      </span>
                      <span className="flex items-center">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1"></span> 自我评
                      </span>
                    </div>
                  </div>
                </td>
                {CATEGORIES.map(cat => {
                  const consensus = getConsensusRating(user.id, cat.id);
                  const self = allData[user.id].selfAssessment[cat.id];
                  return (
                    <td key={cat.id} className="px-6 py-4 border-l">
                      <div className="flex flex-col items-center justify-center space-y-2">
                        {/* Peer Consensus */}
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 font-black text-lg ${getRatingColor(consensus)}`}>
                          {consensus || '?'}
                        </div>
                        {/* Self Assessment */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border font-bold text-sm ${getRatingColor(self)}`}>
                          {self || '?'}
                        </div>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h4 className="font-bold text-slate-700 mb-4">图例说明：</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border-2 border-indigo-200 flex items-center justify-center font-bold text-indigo-600">A</div>
            <span className="text-slate-600">上方方框代表：众人对该成员评价最多的等级</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-600">A</div>
            <span className="text-slate-600">下方圆圈代表：成员自己的评价等级</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryPage;
