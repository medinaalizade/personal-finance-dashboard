import React, {useState, useEffect} from 'react'
import Header from './components/Header'
import Balance from './components/Balance'
import TransactionList from './components/TransactionList'
import AddTransaction from './components/AddTransaction'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [
    {id: 1, text: 'Flower', amount: -20},
    {id: 2, text: 'Salary', amount: 300},
    {id: 3, text: 'Book', amount:-10}
  ]
  });

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  }

  const deleteTransaction = (id) => {
        setTransactions(transactions.filter(transaction => transaction.id !== id));
    }

  useEffect(() => {
    const savedTransactions = JSON.parse(localStorage.getItem('transactions'));
    if (savedTransactions) {
      setTransactions(savedTransactions);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className="container">
      <Header />
      <div className="dashboard-layout">
        <Balance transactions={transactions} />
        <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        <AddTransaction onAdd={addTransaction} />
      </div>
    </div>
  )
}

export default App