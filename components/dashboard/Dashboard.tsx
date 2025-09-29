import React, { useMemo } from 'react';
import { useData } from '../../context/AppContext';
import Card from '../ui/Card';
import { TransactionType } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, Sector } from 'recharts';

const SummaryCard: React.FC<{ title: string; value: string; description: string; }> = ({ title, value, description }) => (
  <Card>
    <p className="text-muted text-sm font-medium">{title}</p>
    <p className="text-3xl font-bold text-white mt-1">{value}</p>
    <p className="text-muted text-xs mt-2">{description}</p>
  </Card>
);

const renderActiveShape = (props: any) => {
    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';

  return (
    <g>
      <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill} className="font-bold text-lg">
        {payload.name}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 6}
        outerRadius={outerRadius + 10}
        fill={fill}
      />
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
      <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#fff">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value * 25000)}</text>
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill="#999">
        {`(Tỷ lệ ${(percent * 100).toFixed(2)}%)`}
      </text>
    </g>
  );
};


const Dashboard: React.FC = () => {
  const { state } = useData();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const { transactions, savings } = state;

  const summary = useMemo(() => {
    const totalIncome = transactions.filter(t => t.type === TransactionType.INCOME).reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === TransactionType.EXPENSE).reduce((acc, t) => acc + t.amount, 0);
    const netWorth = totalIncome - totalExpense; // Simplified
    const totalSavings = savings.reduce((acc, s) => acc + s.currentAmount, 0);
    return { totalIncome, totalExpense, netWorth, totalSavings };
  }, [transactions, savings]);
  
  const formatCurrency = (amount: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount * 25000); // Approximate conversion

  const monthlyData = useMemo(() => {
      const data: {[key: string]: {income: number, expense: number}} = {};
      transactions.forEach(t => {
          const month = `Thg ${new Date(t.date).getMonth() + 1}`;
          if (!data[month]) data[month] = { income: 0, expense: 0 };
          if (t.type === TransactionType.INCOME) data[month].income += t.amount;
          else data[month].expense += t.amount;
      });
      return Object.keys(data).map(month => ({ name: month, income: data[month].income, expense: data[month].expense })).reverse();
  }, [transactions]);
  
  const expenseByCategory = useMemo(() => {
      const data: {[key: string]: number} = {};
      transactions.filter(t => t.type === TransactionType.EXPENSE).forEach(t => {
          if (!data[t.category]) data[t.category] = 0;
          data[t.category] += t.amount;
      });
      return Object.keys(data).map(category => ({ name: category, value: data[category] }));
  }, [transactions]);
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];
  
  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard title="Tổng thu nhập" value={formatCurrency(summary.totalIncome)} description="Thu nhập từ trước đến nay" />
        <SummaryCard title="Tổng chi tiêu" value={formatCurrency(summary.totalExpense)} description="Chi tiêu từ trước đến nay" />
        <SummaryCard title="Giá trị ròng" value={formatCurrency(summary.netWorth)} description="Thu nhập - Chi tiêu" />
        <SummaryCard title="Tổng tiết kiệm" value={formatCurrency(summary.totalSavings)} description="Trên tất cả các tài khoản" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Tổng quan hàng tháng">
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                    <XAxis dataKey="name" stroke="#8B949E" />
                    <YAxis stroke="#8B949E" tickFormatter={(value) => new Intl.NumberFormat('vi-VN', {notation: 'compact', compactDisplay: 'short'}).format(value * 25000)} />
                    <Tooltip contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D' }} formatter={(value: number) => formatCurrency(value)} />
                    <Legend />
                    <Bar dataKey="income" fill="#3FB950" name="Thu nhập" />
                    <Bar dataKey="expense" fill="#F85149" name="Chi tiêu" />
                </BarChart>
            </ResponsiveContainer>
        </Card>
         <Card title="Chi tiêu theo danh mục">
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie 
                        activeIndex={activeIndex}
                        activeShape={renderActiveShape}
                        data={expenseByCategory} 
                        cx="50%" 
                        cy="50%" 
                        innerRadius={60}
                        outerRadius={80} 
                        fill="#8884d8"
                        dataKey="value"
                        onMouseEnter={onPieEnter}
                    >
                        {expenseByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
        </Card>
      </div>

      <Card title="Giao dịch gần đây">
        <div className="flow-root">
          <ul role="list" className="-my-4 divide-y divide-border-color">
            {transactions.slice(0, 5).map((transaction) => (
              <li key={transaction.id} className="flex items-center py-4">
                <div className={`p-3 rounded-full ${transaction.type === TransactionType.INCOME ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                  {transaction.type === TransactionType.INCOME ? 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg> :
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" /></svg>
                  }
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-white truncate">{transaction.description}</p>
                  <p className="text-sm text-muted truncate">{transaction.category}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${transaction.type === TransactionType.INCOME ? 'text-success' : 'text-danger'}`}>
                    {transaction.type === TransactionType.INCOME ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-xs text-muted">{new Date(transaction.date).toLocaleDateString('vi-VN')}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Card>

    </div>
  );
};

export default Dashboard;