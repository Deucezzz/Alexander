
import React from 'react';
import { UserData } from '../types';
import { USERS } from '../constants';

interface StatusPageProps {
  allData: Record<string, UserData>;
}

const StatusPage: React.FC<StatusPageProps> = ({ allData }) => {
  const completedUsers = USERS.filter(user => allData[user.id].isCompleted);
  const remainingUsers = USERS.filter(user => !allData[user.id].isCompleted);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-800">评估完成情况</h2>
        <p className="text-slate-500">看看还有哪些兄弟没干活？</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-500/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-red-600 flex items-center">
              <span className="mr-2">未完成</span>
              <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-sm">{remainingUsers.length}</span>
            </h3>
          </div>
          {remainingUsers.length === 0 ? (
            <p className="text-slate-400 italic py-8 text-center">所有人都已完成评价！</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {remainingUsers.map(user => (
                <div key={user.id} className="bg-red-50 text-red-700 px-4 py-3 rounded-xl font-medium text-center border border-red-100 flex flex-col items-center">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mb-1 text-red-500">
                    {user.name.charAt(0)}
                  </div>
                  {user.name}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-500/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-green-600 flex items-center">
              <span className="mr-2">已完成</span>
              <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-sm">{completedUsers.length}</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {completedUsers.map(user => (
              <div key={user.id} className="bg-green-50 text-green-700 px-4 py-3 rounded-xl font-medium text-center border border-green-100 flex flex-col items-center">
                 <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-1 text-green-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                {user.name}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 text-center">
        <p className="text-indigo-700 font-medium">统计数据将在所有人提交后更加具有参考价值。</p>
      </div>
    </div>
  );
};

export default StatusPage;
