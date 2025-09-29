import React, { useState } from 'react';
import { useData } from '../../context/AppContext';
import { type Transaction, TransactionType } from '../../types';
import Card from '../ui/Card';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const AddTransactionForm: React.FC<{onClose: () => void}> = ({onClose}) => {
    const { dispatch } = useData();
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
    const [category, setCategory] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newTransaction: Transaction = {
            id: new Date().toISOString(),
            description,
            amount: parseFloat(amount),
            date,
            type,
            category,
        };
        dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
        onClose();
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-muted mb-1">Mô tả</label>
                <input type="text" value={description} onChange={e => setDescription(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-muted mb-1">Số tiền</label>
                    <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-muted mb-1">Ngày</label>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} required className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-muted mb-1">Loại</label>
                    <select value={type} onChange={e => setType(e.target.value as TransactionType)} className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent">
                        <option value={TransactionType.EXPENSE}>Chi tiêu</option>
                        <option value={TransactionType.INCOME}>Thu nhập</option>
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-muted mb-1">Danh mục</label>
                    <input type="text" value={category} onChange={e => setCategory(e.target.value)} required placeholder="ví dụ: Ăn uống, Đi lại" className="w-full bg-primary border border-border-color rounded-md px-3 py-2 text-white focus:ring-accent focus:border-accent" />
                </div>
            </div>
            <div className="flex justify-end pt-2">
                <Button type="submit">Thêm giao dịch</Button>
            </div>
        </form>
    );
};


const TransactionManager: React.FC = () => {
    const { state } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const formatCurrency = (amount: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount * 25000);

    return (
        <>
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsModalOpen(true)}>Thêm giao dịch</Button>
        </div>
        <Card>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b border-border-color">
                        <tr>
                            <th className="p-4 text-sm font-semibold text-muted">Mô tả</th>
                            <th className="p-4 text-sm font-semibold text-muted">Ngày</th>
                            <th className="p-4 text-sm font-semibold text-muted">Danh mục</th>
                            <th className="p-4 text-sm font-semibold text-muted text-right">Số tiền</th>
                        </tr>
                    </thead>
                    <tbody>
                        {state.transactions.map((t) => (
                            <tr key={t.id} className="border-b border-border-color last:border-b-0 hover:bg-border-color/20">
                                <td className="p-4 font-medium text-white">{t.description}</td>
                                <td className="p-4 text-muted">{new Date(t.date).toLocaleDateString('vi-VN')}</td>
                                <td className="p-4">
                                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-700 text-gray-300">{t.category}</span>
                                </td>
                                <td className={`p-4 font-semibold text-right ${t.type === TransactionType.INCOME ? 'text-success' : 'text-danger'}`}>
                                    {t.type === TransactionType.INCOME ? '+' : '-'} {formatCurrency(t.amount)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Thêm giao dịch mới">
            <AddTransactionForm onClose={() => setIsModalOpen(false)} />
        </Modal>
        </>
    );
}

export default TransactionManager;