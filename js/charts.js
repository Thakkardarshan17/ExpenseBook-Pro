/**
 * ExpenseBook Pro - Chart.js Visualizer
 */

window.activeCharts = {};

document.addEventListener("DOMContentLoaded", () => {
  // If we are on the analytics page, render all 7 charts
  if (document.getElementById("chart-daily")) {
    renderAllCharts();
    
    // Listen for theme toggle to rebuild charts with appropriate grid lines
    window.addEventListener("eb_theme_changed", renderAllCharts);
  }
});

function getThemeColors() {
  const isDark = document.documentElement.classList.contains("dark");
  return {
    text: isDark ? "#cbd5e1" : "#475569",
    grid: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.05)",
    primary: "#4f46e5",
    primaryLight: "rgba(79, 70, 229, 0.2)",
    success: isDark ? "#22c55e" : "#16a34a",
    successLight: isDark ? "rgba(34, 197, 94, 0.2)" : "rgba(22, 163, 74, 0.2)",
    danger: isDark ? "#ef4444" : "#dc2626",
    dangerLight: isDark ? "rgba(239, 68, 68, 0.2)" : "rgba(220, 38, 38, 0.2)",
    warning: isDark ? "#f59e0b" : "#d97706",
    info: isDark ? "#06b6d4" : "#0891b2",
    chartBg: isDark ? "rgba(20, 27, 43, 0.9)" : "rgba(255, 255, 255, 0.95)",
    border: isDark ? "rgba(255, 255, 255, 0.18)" : "rgba(148, 163, 184, 0.4)"
  };
}

function destroyChart(name) {
  if (window.activeCharts[name]) {
    window.activeCharts[name].destroy();
    delete window.activeCharts[name];
  }
}

function renderAllCharts() {
  const colors = getThemeColors();
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: colors.text,
          font: { family: "Outfit, Inter", size: 11 }
        }
      }
    },
    scales: {
      x: {
        grid: { color: colors.grid },
        ticks: { color: colors.text, font: { family: "Outfit, Inter", size: 10 } }
      },
      y: {
        grid: { color: colors.grid },
        ticks: { color: colors.text, font: { family: "Outfit, Inter", size: 10 } }
      }
    }
  };

  // --- CHART 1: DAILY EXPENSES ---
  const dailyData = window.ExpenseAnalytics.getDailyExpenses();
  destroyChart("daily");
  const ctxDaily = document.getElementById("chart-daily").getContext("2d");
  const gradDaily = ctxDaily.createLinearGradient(0, 0, 0, 200);
  gradDaily.addColorStop(0, colors.dangerLight);
  gradDaily.addColorStop(1, "transparent");

  window.activeCharts["daily"] = new Chart(ctxDaily, {
    type: "line",
    data: {
      labels: dailyData.labels,
      datasets: [{
        label: "Daily Spend",
        data: dailyData.data,
        borderColor: colors.danger,
        backgroundColor: gradDaily,
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: colors.danger,
        pointHoverRadius: 6
      }]
    },
    options: options
  });

  // --- CHART 2: WEEKLY EXPENSES ---
  const weeklyData = window.ExpenseAnalytics.getWeeklyExpenses();
  destroyChart("weekly");
  const ctxWeekly = document.getElementById("chart-weekly").getContext("2d");
  window.activeCharts["weekly"] = new Chart(ctxWeekly, {
    type: "bar",
    data: {
      labels: weeklyData.labels,
      datasets: [{
        label: "Weekly Spend",
        data: weeklyData.data,
        backgroundColor: colors.primary,
        borderRadius: 6,
        maxBarThickness: 30
      }]
    },
    options: options
  });

  // --- CHART 3: MONTHLY EXPENSES ---
  const monthlyData = window.ExpenseAnalytics.getMonthlyExpenses();
  destroyChart("monthly");
  const ctxMonthly = document.getElementById("chart-monthly").getContext("2d");
  window.activeCharts["monthly"] = new Chart(ctxMonthly, {
    type: "bar",
    data: {
      labels: monthlyData.labels,
      datasets: [{
        label: "Monthly Spend",
        data: monthlyData.data,
        backgroundColor: colors.info,
        borderRadius: 6,
        maxBarThickness: 30
      }]
    },
    options: options
  });

  // --- CHART 4: YEARLY EXPENSES ---
  const yearlyData = window.ExpenseAnalytics.getYearlyExpenses();
  destroyChart("yearly");
  const ctxYearly = document.getElementById("chart-yearly").getContext("2d");
  window.activeCharts["yearly"] = new Chart(ctxYearly, {
    type: "bar",
    data: {
      labels: yearlyData.labels,
      datasets: [{
        label: "Yearly Spend",
        data: yearlyData.data,
        backgroundColor: colors.warning,
        borderRadius: 6,
        maxBarThickness: 40
      }]
    },
    options: options
  });

  // --- CHART 5: INCOME VS EXPENSES ---
  const incExpData = window.ExpenseAnalytics.getIncomeVsExpenses();
  destroyChart("incVsExp");
  const ctxIncExp = document.getElementById("chart-inc-exp").getContext("2d");
  window.activeCharts["incVsExp"] = new Chart(ctxIncExp, {
    type: "bar",
    data: {
      labels: incExpData.labels,
      datasets: [
        {
          label: "Income",
          data: incExpData.income,
          backgroundColor: colors.success,
          borderRadius: 4,
          maxBarThickness: 15
        },
        {
          label: "Expenses",
          data: incExpData.expenses,
          backgroundColor: colors.danger,
          borderRadius: 4,
          maxBarThickness: 15
        }
      ]
    },
    options: options
  });

  // --- CHART 6: CATEGORY EXPENSES ---
  const catData = window.ExpenseAnalytics.getCategoryExpenses();
  destroyChart("category");
  const ctxCat = document.getElementById("chart-category").getContext("2d");
  window.activeCharts["category"] = new Chart(ctxCat, {
    type: "doughnut",
    data: {
      labels: catData.labels,
      datasets: [{
        data: catData.data,
        backgroundColor: [
          "#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6",
          "#ec4899", "#14b8a6", "#6366f1", "#a855f7", "#f97316",
          "#06b6d4", "#84cc16"
        ],
        borderWidth: 1,
        borderColor: colors.border
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "right",
          labels: {
            color: colors.text,
            font: { family: "Outfit, Inter", size: 10 }
          }
        }
      }
    }
  });

  // --- CHART 7: SAVINGS GROWTH ---
  const savingsData = window.ExpenseAnalytics.getSavingsGrowth();
  destroyChart("savings");
  const ctxSavings = document.getElementById("chart-savings").getContext("2d");
  const gradSavings = ctxSavings.createLinearGradient(0, 0, 0, 200);
  gradSavings.addColorStop(0, colors.successLight);
  gradSavings.addColorStop(1, "transparent");

  window.activeCharts["savings"] = new Chart(ctxSavings, {
    type: "line",
    data: {
      labels: savingsData.labels,
      datasets: [{
        label: "Savings Balance",
        data: savingsData.data,
        borderColor: colors.success,
        backgroundColor: gradSavings,
        borderWidth: 2.5,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: colors.success,
        pointHoverRadius: 6
      }]
    },
    options: options
  });
}
