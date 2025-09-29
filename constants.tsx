import React from 'react';
import { type AppState, LoanType, TransactionType } from './types';

function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
    </svg>
  );
}

function PiggyBankIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  );
}

function HandshakeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20l4-4-4-4m-7 8l-4-4 4-4m-1 8v-2a3 3 0 013-3h2a3 3 0 013 3v2m-6 0h6" />
    </svg>
  );
}

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Bảng điều khiển', icon: <HomeIcon /> },
  { id: 'transactions', label: 'Giao dịch', icon: <ListIcon /> },
  { id: 'savings', label: 'Tiết kiệm', icon: <PiggyBankIcon /> },
  { id: 'loans', label: 'Các khoản vay', icon: <HandshakeIcon /> },
];

export const INITIAL_STATE: AppState = {
  transactions: [
    { id: 't1', date: '2024-07-20', description: 'Lương tháng 7', amount: 5000, type: TransactionType.INCOME, category: 'Công việc' },
    { id: 't2', date: '2024-07-20', description: 'Đi chợ', amount: 150.75, type: TransactionType.EXPENSE, category: 'Ăn uống' },
    { id: 't3', date: '2024-07-19', description: 'Phí Netflix', amount: 15.99, type: TransactionType.EXPENSE, category: 'Giải trí' },
    { id: 't4', date: '2024-07-18', description: 'Đổ xăng', amount: 60, type: TransactionType.EXPENSE, category: 'Đi lại' },
    { id: 't5', date: '2024-07-17', description: 'Ăn tối với bạn bè', amount: 85.50, type: TransactionType.EXPENSE, category: 'Xã hội' },
    { id: 't6', date: '2024-06-25', description: 'Dự án tự do', amount: 800, type: TransactionType.INCOME, category: 'Công việc' },
    { id: 't7', date: '2024-06-22', description: 'Bàn phím mới', amount: 120, type: TransactionType.EXPENSE, category: 'Mua sắm' },
  ],
  loans: [
    { id: 'l1', person: 'John Doe', totalAmount: 1000, paidAmount: 250, interestRate: 5, startDate: '2024-05-01', dueDate: '2025-05-01', type: LoanType.LENT },
    { id: 'l2', person: 'Ngân hàng Example', totalAmount: 25000, paidAmount: 5000, interestRate: 3.5, startDate: '2023-01-15', dueDate: '2028-01-15', type: LoanType.BORROWED },
  ],
  savings: [
    { id: 's1', name: 'Du lịch Nhật Bản', currentAmount: 3500, goalAmount: 8000, targetDate: '2025-06-01' },
    { id: 's2', name: 'Quỹ mua xe mới', currentAmount: 12000, goalAmount: 20000, targetDate: '2025-12-01' },
    { id: 's3', name: 'Quỹ khẩn cấp', currentAmount: 9500, goalAmount: 10000, targetDate: '2024-12-31' },
  ]
};

export function GithubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  );
}