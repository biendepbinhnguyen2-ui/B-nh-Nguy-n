import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/dashboard/Dashboard';
import SavingsManager from './components/savings/SavingsManager';
import LoanManager from './components/loans/LoanManager';
import TransactionManager from './components/transactions/TransactionManager';
import { type View } from './types';
import { GithubIcon } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'savings':
        return <SavingsManager />;
      case 'loans':
        return <LoanManager />;
      case 'transactions':
        return <TransactionManager />;
      default:
        return <Dashboard />;
    }
  };

  const viewTitles: Record<View, string> = {
    dashboard: 'Bảng điều khiển',
    transactions: 'Giao dịch',
    savings: 'Tiết kiệm',
    loans: 'Các khoản vay',
  };

  return (
    <div className="flex h-screen bg-primary font-sans">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-100 capitalize">{viewTitles[currentView]}</h1>
          <a href="https://github.com/gemini-ui-apps" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent transition-colors">
            <GithubIcon />
          </a>
        </header>
        {renderView()}
      </main>
    </div>
  );
};

export default App;