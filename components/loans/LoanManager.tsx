import React, { useState } from 'react';
import { useData } from '../../context/AppContext';
import { type Loan, LoanType } from '../../types';
import Card from '../ui/Card';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const AddLoanForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { dispatch } = useData();
  const [person, setPerson] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [type, setType] = useState<LoanType>(LoanType.LENT);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLoan: Loan = {
      id: new Date().toISOString(),
      person,
      totalAmount: parseFloat(totalAmount),
      paidAmount: 0,
      interestRate: parseFloat(interestRate),
      startDate: new Date().toISOString().split('T')[0],
      dueDate,
      type
    };
    dispatch({ type: 'ADD_LOAN', payload: newLoan });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-muted mb-1">Người/Tổ chức</label>
        <input type="text" value={person} onChange={e => setPerson(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-muted mb-1">Tổng số tiền</label>
          <input type="number" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted mb-1">Lãi suất (%)</label>
          <input type="number" value={interestRate} onChange={e => setInterestRate(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
        </div>
      </div>
        <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-muted mb-1">Ngày đáo hạn</label>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted mb-1">Loại khoản vay</label>
          <select value={type} onChange={e => setType(e.target.value as LoanType)} className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent">
            <option value={LoanType.LENT}>Tôi cho vay</option>
            <option value={LoanType.BORROWED}>Tôi đã vay</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end pt-2">
        <Button type="submit">Thêm khoản vay</Button>
      </div>
    </form>
  );
};


const LoanManager: React.FC = () => {
    const { state } = useData();
    const [activeTab, setActiveTab] = useState<LoanType>(LoanType.LENT);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const formatCurrency = (amount: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount * 25000);

    const filteredLoans = state.loans.filter(loan => loan.type === activeTab);

    return (
        <>
        <div className="flex justify-between items-center mb-4">
             <div className="flex border-b border-border-color">
                <button 
                    onClick={() => setActiveTab(LoanType.LENT)}
                    className={`px-4 py-2 text-sm font-medium ${activeTab === LoanType.LENT ? 'border-b-2 border-accent text-accent' : 'text-muted hover:text-white'}`}
                >
                    Khoản cho vay
                </button>
                 <button 
                    onClick={() => setActiveTab(LoanType.BORROWED)}
                    className={`px-4 py-2 text-sm font-medium ${activeTab === LoanType.BORROWED ? 'border-b-2 border-accent text-accent' : 'text-muted hover:text-white'}`}
                >
                    Khoản đã vay
                </button>
            </div>
            <Button onClick={() => setIsModalOpen(true)}>Thêm khoản vay</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLoans.map(loan => {
                const progress = (loan.paidAmount / loan.totalAmount) * 100;
                return (
                    <Card key={loan.id} title={`Đến/Từ: ${loan.person}`}>
                        <div className="space-y-4">
                            <div className="flex justify-between items-baseline">
                                <span className="text-2xl font-bold text-white">{formatCurrency(loan.totalAmount)}</span>
                                <span className={`text-sm font-semibold ${loan.type === LoanType.LENT ? 'text-success' : 'text-danger'}`}>{loan.interestRate}%/năm</span>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs text-muted mb-1">
                                    <span>Đã trả</span>
                                    <span>{progress.toFixed(1)}%</span>
                                </div>
                                <div className="w-full bg-primary rounded-full h-2.5 border border-border-color">
                                    <div className="bg-accent h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                </div>
                                <div className="flex justify-between text-xs text-muted mt-1">
                                    <span>{formatCurrency(loan.paidAmount)}</span>
                                    <span>{formatCurrency(loan.totalAmount)}</span>
                                </div>
                            </div>
                             <div className="text-xs text-muted">
                                Hạn chót: {new Date(loan.dueDate).toLocaleDateString('vi-VN')}
                            </div>
                        </div>
                    </Card>
                )
            })}
        </div>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Thêm bản ghi khoản vay mới">
            <AddLoanForm onClose={() => setIsModalOpen(false)} />
        </Modal>
        </>
    );
};

export default LoanManager;