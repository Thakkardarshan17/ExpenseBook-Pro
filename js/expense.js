/**
 * ExpenseBook Pro - Expense Management Controller
 */

let editingExpenseId = null;
let uploadedReceiptBase64 = "";

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("expense-list")) return;

  loadExpensesData();

  // Attach search and filter listeners
  document.getElementById("exp-search").addEventListener("input", filterExpenses);
  document.getElementById("exp-cat-filter").addEventListener("change", filterExpenses);
  document.getElementById("exp-method-filter").addEventListener("change", filterExpenses);
  document.getElementById("exp-date-filter").addEventListener("change", filterExpenses);

  // Attach submit handler to form
  document.getElementById("expense-form").addEventListener("submit", handleAddExpense);

  // Bill Image preview uploader
  const billUpload = document.getElementById("expense-bill");
  if (billUpload) {
    billUpload.addEventListener("change", handleBillUpload);
  }
});

function handleBillUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    uploadedReceiptBase64 = event.target.result;
    const preview = document.getElementById("bill-preview-container");
    if (preview) {
      preview.innerHTML = `
        <div class="relative w-28 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <img class="w-full h-full object-cover" src="${uploadedReceiptBase64}" />
          <button type="button" onclick="clearUploadedBill()" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px]">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      `;
    }
  };
  reader.readAsDataURL(file);
}

function clearUploadedBill() {
  uploadedReceiptBase64 = "";
  const preview = document.getElementById("bill-preview-container");
  if (preview) preview.innerHTML = "";
  const fileInput = document.getElementById("expense-bill");
  if (fileInput) fileInput.value = "";
}

function loadExpensesData() {
  filterExpenses();
}

function filterExpenses() {
  const query = document.getElementById("exp-search").value.toLowerCase();
  const catFilter = document.getElementById("exp-cat-filter").value;
  const methodFilter = document.getElementById("exp-method-filter").value;
  const dateFilter = document.getElementById("exp-date-filter").value; // 'today', 'week', 'month', 'year', 'all'

  const txs = window.ExpenseBook.getTransactions();
  const expenses = txs.filter(t => t.type === "expense");
  const currencySymbol = getCurrencySymbol();

  // Apply filters
  let filtered = expenses.filter(exp => {
    // 1. Text Search
    const matchesQuery = exp.title.toLowerCase().includes(query) || (exp.notes && exp.notes.toLowerCase().includes(query));
    
    // 2. Category
    const matchesCategory = catFilter === "all" || exp.category === catFilter;

    // 3. Payment Method
    const matchesMethod = methodFilter === "all" || exp.paymentMethod === methodFilter;

    // 4. Date Filter
    let matchesDate = true;
    const txDate = new Date(exp.date);
    const today = new Date();
    today.setHours(0,0,0,0);

    if (dateFilter === "today") {
      matchesDate = txDate.toDateString() === today.toDateString();
    } else if (dateFilter === "week") {
      const diffTime = Math.abs(today - txDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      matchesDate = diffDays <= 7;
    } else if (dateFilter === "month") {
      matchesDate = txDate.getFullYear() === today.getFullYear() && txDate.getMonth() === today.getMonth();
    } else if (dateFilter === "year") {
      matchesDate = txDate.getFullYear() === today.getFullYear();
    }

    return matchesQuery && matchesCategory && matchesMethod && matchesDate;
  });

  // Calculate statistics
  let totalExpenses = 0;
  let foodTotal = 0;
  let travelTotal = 0;
  let shoppingTotal = 0;
  let billTotal = 0;

  filtered.forEach(exp => {
    const amt = parseFloat(exp.amount || 0);
    totalExpenses += amt;
    if (exp.category === "Food") foodTotal += amt;
    else if (exp.category === "Travel") travelTotal += amt;
    else if (exp.category === "Shopping") shoppingTotal += amt;
    else if (exp.category === "Bills" || exp.category === "Rent") billTotal += amt;
  });

  // Update headers
  document.getElementById("total-expense-amount").textContent = `${currencySymbol}${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  
  if (document.getElementById("exp-food-total")) {
    document.getElementById("exp-food-total").textContent = `${currencySymbol}${foodTotal.toLocaleString()}`;
    document.getElementById("exp-travel-total").textContent = `${currencySymbol}${travelTotal.toLocaleString()}`;
    document.getElementById("exp-shopping-total").textContent = `${currencySymbol}${shoppingTotal.toLocaleString()}`;
    document.getElementById("exp-bills-total").textContent = `${currencySymbol}${billTotal.toLocaleString()}`;
  }

  // Render list
  const listContainer = document.getElementById("expense-list");
  listContainer.innerHTML = "";

  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <tr>
        <td colspan="6" class="py-8 text-center text-slate-400 text-sm" data-i18n="noTransactions">
          No expenses found matching the filters.
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach(exp => {
    const tr = document.createElement("tr");
    tr.className = "border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-500/5 transition text-sm";
    
    // Receipt Badge
    const receiptHTML = exp.billImage 
      ? `<button onclick="viewReceipt('${exp.id}')" class="text-indigo-500 hover:text-indigo-600 transition"><i class="fa-solid fa-file-image text-base"></i></button>`
      : `<span class="text-slate-300 dark:text-slate-700 text-xs">-</span>`;

    tr.innerHTML = `
      <td class="py-4 px-4 font-semibold text-slate-800 dark:text-slate-200">${escapeHTML(exp.title)}</td>
      <td class="py-4 px-4">
        <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-500">
          ${escapeHTML(exp.category)}
        </span>
      </td>
      <td class="py-4 px-4 text-red-600 dark:text-red-400 font-bold">${currencySymbol}${parseFloat(exp.amount).toFixed(2)}</td>
      <td class="py-4 px-4 text-slate-500 dark:text-slate-400">${exp.date}</td>
      <td class="py-4 px-4 text-slate-400 text-xs">${escapeHTML(exp.paymentMethod || "-")}</td>
      <td class="py-4 px-4 text-center">${receiptHTML}</td>
      <td class="py-4 px-4 text-right">
        <div class="flex items-center justify-end gap-2">
          <button onclick="openEditExpenseModal('${exp.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-indigo-500/10 transition">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button onclick="handleDeleteExpense('${exp.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </td>
    `;
    listContainer.appendChild(tr);
  });
}

function openAddExpenseModal() {
  editingExpenseId = null;
  uploadedReceiptBase64 = "";
  document.getElementById("modal-expense-title").textContent = "Add Expense";
  document.getElementById("expense-form").reset();
  document.getElementById("expense-date").value = new Date().toISOString().split('T')[0];
  const preview = document.getElementById("bill-preview-container");
  if (preview) preview.innerHTML = "";
  document.getElementById("add-expense-modal").classList.remove("hidden");
}

function openEditExpenseModal(id) {
  const txs = window.ExpenseBook.getTransactions();
  const exp = txs.find(t => t.id === id);
  if (!exp) return;

  editingExpenseId = id;
  uploadedReceiptBase64 = exp.billImage || "";
  document.getElementById("modal-expense-title").textContent = "Edit Expense";
  document.getElementById("expense-title-field").value = exp.title;
  document.getElementById("expense-amount").value = exp.amount;
  document.getElementById("expense-category").value = exp.category;
  document.getElementById("expense-date").value = exp.date;
  document.getElementById("expense-method").value = exp.paymentMethod || "Credit Card";
  document.getElementById("expense-notes").value = exp.notes || "";
  
  const preview = document.getElementById("bill-preview-container");
  if (preview) {
    if (uploadedReceiptBase64) {
      preview.innerHTML = `
        <div class="relative w-28 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <img class="w-full h-full object-cover" src="${uploadedReceiptBase64}" />
          <button type="button" onclick="clearUploadedBill()" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px]">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      `;
    } else {
      preview.innerHTML = "";
    }
  }

  document.getElementById("add-expense-modal").classList.remove("hidden");
}

