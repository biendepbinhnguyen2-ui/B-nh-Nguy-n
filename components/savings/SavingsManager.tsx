import React, { useState } from 'react';
import { useData } from '../../context/AppContext';
import { type SavingAccount } from '../../types';
import Card from '../ui/Card';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const AddSavingForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { dispatch } = useData();
  const [name, setName] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSaving: SavingAccount = {
      id: new Date().toISOString(),
      name,
      goalAmount: parseFloat(goalAmount),
      currentAmount: 0,
      targetDate
    };
    dispatch({ type: 'ADD_SAVING', payload: newSaving });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-muted mb-1">Tên mục tiêu</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-muted mb-1">Số tiền mục tiêu</label>
          <input type="number" value={goalAmount} onChange={e => setGoalAmount(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-muted mb-1">Ngày mục tiêu</label>
          <input type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
        </div>
      </div>
      <div className="flex justify-end pt-2">
        <Button type="submit">Tạo mục tiêu</Button>
      </div>
    </form>
  );
};


const SavingsManager: React.FC = () => {
    const { state } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const formatCurrency = (amount: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount * 25000);

    return (
        <>
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsModalOpen(true)}>Thêm mục tiêu tiết kiệm</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.savings.map(saving => {
                const progress = (saving.currentAmount / saving.goalAmount) * 100;
                return (
                    <Card key={saving.id} title={saving.name}>
                        <div className="space-y-4">
                            <div className="flex justify-between items-baseline">
                                <span className="text-2xl font-bold text-white">{formatCurrency(saving.currentAmount)}</span>
                                <span className="text-sm text-muted">trên {formatCurrency(saving.goalAmount)}</span>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs text-muted mb-1">
                                    <span>Tiến độ</span>
                                    <span>{progress.toFixed(1)}%</span>
                                </div>
                                <div className="w-full bg-primary rounded-full h-2.5 border border-border-color">
                                    <div className="bg-accent h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                </div>
                            </div>
                             <div className="text-xs text-muted">
                                Mục tiêu: {new Date(saving.targetDate).toLocaleDateString('vi-VN')}
                            </div>
                        </div>
                    </Card>
                )
            })}
        </div>
         <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Thêm mục tiêu tiết kiệm mới">
            <AddSavingForm onClose={() => setIsModalOpen(false)} />
        </Modal>
        </>
    );
};

export default SavingsManager;