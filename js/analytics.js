/**
 * ExpenseBook Pro - Analytics Data Aggregator
 */

window.ExpenseAnalytics = {
  // 1. Daily expense chart data (last 7 days individually)
  getDailyExpenses() {
    const txs = window.ExpenseBook.getTransactions();
    const expenses = txs.filter(t => t.type === "expense");
    
    const dates = [];
    const amounts = [];
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      dates.push(d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }));
      
      const daySum = expenses
        .filter(t => t.date === dateStr)
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
      amounts.push(daySum);
    }
    
    return { labels: dates, data: amounts };
  },

  // 2. Weekly expense chart data (last 4 weeks)
  getWeeklyExpenses() {
    const txs = window.ExpenseBook.getTransactions();
    const expenses = txs.filter(t => t.type === "expense");
    
    const labels = ["Week 4 Ago", "Week 3 Ago", "Week 2 Ago", "This Week"];
    const amounts = [0, 0, 0, 0];
    
    const now = new Date();
    
    expenses.forEach(exp => {
      const txDate = new Date(exp.date);
      const diffTime = Math.abs(now - txDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 7) {
        amounts[3] += parseFloat(exp.amount || 0);
      } else if (diffDays <= 14) {
        amounts[2] += parseFloat(exp.amount || 0);
      } else if (diffDays <= 21) {
        amounts[1] += parseFloat(exp.amount || 0);
      } else if (diffDays <= 28) {
        amounts[0] += parseFloat(exp.amount || 0);
      }
    });

    return { labels, data: amounts };
  },

  // 3. Monthly expense chart data (last 6 months)
  getMonthlyExpenses() {
    const txs = window.ExpenseBook.getTransactions();
    const expenses = txs.filter(t => t.type === "expense");
    
    const labels = [];
    const amounts = [];
    
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthLabel = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      labels.push(monthLabel);
      
      const monthSum = expenses.filter(exp => {
        const tDate = new Date(exp.date);
        return tDate.getFullYear() === d.getFullYear() && tDate.getMonth() === d.getMonth();
      }).reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
      
      amounts.push(monthSum);
    }
    
    return { labels, data: amounts };
  },

  // 4. Yearly expense chart data (current year and last 2 years)
  getYearlyExpenses() {
    const txs = window.ExpenseBook.getTransactions();
    const expenses = txs.filter(t => t.type === "expense");
    
    const now = new Date();
    const labels = [];
    const amounts = [];
    
    for (let i = 2; i >= 0; i--) {
      const year = now.getFullYear() - i;
      labels.push(year.toString());
      
      const yearSum = expenses.filter(exp => {
        const tDate = new Date(exp.date);
        return tDate.getFullYear() === year;
      }).reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
      
      amounts.push(yearSum);
    }
    
    return { labels, data: amounts };
  },

  // 5. Income vs Expenses comparing last 6 months
  getIncomeVsExpenses() {
    const txs = window.ExpenseBook.getTransactions();
    const now = new Date();
    
    const labels = [];
    const incomeData = [];
    const expenseData = [];
    
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      labels.push(d.toLocaleDateString('en-US', { month: 'short' }));
      
      const monthIncome = txs.filter(t => {
        const tDate = new Date(t.date);
        return t.type === "income" && tDate.getFullYear() === d.getFullYear() && tDate.getMonth() === d.getMonth();
      }).reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
      
      const monthExpense = txs.filter(t => {
        const tDate = new Date(t.date);
        return t.type === "expense" && tDate.getFullYear() === d.getFullYear() && tDate.getMonth() === d.getMonth();
      }).reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
      
      incomeData.push(monthIncome);
      expenseData.push(monthExpense);
    }
    
    return { labels, income: incomeData, expenses: expenseData };
  },

  // 6. Category wise expenses
  getCategoryExpenses() {
    const txs = window.ExpenseBook.getTransactions();
    const expenses = txs.filter(t => t.type === "expense");
    
    const catMap = {};
    expenses.forEach(exp => {
      catMap[exp.category] = (catMap[exp.category] || 0) + parseFloat(exp.amount || 0);
    });
    
    return {
      labels: Object.keys(catMap),
      data: Object.values(catMap)
    };
  },

  // 7. Savings growth chart (running balance of saved vs goals)
  getSavingsGrowth() {
    const txs = window.ExpenseBook.getTransactions();
    const now = new Date();
    
    const labels = [];
    const growth = [];
    
    let runningSavings = 0;
    
    // Sort transactions by date ascending
    const sortedTxs = [...txs].sort((a,b) => new Date(a.date) - new Date(b.date));
    
    // Map cumulative savings over the last 6 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      labels.push(d.toLocaleDateString('en-US', { month: 'short' }));
      
      // Calculate savings up to this month
      const limitDate = new Date(d.getFullYear(), d.getMonth() + 1, 0); // last day of month
      
      const totalInc = sortedTxs
        .filter(t => t.type === "income" && new Date(t.date) <= limitDate)
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

      const totalExp = sortedTxs
        .filter(t => t.type === "expense" && new Date(t.date) <= limitDate)
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
      
      // Savings = Income - Expenses
      growth.push(Math.max(0, totalInc - totalExp));
    }
    
    return { labels, data: growth };
  }
};
