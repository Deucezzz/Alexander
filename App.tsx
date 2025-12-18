
import React, { useState, useEffect, useMemo } from 'react';
import { Page, UserData, Assessment, Rating } from './types';
import { USERS, EMPTY_ASSESSMENT } from './constants';
import LoginPage from './components/LoginPage';
import PeerAssessment from './components/PeerAssessment';
import SelfAssessment from './components/SelfAssessment';
import StatusPage from './components/StatusPage';
import SummaryPage from './components/SummaryPage';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LOGIN);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  
  // Storage for all user assessments
  // Structure: { [userId]: UserData }
  const [allData, setAllData] = useState<Record<string, UserData>>(() => {
    const saved = localStorage.getItem('assessment_data_2025');
    if (saved) return JSON.parse(saved);
    
    // Initialize empty data for all users
    const initial: Record<string, UserData> = {};
    USERS.forEach(user => {
      initial[user.id] = {
        selfAssessment: { ...EMPTY_ASSESSMENT },
        peerAssessments: {},
        isCompleted: false
      };
    });
    return initial;
  });

  useEffect(() => {
    localStorage.setItem('assessment_data_2025', JSON.stringify(allData));
  }, [allData]);

  const currentUser = useMemo(() => USERS.find(u => u.id === currentUserId), [currentUserId]);

  const handleLogin = (id: string) => {
    setCurrentUserId(id);
    setCurrentPage(Page.PEER_ASSESSMENT);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setCurrentPage(Page.LOGIN);
  };

  const updatePeerAssessment = (targetId: string, assessment: Assessment) => {
    if (!currentUserId) return;
    setAllData(prev => ({
      ...prev,
      [currentUserId]: {
        ...prev[currentUserId],
        peerAssessments: {
          ...prev[currentUserId].peerAssessments,
          [targetId]: assessment
        }
      }
    }));
  };

  const updateSelfAssessment = (assessment: Assessment) => {
    if (!currentUserId) return;
    setAllData(prev => ({
      ...prev,
      [currentUserId]: {
        ...prev[currentUserId],
        selfAssessment: assessment,
        isCompleted: true // Mark as completed when self-assessment is done
      }
    }));
  };

  const renderPage = () => {
    if (!currentUserId && currentPage !== Page.LOGIN) {
      setCurrentPage(Page.LOGIN);
      return <LoginPage onLogin={handleLogin} />;
    }

    switch (currentPage) {
      case Page.LOGIN:
        return <LoginPage onLogin={handleLogin} />;
      case Page.PEER_ASSESSMENT:
        return (
          <PeerAssessment 
            currentUserId={currentUserId!} 
            assessments={allData[currentUserId!].peerAssessments}
            onUpdate={updatePeerAssessment}
            onNext={() => setCurrentPage(Page.SELF_ASSESSMENT)}
          />
        );
      case Page.SELF_ASSESSMENT:
        return (
          <SelfAssessment 
            initialAssessment={allData[currentUserId!].selfAssessment}
            onUpdate={updateSelfAssessment}
            onFinish={() => setCurrentPage(Page.COMPLETION_STATUS)}
          />
        );
      case Page.COMPLETION_STATUS:
        return <StatusPage allData={allData} />;
      case Page.SUMMARY:
        return <SummaryPage allData={allData} />;
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {currentUserId && (
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          userName={currentUser?.name || ''} 
          onLogout={handleLogout}
        />
      )}
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        {renderPage()}
      </main>
      <footer className="bg-white border-t py-4 text-center text-slate-400 text-sm">
        © 2025 年度个人总结汇总表评估系统
      </footer>
    </div>
  );
};

export default App;