function closeExpenseModal() {
  document.getElementById("add-expense-modal").classList.add("hidden");
}

function handleAddExpense(e) {
  e.preventDefault();
  const submitBtn = e.target.querySelector("button[type='submit']");
  if (submitBtn) {
    if (submitBtn.disabled) return;
    submitBtn.disabled = true;
  }

  const txData = {
    title: document.getElementById("expense-title-field").value,
    amount: parseFloat(document.getElementById("expense-amount").value),
    category: document.getElementById("expense-category").value,
    date: document.getElementById("expense-date").value,
    paymentMethod: document.getElementById("expense-method").value,
    notes: document.getElementById("expense-notes").value,
    type: "expense",
    billImage: uploadedReceiptBase64
  };

  if (editingExpenseId) {
    window.ExpenseBook.updateTransaction(editingExpenseId, txData);
    showToast("Updated", "Expense entry has been successfully updated.", "success");
  } else {
    window.ExpenseBook.addTransaction(txData);
    showToast("Added", "New expense recorded.", "success");
  }

  closeExpenseModal();
  loadExpensesData();

  if (submitBtn) {
    submitBtn.disabled = false;
  }
}

function handleDeleteExpense(id) {
  if (confirm("Are you sure you want to delete this expense record?")) {
    window.ExpenseBook.deleteTransaction(id);
    showToast("Deleted", "Expense record deleted successfully.", "warning");
    loadExpensesData();
  }
}

// Receipt Image visual preview modal popup
function viewReceipt(id) {
  const txs = window.ExpenseBook.getTransactions();
  const exp = txs.find(t => t.id === id);
  if (!exp || !exp.billImage) return;

  const modal = document.createElement("div");
  modal.id = "receipt-view-modal";
  modal.className = "fixed inset-0 modal-backdrop flex items-center justify-center p-4 z-50 animate-fade-in";
  modal.innerHTML = `
    <div class="relative w-full max-w-lg glass-panel rounded-3xl p-6 modal-content-anim flex flex-col items-center">
      <button onclick="document.getElementById('receipt-view-modal').remove()" class="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white">
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
      <h3 class="font-bold text-base mb-4 text-slate-800 dark:text-white">${escapeHTML(exp.title)} Receipt</h3>
      <img class="max-h-[70vh] rounded-2xl object-contain shadow-lg border border-slate-200 dark:border-slate-800" src="${exp.billImage}" />
    </div>
  `;
  document.body.appendChild(modal);
}

function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
