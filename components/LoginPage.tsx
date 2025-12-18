
import React from 'react';
import { USERS } from '../constants';

interface LoginPageProps {
  onLogin: (id: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-2">欢迎登录</h1>
        <p className="text-slate-500 text-center mb-8">请选择您的姓名进入系统</p>
        
        <div className="grid grid-cols-2 gap-4">
          {USERS.map((user) => (
            <button
              key={user.id}
              onClick={() => onLogin(user.id)}
              className="px-4 py-3 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 rounded-xl transition-all duration-200 text-slate-700 font-medium text-center shadow-sm hover:shadow-md"
            >
              {user.name}
            </button>
          ))}
        </div>
        
        <div className="mt-8 text-center text-xs text-slate-400">
          <p>2025年度个人总结汇总表</p>
          <p className="mt-1 italic">"祝愿你们把×变√，对的变×，？的变成自己心中的样子"</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
