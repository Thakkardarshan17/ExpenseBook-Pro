/**
 * ExpenseBook Pro - Income Management Controller
 */

document.addEventListener("DOMContentLoaded", () => {
  // Check if we are on the income page
  if (!document.getElementById("income-list")) return;

  loadIncomeData();

  // Listen for type selector changes to filter categories inside modal
  const addModal = document.getElementById("add-income-modal");
  if (addModal) {
    document.getElementById("income-form").addEventListener("submit", handleAddIncome);
  }
});

let editingIncomeId = null;

function loadIncomeData() {
  const txs = window.ExpenseBook.getTransactions();
  const incomes = txs.filter(t => t.type === "income");
  const currencySymbol = getCurrencySymbol();

  // 1. Calculations
  let totalIncome = 0;
  let salaryIncome = 0;
  let businessIncome = 0;
  let freelanceIncome = 0;
  let bonusIncome = 0;
  let otherIncome = 0;

  incomes.forEach(inc => {
    const amt = parseFloat(inc.amount || 0);
    totalIncome += amt;
    if (inc.category === "Salary") salaryIncome += amt;
    else if (inc.category === "Business Income" || inc.category === "Business") businessIncome += amt;
    else if (inc.category === "Freelance Income" || inc.category === "Freelance") freelanceIncome += amt;
    else if (inc.category === "Bonus") bonusIncome += amt;
    else otherIncome += amt;
  });

  // Render metric counters
  if (document.getElementById("total-income-amount")) {
    document.getElementById("total-income-amount").textContent = `${currencySymbol}${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (document.getElementById("salary-amount")) {
    document.getElementById("salary-amount").textContent = `${currencySymbol}${salaryIncome.toLocaleString()}`;
  }
  if (document.getElementById("business-amount")) {
    document.getElementById("business-amount").textContent = `${currencySymbol}${businessIncome.toLocaleString()}`;
  }
  if (document.getElementById("freelance-amount")) {
    document.getElementById("freelance-amount").textContent = `${currencySymbol}${freelanceIncome.toLocaleString()}`;
  }
  if (document.getElementById("bonus-amount")) {
    document.getElementById("bonus-amount").textContent = `${currencySymbol}${bonusIncome.toLocaleString()}`;
  }
  if (document.getElementById("other-income-amount")) {
    document.getElementById("other-income-amount").textContent = `${currencySymbol}${otherIncome.toLocaleString()}`;
  }

  // Render data table
  const listContainer = document.getElementById("income-list");
  listContainer.innerHTML = "";

  if (incomes.length === 0) {
    listContainer.innerHTML = `
      <tr>
        <td colspan="5" class="py-8 text-center text-slate-400 text-sm" data-i18n="noTransactions">
          No income transactions found.
        </td>
      </tr>
    `;
    return;
  }

  incomes.forEach(inc => {
    const tr = document.createElement("tr");
    tr.className = "border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-500/5 transition text-sm";
    tr.innerHTML = `
      <td class="py-4 px-4 font-semibold text-slate-800 dark:text-slate-200">${escapeHTML(inc.title)}</td>
      <td class="py-4 px-4">
        <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500">
          ${escapeHTML(inc.category)}
        </span>
      </td>
      <td class="py-4 px-4 text-emerald-600 dark:text-emerald-400 font-bold">${currencySymbol}${parseFloat(inc.amount).toFixed(2)}</td>
      <td class="py-4 px-4 text-slate-500 dark:text-slate-400">${inc.date}</td>
      <td class="py-4 px-4 text-slate-400 text-xs">${escapeHTML(inc.paymentMethod || "-")}</td>
      <td class="py-4 px-4 text-right">
        <div class="flex items-center justify-end gap-2">
          <button onclick="openEditIncomeModal('${inc.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-indigo-500/10 transition">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button onclick="handleDeleteIncome('${inc.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    `;
    listContainer.appendChild(tr);
  });
}

function openAddIncomeModal() {
  editingIncomeId = null;
  document.getElementById("modal-income-title").textContent = "Add Income";
  document.getElementById("income-form").reset();
  document.getElementById("income-date").value = new Date().toISOString().split('T')[0];
  document.getElementById("add-income-modal").classList.remove("hidden");
}

function openEditIncomeModal(id) {
  const txs = window.ExpenseBook.getTransactions();
  const inc = txs.find(t => t.id === id);
  if (!inc) return;

  editingIncomeId = id;
  document.getElementById("modal-income-title").textContent = "Edit Income";
  document.getElementById("income-source-title").value = inc.title;
  document.getElementById("income-amount").value = inc.amount;
  document.getElementById("income-category").value = inc.category;
  document.getElementById("income-date").value = inc.date;
  document.getElementById("income-method").value = inc.paymentMethod || "Credit Card";
  document.getElementById("income-notes").value = inc.notes || "";
  document.getElementById("add-income-modal").classList.remove("hidden");
}

function closeIncomeModal() {
  document.getElementById("add-income-modal").classList.add("hidden");
}

function handleAddIncome(e) {
  e.preventDefault();
  const submitBtn = e.target.querySelector("button[type='submit']");
  if (submitBtn) {
    if (submitBtn.disabled) return;
    submitBtn.disabled = true;
  }

  const txData = {
    title: document.getElementById("income-source-title").value,
    amount: parseFloat(document.getElementById("income-amount").value),
    category: document.getElementById("income-category").value,
    date: document.getElementById("income-date").value,
    paymentMethod: document.getElementById("income-method").value,
    notes: document.getElementById("income-notes").value,
    type: "income",
    billImage: ""
  };

  if (editingIncomeId) {
    window.ExpenseBook.updateTransaction(editingIncomeId, txData);
    showToast("Updated", "Income entry has been successfully updated.", "success");
  } else {
    window.ExpenseBook.addTransaction(txData);
    showToast("Added", "New income stream recorded.", "success");
  }

  closeIncomeModal();
  loadIncomeData();

  if (submitBtn) {
    submitBtn.disabled = false;
  }
}

function handleDeleteIncome(id) {
  if (confirm("Are you sure you want to delete this income record?")) {
    window.ExpenseBook.deleteTransaction(id);
    showToast("Deleted", "Income record deleted successfully.", "warning");
    loadIncomeData();
  }
}

function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
