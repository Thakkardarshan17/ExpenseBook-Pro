/**
 * ExpenseBook Pro - Core Application Script
 * Handles:
 * 1. Authentication (Mock & Firebase ready)
 * 2. Database Services (LocalStorage & Firebase Sync Fallback)
 * 3. Localization (English, Hindi, Gujarati)
 * 4. Theme State (Dark / Light Mode)
 * 5. Navigation & Layout Generator
 */

// --- FIREBASE SDK DYNAMIC LOADER & CONFIG ---
const firebaseConfig = {
  projectId: "expensebook-pro-app-8a4e",
  appId: "1:165886056988:web:c0a9804c611d550da11dd9",
  storageBucket: "expensebook-pro-app-8a4e.firebasestorage.app",
  apiKey: "AIzaSyCWy6h3t6lTq3eYZ_RMhxw9UGDyUi2Zmtk",
  authDomain: "expensebook-pro-app-8a4e.firebaseapp.com",
  messagingSenderId: "165886056988"
};

function loadFirebaseSDKs() {
  return new Promise((resolve, reject) => {
    if (window.firebase) {
      resolve();
      return;
    }

    const scripts = [
      "https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js",
      "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth-compat.js",
      "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore-compat.js"
    ];

    let loadedCount = 0;
    let hasFailed = false;

    scripts.forEach(src => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = () => {
        loadedCount++;
        if (loadedCount === scripts.length && !hasFailed) {
          try {
            if (!window.firebase.apps.length) {
              window.firebase.initializeApp(firebaseConfig);
              window.firebase.firestore().enablePersistence().catch((err) => {
                console.warn("Firestore offline persistence failed: ", err.code);
              });
            }
            resolve();
          } catch (e) {
            reject(e);
          }
        }
      };
      script.onerror = (err) => {
        hasFailed = true;
        reject(new Error("Failed to load Firebase script: " + src));
      };
      document.head.appendChild(script);
    });
  });
}

function triggerPageReload() {
  if (typeof renderNavigation === "function") renderNavigation();
  if (typeof loadDashboardData === "function") loadDashboardData();
  else if (typeof loadExpensesData === "function") loadExpensesData();
  else if (typeof loadIncomeData === "function") loadIncomeData();
  else if (typeof renderCalendar === "function") renderCalendar();
  else if (typeof loadProfilePage === "function") loadProfilePage();
  else if (typeof loadSettingsPage === "function") loadSettingsPage();
  else if (typeof initAnalyticsPage === "function") initAnalyticsPage();
  else if (typeof loadReportsPage === "function") loadReportsPage();
}

// --- TRANSLATIONS DICTIONARY ---
const TRANSLATIONS = {
  en: {
    dashboard: "Dashboard",
    income: "Income",
    expenses: "Expenses",
    budget: "Budget",
    savingsGoals: "Savings Goals",
    analytics: "Analytics",
    reports: "Reports",
    calendar: "Calendar",
    profile: "Profile",
    settings: "Settings",
    totalBalance: "Total Balance",
    totalIncome: "Total Income",
    totalExpenses: "Total Expenses",
    totalSavings: "Total Savings",
    monthlyBudget: "Monthly Budget",
    remainingBudget: "Remaining Budget",
    quickActions: "Quick Actions",
    addIncome: "Add Income",
    addExpense: "Add Expense",
    createBudget: "Create Budget",
    exportReport: "Export Report",
    recentTransactions: "Recent Transactions",
    allTransactions: "All Transactions",
    noTransactions: "No transactions found.",
    search: "Search...",
    filter: "Filter",
    category: "Category",
    amount: "Amount",
    date: "Date",
    paymentMethod: "Payment Method",
    notes: "Notes",
    title: "Title",
    source: "Source",
    actions: "Actions",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
    logout: "Log Out",
    welcome: "Welcome back",
    overspendingWarning: "Overspending Warning!",
    budgetExceeded: "You have exceeded your monthly budget!",
    savingGoalReminder: "Reminder: Save up for your goals!",
    language: "Language",
    currency: "Currency",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    saveChanges: "Save Changes",
    newTransaction: "New Transaction",
    targetAmount: "Target Amount",
    deadline: "Deadline",
    progress: "Progress",
    currentSavings: "Current Savings",
    addFunds: "Add Funds",
    createGoal: "Create Savings Goal",
    generatePDF: "Generate PDF Report",
    exportCSV: "Export CSV Data",
    exportExcel: "Export Excel",
    billImage: "Bill/Receipt Image",
    none: "None",
    menu: "Menu",
    goalName: "Goal Name",
    saveGoal: "Save Savings Goal",
    quickSuggestions: "Quick Suggestion Templates",
    chooseTemplate: "Or choose from 100+ templates...",
    emergencyHealth: "🚨 Emergency & Health",
    techGadgets: "💻 Tech & Gadgets",
    travelAdventure: "✈️ Travel & Adventure",
    vehiclesTransit: "🚗 Vehicles & Transit",
    homeLiving: "🏠 Home & Living",
    educationCareer: "🎓 Education & Career",
    lifeEventsGifting: "🎉 Life Events & Gifting",
    investmentsFuture: "💰 Investments & Future",
    shoppingLifestyle: "🛍️ Shopping & Lifestyle",
    kidsFamily: "👶 Kids & Family",
    businessSideHustle: "🚀 Business & Side Hustle"
  },
  hi: {
    dashboard: "डैशबोर्ड",
    income: "आय",
    expenses: "व्यय",
    budget: "बजट",
    savingsGoals: "बचत लक्ष्य",
    analytics: "विश्लेषिकी",
    reports: "रिपोर्ट",
    calendar: "कैलेंडर",
    profile: "प्रोफ़ाइल",
    settings: "सेटिंग्स",
    totalBalance: "कुल शेष",
    totalIncome: "कुल आय",
    totalExpenses: "कुल खर्च",
    totalSavings: "कुल बचत",
    monthlyBudget: "मासिक बजट",
    remainingBudget: "शेष बजट",
    quickActions: "त्वरित कार्य",
    addIncome: "आय जोड़ें",
    addExpense: "खर्च जोड़ें",
    createBudget: "बजट बनाएं",
    exportReport: "रिपोर्ट निर्यात करें",
    recentTransactions: "हाल के लेनदेन",
    allTransactions: "सभी लेनदेन",
    noTransactions: "कोई लेनदेन नहीं मिला।",
    search: "खोजें...",
    filter: "फ़िल्टर",
    category: "श्रेणी",
    amount: "राशि",
    date: "दिनांक",
    paymentMethod: "भुगतान का प्रकार",
    notes: "टिप्पणी",
    title: "शीर्षक",
    source: "स्रोत",
    actions: "कार्रवाई",
    edit: "संपादित करें",
    delete: "हटाएं",
    save: "सहेजें",
    cancel: "रद्द करें",
    logout: "लॉग आउट",
    welcome: "आपका स्वागत है",
    overspendingWarning: "अत्यधिक खर्च की चेतावनी!",
    budgetExceeded: "आप अपने मासिक बजट से अधिक खर्च कर चुके हैं!",
    savingGoalReminder: "याद दिलाएं: अपने लक्ष्यों के लिए बचत करें!",
    language: "भाषा",
    currency: "मुद्रा",
    darkMode: "डार्क मोड",
    lightMode: "लाइट मोड",
    saveChanges: "बदलाव सहेजें",
    newTransaction: "नया लेनदेन",
    targetAmount: "लक्ष्य राशि",
    deadline: "समय सीमा",
    progress: "प्रगति",
    currentSavings: "वर्तमान बचत",
    addFunds: "फंड जोड़ें",
    createGoal: "बचत लक्ष्य बनाएं",
    generatePDF: "पीडीएफ रिपोर्ट बनाएं",
    exportCSV: "सीएसवी निर्यात करें",
    exportExcel: "एक्सेल निर्यात करें",
    billImage: "बिल/रसीद छवि",
    none: "कोई नहीं",
    menu: "मेन्यू",
    goalName: "लक्ष्य का नाम",
    saveGoal: "बचत लक्ष्य सहेजें",
    quickSuggestions: "त्वरित सुझाव टेम्पलेट्स",
    chooseTemplate: "या 100+ टेम्पलेट्स में से चुनें...",
    emergencyHealth: "🚨 आपातकालीन और स्वास्थ्य",
    techGadgets: "💻 टेक और गैजेट्स",
    travelAdventure: "✈️ यात्रा और रोमांच",
    vehiclesTransit: "🚗 वाहन और पारगमन",
    homeLiving: "🏠 घर और रहन-सहन",
    educationCareer: "🎓 शिक्षा और करियर",
    lifeEventsGifting: "🎉 जीवन की घटनाएं और उपहार",
    investmentsFuture: "💰 निवेश और भविष्य",
    shoppingLifestyle: "🛍️ खरीदारी और जीवन शैली",
    kidsFamily: "👶 बच्चे और परिवार",
    businessSideHustle: "🚀 व्यवसाय और अतिरिक्त कमाई"
  },
  gu: {
    dashboard: "ડેશબોર્ડ",
    income: "આવક",
    expenses: "ખર્ચ",
    budget: "બજેટ",
    savingsGoals: "બચત લક્ષ્યો",
    analytics: "વિશ્લેષણ",
    reports: "અહેવાલો",
    calendar: "કેલેન્ડર",
    profile: "પ્રોફાઇલ",
    settings: "સેટિંગ્સ",
    totalBalance: "કુલ સિલક",
    totalIncome: "કુલ આવક",
    totalExpenses: "કુલ ખર્ચ",
    totalSavings: "કુલ બચત",
    monthlyBudget: "માસિક બજેટ",
    remainingBudget: "બાકી બજેટ",
    quickActions: "ઝડપી કાર્યો",
    addIncome: "આવક ઉમેરો",
    addExpense: "ખર્ચ ઉમેરો",
    createBudget: "બજેટ બનાવો",
    exportReport: "રિપોર્ટ નિકાસ કરો",
    recentTransactions: "તાજેતરના વ્યવહારો",
    allTransactions: "તમામ વ્યવહારો",
    noTransactions: "કોઈ વ્યવહારો મળ્યા નથી.",
    search: "શોધો...",
    filter: "ફિલ્ટર",
    category: "કેટેગરી",
    amount: "રકમ",
    date: "તારીખ",
    paymentMethod: "ચુકવણી પદ્ધતિ",
    notes: "નોંધ",
    title: "શીર્ષક",
    source: "સ્ત્રોત",
    actions: "પગલાં",
    edit: "ફેરફાર કરો",
    delete: "રદ કરો",
    save: "સાચવો",
    cancel: "નકારો",
    logout: "લોગ આઉટ",
    welcome: "આપનું સ્વાગત છે",
    overspendingWarning: "વધુ ખર્ચની ચેતવણી!",
    budgetExceeded: "તમે તમારા માસિક બજેટ કરતાં વધુ ખર્ચ કર્યો છે!",
    savingGoalReminder: "યાદ કરાવો: તમારા લક્ષ્યો માટે બચત કરો!",
    language: "ભાષા",
    currency: "ચલણ",
    darkMode: "ડાર્ક મોડ",
    lightMode: "લાઇટ મોડ",
    saveChanges: "ફેરફારો સાચવો",
    newTransaction: "નવો વ્યવહાર",
    targetAmount: "લક્ષ્ય રકમ",
    deadline: "અંતિમ મુદત",
    progress: "પ્રગતિ",
    currentSavings: "વર્તમાન બચત",
    addFunds: "ભંડોળ ઉમેરો",
    createGoal: "બચત લક્ષ્ય બનાવો",
    generatePDF: "પીડીએફ રિપોર્ટ બનાવો",
    exportCSV: "સીએસવી નિકાસ કરો",
    exportExcel: "એક્સેલ નિકાસ કરો",
    billImage: "બિલ/રસીદ છબી",
    none: "કંઈ નહીં",
    menu: "મેનુ",
    goalName: "લક્ષ્યનું નામ",
    saveGoal: "બચત લક્ષ્ય સાચવો",
    quickSuggestions: "ઝડપી સૂચન નમૂનાઓ",
    chooseTemplate: "અથવા 100+ નમૂનાઓમાંથી પસંદ કરો...",
    emergencyHealth: "🚨 ઇમરજન્સી અને આરોગ્ય",
    techGadgets: "💻 ટેક અને ગેજેટ્સ",
    travelAdventure: "✈️ પ્રવાસ અને સાહસ",
    vehiclesTransit: "🚗 વાહનો અને ટ્રાન્ઝિટ",
    homeLiving: "🏠 ઘર અને લિવિંગ",
    educationCareer: "🎓 શિક્ષણ અને કારકિર્દી",
    lifeEventsGifting: "🎉 જીવન પ્રસંગો અને ભેટ",
    investmentsFuture: "💰 રોકાણ અને ભવિષ્ય",
    shoppingLifestyle: "🛍️ ખરીદી અને લાઈફસ્ટાઈલ",
    kidsFamily: "👶 બાળકો અને કુટુંબ",
    businessSideHustle: "🚀 વ્યવસાય અને સાઇડ હસલ"
  }
};

// --- INITIAL MOCK DATA SEED ---
const MOCK_PROFILE = {
  name: "New User",
  phone: "",
  email: "user@expensebookpro.com",
  photo: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E",
  currency: "₹",
  language: "en"
};

const MOCK_SETTINGS = {
  darkMode: false,
  currency: "₹",
  language: "en",
  notifyBudget: true,
  notifySalary: true,
  notifySavings: true
};

const MOCK_TRANSACTIONS = [];

const MOCK_BUDGETS = {
  monthlyOverall: 0,
  weeklyOverall: 0,
  categories: {
    "Food": 0,
    "Travel": 0,
    "Shopping": 0,
    "Bills": 0,
    "Rent": 0,
    "Entertainment": 0,
    "Health": 0
  }
};

const MOCK_SAVINGS = [];

const MOCK_NOTIFICATIONS = [];

// Helper to wrap Firebase promises in a network timeout (defaults to 5 seconds)
function withTimeout(promise, timeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("NETWORK_TIMEOUT"));
    }, timeoutMs);
    promise
      .then(res => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch(err => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

// --- DATABASE SERVICE LAYER ---
class ExpenseBookDB {
  constructor() {
    this.initDatabase();
  }

  initDatabase() {
    // Migration step to force Light Mode off-by-default for returning users and set default black avatar
    const CURRENT_VERSION = "3.0.0";
    const savedVersion = localStorage.getItem("eb_version");
    if (savedVersion !== CURRENT_VERSION) {
      localStorage.setItem("eb_version", CURRENT_VERSION);
      
      // Reset everything to empty for new fresh start as requested
      localStorage.setItem("eb_transactions", JSON.stringify([]));
      localStorage.setItem("eb_budgets", JSON.stringify(MOCK_BUDGETS));
      localStorage.setItem("eb_savings", JSON.stringify([]));
      localStorage.setItem("eb_notifications", JSON.stringify([]));

      // Migrate settings
      const settings = JSON.parse(localStorage.getItem("eb_settings")) || MOCK_SETTINGS;
      settings.darkMode = false;
      settings.currency = "₹";
      localStorage.setItem("eb_settings", JSON.stringify(settings));

      // Reset profile to default black picture
      const profile = JSON.parse(localStorage.getItem("eb_profile")) || MOCK_PROFILE;
      profile.photo = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E";
      profile.name = "New User";
      profile.currency = "₹";
      localStorage.setItem("eb_profile", JSON.stringify(profile));

      // Force session logout to verify signup-first flow
      localStorage.removeItem("eb_active_session");
    }

    // Initialize LocalStorage structures if empty
    if (!localStorage.getItem("eb_transactions")) {
      localStorage.setItem("eb_transactions", JSON.stringify(MOCK_TRANSACTIONS));
    }
    if (!localStorage.getItem("eb_budgets")) {
      localStorage.setItem("eb_budgets", JSON.stringify(MOCK_BUDGETS));
    }
    if (!localStorage.getItem("eb_savings")) {
      localStorage.setItem("eb_savings", JSON.stringify(MOCK_SAVINGS));
    }
    if (!localStorage.getItem("eb_profile")) {
      localStorage.setItem("eb_profile", JSON.stringify(MOCK_PROFILE));
    }
    if (!localStorage.getItem("eb_settings")) {
      localStorage.setItem("eb_settings", JSON.stringify(MOCK_SETTINGS));
    }
    if (!localStorage.getItem("eb_notifications")) {
      localStorage.setItem("eb_notifications", JSON.stringify(MOCK_NOTIFICATIONS));
    }
  }

  // --- TRANSCTIONS CRUD ---
  getTransactions() {
    return JSON.parse(localStorage.getItem("eb_transactions")) || [];
  }

  saveTransactions(txs) {
    localStorage.setItem("eb_transactions", JSON.stringify(txs));
  }

  addTransaction(tx) {
    const txs = this.getTransactions();
    tx.id = tx.id || "tx_" + Date.now();
    txs.unshift(tx);
    this.saveTransactions(txs);
    this.checkBudgetAlerts(tx);

    // Sync to Firestore
    const user = this.getCurrentUser();
    if (user && window.firebase) {
      window.firebase.firestore().collection("users").doc(user.uid).collection("transactions").doc(tx.id).set(tx)
        .catch(err => console.warn("Firestore sync write failed: ", err));
    }
    return tx;
  }

  updateTransaction(id, updatedTx) {
    const txs = this.getTransactions();
    const index = txs.findIndex(t => t.id === id);
    if (index !== -1) {
      txs[index] = { ...txs[index], ...updatedTx };
      this.saveTransactions(txs);

      // Sync to Firestore
      const user = this.getCurrentUser();
      if (user && window.firebase) {
        window.firebase.firestore().collection("users").doc(user.uid).collection("transactions").doc(id).set(txs[index])
          .catch(err => console.warn("Firestore sync write failed: ", err));
      }
      return txs[index];
    }
    return null;
  }

  deleteTransaction(id) {
    let txs = this.getTransactions();
    txs = txs.filter(t => t.id !== id);
    this.saveTransactions(txs);

    // Sync to Firestore
    const user = this.getCurrentUser();
    if (user && window.firebase) {
      window.firebase.firestore().collection("users").doc(user.uid).collection("transactions").doc(id).delete()
        .catch(err => console.warn("Firestore sync delete failed: ", err));
    }
    return true;
  }

  // --- BUDGETS CRUD ---
  getBudgets() {
    return JSON.parse(localStorage.getItem("eb_budgets")) || MOCK_BUDGETS;
  }

  saveBudgets(budgets) {
    localStorage.setItem("eb_budgets", JSON.stringify(budgets));

    // Sync to Firestore
    const user = this.getCurrentUser();
    if (user && window.firebase) {
      window.firebase.firestore().collection("users").doc(user.uid).collection("budgets").doc("limits").set(budgets)
        .catch(err => console.warn("Firestore sync budgets failed: ", err));
    }
  }

  checkBudgetAlerts(newTx) {
    if (newTx.type !== "expense") return;
    const budgets = this.getBudgets();
    const txs = this.getTransactions();
    
    // Calculate total expenses for this month
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    const monthlyExpenseTotal = txs
      .filter(t => {
        const d = new Date(t.date);
        return t.type === "expense" && d.getFullYear() === currentYear && d.getMonth() === currentMonth;
      })
      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

    if (monthlyExpenseTotal > budgets.monthlyOverall) {
      this.addNotification({
        type: "budget",
        title: "Budget Exceeded",
        message: `Your monthly expenses (₹${monthlyExpenseTotal.toFixed(2)}) have exceeded your budget (₹${budgets.monthlyOverall.toFixed(2)})!`,
        date: new Date().toISOString().split('T')[0]
      });
    }

    // Check category budget
    const categoryLimit = budgets.categories[newTx.category];
    if (categoryLimit) {
      const categoryTotal = txs
        .filter(t => {
          const d = new Date(t.date);
          return t.type === "expense" && t.category === newTx.category && d.getFullYear() === currentYear && d.getMonth() === currentMonth;
        })
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

      if (categoryTotal > categoryLimit) {
        this.addNotification({
          type: "budget",
          title: `Category Budget Exceeded: ${newTx.category}`,
          message: `Category expenses for ${newTx.category} (₹${categoryTotal.toFixed(2)}) have exceeded the limit of ₹${categoryLimit.toFixed(2)}.`,
          date: new Date().toISOString().split('T')[0]
        });
      }
    }
  }

  // --- SAVINGS GOALS CRUD ---
  getSavingsGoals() {
    return JSON.parse(localStorage.getItem("eb_savings")) || [];
  }

  saveSavingsGoals(goals) {
    localStorage.setItem("eb_savings", JSON.stringify(goals));
  }

  addSavingsGoal(goal) {
    const goals = this.getSavingsGoals();
    goal.id = goal.id || "sv_" + Date.now();
    goal.currentSavings = parseFloat(goal.currentSavings || 0);
    goal.targetAmount = parseFloat(goal.targetAmount || 0);
    goals.push(goal);
    this.saveSavingsGoals(goals);

    // Sync to Firestore
    const user = this.getCurrentUser();
    if (user && window.firebase) {
      window.firebase.firestore().collection("users").doc(user.uid).collection("savings").doc(goal.id).set(goal)
        .catch(err => console.warn("Firestore sync savings failed: ", err));
    }
    return goal;
  }

  updateSavingsGoalProgress(id, addedAmount) {
    const goals = this.getSavingsGoals();
    const index = goals.findIndex(g => g.id === id);
    if (index !== -1) {
      goals[index].currentSavings += parseFloat(addedAmount);
      this.saveSavingsGoals(goals);

      // Sync to Firestore
      const user = this.getCurrentUser();
      if (user && window.firebase) {
        window.firebase.firestore().collection("users").doc(user.uid).collection("savings").doc(id).set(goals[index])
          .catch(err => console.warn("Firestore sync savings failed: ", err));
      }

      // Check if goal met
      if (goals[index].currentSavings >= goals[index].targetAmount) {
        this.addNotification({
          type: "savings",
          title: "Savings Goal Met!",
          message: `Congratulations! You have reached your savings goal for "${goals[index].name}"!`,
          date: new Date().toISOString().split('T')[0]
        });
      }
      return goals[index];
    }
    return null;
  }

  deleteSavingsGoal(id) {
    let goals = this.getSavingsGoals();
    goals = goals.filter(g => g.id !== id);
    this.saveSavingsGoals(goals);

    // Sync to Firestore
    const user = this.getCurrentUser();
    if (user && window.firebase) {
      window.firebase.firestore().collection("users").doc(user.uid).collection("savings").doc(id).delete()
        .catch(err => console.warn("Firestore sync savings failed: ", err));
    }
    return true;
  }

  // --- PROFILE CRUD ---
  getProfile() {
    return JSON.parse(localStorage.getItem("eb_profile")) || MOCK_PROFILE;
  }

  saveProfile(profile) {
    localStorage.setItem("eb_profile", JSON.stringify(profile));

    // Sync to Firestore
    const user = this.getCurrentUser();
    if (user && window.firebase) {
      window.firebase.firestore().collection("users").doc(user.uid).collection("profile").doc("details").set(profile)
        .catch(err => console.warn("Firestore sync profile failed: ", err));
    }
  }

  // --- SETTINGS CRUD ---
  getSettings() {
    return JSON.parse(localStorage.getItem("eb_settings")) || MOCK_SETTINGS;
  }

  saveSettings(settings) {
    localStorage.setItem("eb_settings", JSON.stringify(settings));
    this.applySettings();

    // Sync to Firestore
    const user = this.getCurrentUser();
    if (user && window.firebase) {
      window.firebase.firestore().collection("users").doc(user.uid).collection("settings").doc("preferences").set(settings)
        .catch(err => console.warn("Firestore sync settings failed: ", err));
    }
  }

  applySettings() {
    const settings = this.getSettings();
    
    // Toggle Light/Dark Mode
    if (settings.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Refresh translation instances on current page if necessary
    translatePage();
  }

  // --- NOTIFICATIONS CRUD ---
  getNotifications() {
    return JSON.parse(localStorage.getItem("eb_notifications")) || [];
  }

  addNotification(noti) {
    const notifications = this.getNotifications();
    noti.id = noti.id || "n_" + Date.now();
    notifications.unshift(noti);
    localStorage.setItem("eb_notifications", JSON.stringify(notifications));
    
    // Trigger window custom alert
    const event = new CustomEvent("eb_new_notification", { detail: noti });
    window.dispatchEvent(event);
  }

  clearNotifications() {
    localStorage.setItem("eb_notifications", JSON.stringify([]));
  }

  // --- AUTH SERVICES ---
  getCurrentUser() {
    return JSON.parse(localStorage.getItem("eb_active_session"));
  }

  async syncFromFirebase(uid) {
    try {
      const db = window.firebase.firestore();
      
      // 1. Sync Profile
      const profileDoc = await db.collection("users").doc(uid).collection("profile").doc("details").get();
      let localProfile = JSON.parse(localStorage.getItem("eb_profile")) || MOCK_PROFILE;
      if (profileDoc.exists) {
        const cloudProfile = profileDoc.data();
        const mergedProfile = { ...localProfile, ...cloudProfile };
        if ((!cloudProfile.name || cloudProfile.name === "New User") && localProfile.name && localProfile.name !== "New User") {
          mergedProfile.name = localProfile.name;
        }
        localStorage.setItem("eb_profile", JSON.stringify(mergedProfile));
        await db.collection("users").doc(uid).collection("profile").doc("details").set(mergedProfile);
      } else {
        await db.collection("users").doc(uid).collection("profile").doc("details").set(localProfile);
      }

      // 2. Sync Settings
      const settingsDoc = await db.collection("users").doc(uid).collection("settings").doc("preferences").get();
      let localSettings = JSON.parse(localStorage.getItem("eb_settings")) || MOCK_SETTINGS;
      if (settingsDoc.exists) {
        const cloudSettings = settingsDoc.data();
        const mergedSettings = { ...localSettings, ...cloudSettings };
        localStorage.setItem("eb_settings", JSON.stringify(mergedSettings));
        this.applySettings();
        await db.collection("users").doc(uid).collection("settings").doc("preferences").set(mergedSettings);
      } else {
        await db.collection("users").doc(uid).collection("settings").doc("preferences").set(localSettings);
      }

      // 3. Sync Budgets
      const budgetsDoc = await db.collection("users").doc(uid).collection("budgets").doc("limits").get();
      let localBudgets = JSON.parse(localStorage.getItem("eb_budgets")) || MOCK_BUDGETS;
      if (budgetsDoc.exists) {
        const cloudBudgets = budgetsDoc.data();
        const mergedBudgets = {
          monthlyOverall: cloudBudgets.monthlyOverall || localBudgets.monthlyOverall || 0,
          weeklyOverall: cloudBudgets.weeklyOverall || localBudgets.weeklyOverall || 0,
          categories: { ...localBudgets.categories, ...cloudBudgets.categories }
        };
        for (const cat in localBudgets.categories) {
          if (localBudgets.categories[cat] && (!cloudBudgets.categories || !cloudBudgets.categories[cat])) {
            mergedBudgets.categories[cat] = localBudgets.categories[cat];
          }
        }
        localStorage.setItem("eb_budgets", JSON.stringify(mergedBudgets));
        await db.collection("users").doc(uid).collection("budgets").doc("limits").set(mergedBudgets);
      } else {
        await db.collection("users").doc(uid).collection("budgets").doc("limits").set(localBudgets);
      }

      // 4. Sync Transactions
      const localTxs = JSON.parse(localStorage.getItem("eb_transactions")) || [];
      const txSnapshot = await db.collection("users").doc(uid).collection("transactions").get();
      const cloudTxs = [];
      txSnapshot.forEach(doc => cloudTxs.push(doc.data()));

      const txMap = new Map();
      cloudTxs.forEach(tx => txMap.set(tx.id, tx));
      
      const batch = db.batch();
      let needsBatchCommit = false;

      localTxs.forEach(tx => {
        if (!txMap.has(tx.id)) {
          txMap.set(tx.id, tx);
          const docRef = db.collection("users").doc(uid).collection("transactions").doc(tx.id);
          batch.set(docRef, tx);
          needsBatchCommit = true;
        }
      });

      if (needsBatchCommit) {
        await batch.commit();
      }

      const mergedTxs = Array.from(txMap.values());
      mergedTxs.sort((a, b) => new Date(b.date) - new Date(a.date));
      localStorage.setItem("eb_transactions", JSON.stringify(mergedTxs));

      // 5. Sync Savings Goals
      const localSavings = JSON.parse(localStorage.getItem("eb_savings")) || [];
      const svSnapshot = await db.collection("users").doc(uid).collection("savings").get();
      const cloudSavings = [];
      svSnapshot.forEach(doc => cloudSavings.push(doc.data()));

      const savingsMap = new Map();
      cloudSavings.forEach(goal => savingsMap.set(goal.id, goal));

      const svBatch = db.batch();
      let needsSvBatchCommit = false;

      localSavings.forEach(goal => {
        if (!savingsMap.has(goal.id)) {
          savingsMap.set(goal.id, goal);
          const docRef = db.collection("users").doc(uid).collection("savings").doc(goal.id);
          svBatch.set(docRef, goal);
          needsSvBatchCommit = true;
        }
      });

      if (needsSvBatchCommit) {
        await svBatch.commit();
      }

      const mergedSavings = Array.from(savingsMap.values());
      localStorage.setItem("eb_savings", JSON.stringify(mergedSavings));

      // Reload UI elements
      triggerPageReload();
      // Only show toast ONCE per session to avoid repeated popups
      if (document.getElementById("toast-container") && !sessionStorage.getItem("eb_sync_toast_shown")) {
        showToast("Cloud Sync Active", "Secure cloud data loaded and synced successfully.", "success");
        sessionStorage.setItem("eb_sync_toast_shown", "true");
      }

    } catch (e) {
      console.error("Firestore sync pull failed: ", e);
      if (document.getElementById("toast-container") && !sessionStorage.getItem("eb_offline_warning_shown")) {
        showToast("Offline Mode", "Could not connect to Cloud Firestore. Running in offline fallback mode.", "warning");
        sessionStorage.setItem("eb_offline_warning_shown", "true");
      }
    }
  }

  login(email, password) {
    return new Promise((resolve, reject) => {
      const performOfflineLogin = () => {
        console.warn("Firebase not loaded or timed out. Using offline local session.");
        const sessionUser = { email: email, name: email.split('@')[0], uid: "local_" + btoa(email) };
        localStorage.setItem("eb_active_session", JSON.stringify(sessionUser));
        
        let profile = JSON.parse(localStorage.getItem("eb_profile"));
        if (!profile) {
          const defaultAvatar = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E";
          profile = { name: sessionUser.name, email: sessionUser.email, phone: "", photo: defaultAvatar, currency: "₹", language: "en" };
          localStorage.setItem("eb_profile", JSON.stringify(profile));
        }
        resolve(sessionUser);
      };

      if (!window.firebase) {
        performOfflineLogin();
        return;
      }
      
      withTimeout(window.firebase.auth().signInWithEmailAndPassword(email, password), 5000)
        .then(async (userCredential) => {
          const user = userCredential.user;
          const sessionUser = { email: user.email, name: user.displayName || user.email.split('@')[0], uid: user.uid };
          localStorage.setItem("eb_active_session", JSON.stringify(sessionUser));
          
          this.syncFromFirebase(user.uid).catch(err => console.warn("Background sync failed:", err));
          resolve(sessionUser);
        })
        .catch(err => {
          if (err.message === "NETWORK_TIMEOUT") {
            performOfflineLogin();
          } else {
            reject(err);
          }
        });
    });
  }

  signup(name, email, password) {
    return new Promise((resolve, reject) => {
      const performOfflineSignup = () => {
        console.warn("Firebase not loaded or timed out. Creating local offline account.");
        const defaultAvatar = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E";
        const newProfile = { name, email, phone: "", photo: defaultAvatar, currency: "₹", language: "en" };
        localStorage.setItem("eb_profile", JSON.stringify(newProfile));
        resolve();
      };

      if (!window.firebase) {
        performOfflineSignup();
        return;
      }
      
      withTimeout(window.firebase.auth().createUserWithEmailAndPassword(email, password), 5000)
        .then(async (userCredential) => {
          const user = userCredential.user;
          await user.updateProfile({ displayName: name });
          
          const defaultAvatar = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E";
          const newProfile = { name, email, phone: "", photo: defaultAvatar, currency: "₹", language: "en" };
          
          localStorage.setItem("eb_profile", JSON.stringify(newProfile));
          
          const db = window.firebase.firestore();
          await db.collection("users").doc(user.uid).collection("profile").doc("details").set(newProfile);
          
          await window.firebase.auth().signOut();
          resolve();
        })
        .catch(err => {
          if (err.message === "NETWORK_TIMEOUT") {
            performOfflineSignup();
          } else {
            reject(err);
          }
        });
    });
  }

  resetPassword(email) {
    return new Promise((resolve, reject) => {
      if (!window.firebase || !window.firebase.auth) {
        reject(new Error("Unable to connect to Firebase services. Please check your internet connection."));
        return;
      }
      withTimeout(window.firebase.auth().sendPasswordResetEmail(email), 10000)
        .then(() => {
          resolve();
        })
        .catch(err => {
          if (err.message === "NETWORK_TIMEOUT") {
            reject(new Error("Network connection timed out. Please check your internet connection and try again."));
          } else {
            reject(err);
          }
        });
    });
  }

  googleLogin() {
    return new Promise((resolve, reject) => {
      const performOfflineGoogleLogin = () => {
        console.warn("Firebase not loaded or timed out. Offline Google login.");
        const sessionUser = { email: "google.user@expensebookpro.com", name: "Google User", uid: "local_google_user" };
        localStorage.setItem("eb_active_session", JSON.stringify(sessionUser));
        
        let profile = JSON.parse(localStorage.getItem("eb_profile"));
        if (!profile) {
          const defaultAvatar = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E";
          profile = { name: "Google User", email: "google.user@expensebookpro.com", phone: "", photo: defaultAvatar, currency: "₹", language: "en" };
          localStorage.setItem("eb_profile", JSON.stringify(profile));
        }
        resolve(sessionUser);
      };

      if (!window.firebase) {
        performOfflineGoogleLogin();
        return;
      }
      const provider = new window.firebase.auth.GoogleAuthProvider();
      withTimeout(window.firebase.auth().signInWithPopup(provider), 5000)
        .then(async (userCredential) => {
          const user = userCredential.user;
          const sessionUser = { email: user.email, name: user.displayName || user.email.split('@')[0], uid: user.uid };
          localStorage.setItem("eb_active_session", JSON.stringify(sessionUser));
          
          const db = window.firebase.firestore();
          db.collection("users").doc(user.uid).collection("profile").doc("details").get().then((profileDoc) => {
            if (!profileDoc.exists) {
              const defaultAvatar = "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E";
              const newProfile = { name: user.displayName || user.email.split('@')[0], email: user.email, phone: "", photo: defaultAvatar, currency: "₹", language: "en" };
              db.collection("users").doc(user.uid).collection("profile").doc("details").set(newProfile);
            }
          }).catch(err => console.warn(err));
          
          this.syncFromFirebase(user.uid).catch(err => console.warn("Background sync failed:", err));
          resolve(sessionUser);
        })
        .catch(err => {
          if (err.message === "NETWORK_TIMEOUT") {
            performOfflineGoogleLogin();
          } else {
            reject(err);
          }
        });
    });
  }

  logout() {
    const performCleanup = () => {
      localStorage.removeItem("eb_active_session");
      localStorage.setItem("eb_transactions", JSON.stringify([]));
      localStorage.setItem("eb_budgets", JSON.stringify(MOCK_BUDGETS));
      localStorage.setItem("eb_savings", JSON.stringify([]));
      localStorage.setItem("eb_notifications", JSON.stringify([]));
      localStorage.setItem("eb_profile", JSON.stringify(MOCK_PROFILE));
      localStorage.setItem("eb_settings", JSON.stringify(MOCK_SETTINGS));
      sessionStorage.removeItem("eb_sync_toast_shown");
      sessionStorage.removeItem("eb_offline_warning_shown");
      window.location.href = "index.html";
    };

    if (window.firebase) {
      window.firebase.auth().signOut()
        .then(() => {
          performCleanup();
        })
        .catch(err => {
          console.error("Firebase logout failed: ", err);
          performCleanup();
        });
    } else {
      performCleanup();
    }
  }
}

// Instantiate Database Singleton
window.ExpenseBook = new ExpenseBookDB();

// --- MULTI-LANGUAGE TRANSLATOR ---
function translatePage() {
  const settings = window.ExpenseBook.getSettings();
  const lang = settings.language || "en";
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Translate all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach(elem => {
    const key = elem.getAttribute("data-i18n");
    if (dict[key]) {
      if (elem.tagName === "INPUT" && (elem.type === "text" || elem.type === "search" || elem.type === "placeholder")) {
        elem.placeholder = dict[key];
      } else if (elem.tagName === "OPTGROUP") {
        elem.label = dict[key];
      } else {
        elem.textContent = dict[key];
      }
    }
  });
}

// Get Active Currency Icon / Text
function getCurrencySymbol() {
  return "₹";
}

// --- DYNAMIC LAYOUT & NAVIGATION RENDERER ---
function renderNavigation() {
  const mainContainer = document.querySelector("main");
  if (mainContainer && !document.getElementById("app-footer")) {
    const footer = document.createElement("footer");
    footer.id = "app-footer";
    footer.className = "w-full text-center py-4 border-t border-slate-200/30 dark:border-slate-800/30 mt-auto";
    footer.innerHTML = `<p class="text-[9px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">Developed by Thakkar Darshan</p>`;
    mainContainer.appendChild(footer);
  }

  const sidebarContainer = document.getElementById("desktop-sidebar");
  const bottomNavContainer = document.getElementById("mobile-bottom-nav");
  const headerContainer = document.getElementById("app-header");
  
  if (!sidebarContainer && !bottomNavContainer && !headerContainer) return;

  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf("/") + 1) || "index.html";

  const navItems = [
    { name: "dashboard", icon: "fa-chart-pie", file: "dashboard.html" },
    { name: "income", icon: "fa-wallet", file: "income.html" },
    { name: "expenses", icon: "fa-receipt", file: "expenses.html" },
    { name: "budget", icon: "fa-sliders", file: "budget.html" },
    { name: "savingsGoals", icon: "fa-piggy-bank", file: "savings.html" },
    { name: "analytics", icon: "fa-chart-line", file: "analytics.html" },
    { name: "reports", icon: "fa-file-invoice-dollar", file: "reports.html" },
    { name: "calendar", icon: "fa-calendar-days", file: "calendar.html" },
    { name: "profile", icon: "fa-user", file: "profile.html" },
    { name: "settings", icon: "fa-gear", file: "settings.html" }
  ];

  const profile = window.ExpenseBook.getProfile();
  const currencySymbol = getCurrencySymbol();
  const settings = window.ExpenseBook.getSettings();
  const dict = TRANSLATIONS[settings.language] || TRANSLATIONS.en;

  // Render Sidebar
  if (sidebarContainer) {
    let sidebarHTML = `
      <div class="h-full flex flex-col justify-between p-6">
        <div>
          <!-- Logo Header -->
          <div class="flex items-center gap-3 mb-8">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <i class="fa-solid fa-book-bookmark text-lg"></i>
            </div>
            <div>
              <h1 class="font-extrabold text-lg bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-violet-400">ExpenseBook</h1>
              <p class="text-[10px] text-indigo-500/80 font-bold uppercase tracking-wider">Pro Edition</p>
            </div>
          </div>

          <!-- Nav List -->
          <nav class="space-y-1">
    `;

    navItems.forEach(item => {
      const isActive = pageName === item.file;
      sidebarHTML += `
        <a href="${item.file}" class="nav-item flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-slate-600 dark:text-slate-400 font-medium ${isActive ? 'active' : ''}">
          <i class="fa-solid ${item.icon} text-base w-5 text-center"></i>
          <span data-i18n="${item.name}">${dict[item.name]}</span>
        </a>
      `;
    });

    sidebarHTML += `
          </nav>
        </div>

        <!-- Sidebar Footer (Profile Summary & Dev Info) -->
        <div class="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800/60">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <img class="w-10 h-10 rounded-full object-cover border-2 border-indigo-500/20" src="${profile.photo}" alt="${profile.name}">
              <div class="truncate max-w-[120px]">
                <p class="text-sm font-semibold text-slate-800 dark:text-slate-200">${profile.name}</p>
                <p class="text-xs text-slate-400 truncate">${profile.email}</p>
              </div>
            </div>
            <button onclick="window.ExpenseBook.logout()" class="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition">
              <i class="fa-solid fa-right-from-bracket"></i>
            </button>
          </div>
          <div class="text-center">
            <p class="text-[9px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">Developed by Thakkar Darshan</p>
          </div>
        </div>
      </div>
    `;
    sidebarContainer.innerHTML = sidebarHTML;
  }

  // Render Mobile Bottom Navigation (Home/Dashboard, Income, FAB, Expenses, Menu)
  if (bottomNavContainer) {
    const mobileItems = [
      { name: "dashboard", icon: "fa-chart-pie", file: "dashboard.html" },
      { name: "income", icon: "fa-wallet", file: "income.html" },
      { name: "fab", isFab: true },
      { name: "expenses", icon: "fa-receipt", file: "expenses.html" },
      { name: "menu", icon: "fa-bars", isMenu: true }
    ];

    let bottomHTML = `<div class="grid grid-cols-5 items-center h-full relative">`;
    mobileItems.forEach(item => {
      if (item.isFab) {
        bottomHTML += `
          <div class="flex flex-col items-center justify-center relative w-full h-full">
            <button onclick="openQuickTransactionModal()" class="fab-btn absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all duration-200">
              <i class="fa-solid fa-plus text-lg"></i>
            </button>
          </div>
        `;
      } else if (item.isMenu) {
        bottomHTML += `
          <button onclick="toggleMobileMenu(true)" class="flex flex-col items-center justify-center w-full h-full text-slate-400 dark:text-slate-500 border-none bg-transparent outline-none cursor-pointer">
            <i class="fa-solid ${item.icon} text-lg mb-0.5"></i>
            <span class="text-[9px] truncate w-full text-center" data-i18n="menu">${dict.menu || "Menu"}</span>
          </button>
        `;
      } else {
        const isActive = pageName === item.file;
        bottomHTML += `
          <a href="${item.file}" class="flex flex-col items-center justify-center w-full h-full text-slate-400 dark:text-slate-500 ${isActive ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : ''}">
            <i class="fa-solid ${item.icon} text-lg mb-0.5"></i>
            <span class="text-[9px] truncate w-full text-center" data-i18n="${item.name}">${dict[item.name]}</span>
          </a>
        `;
      }
    });

    bottomHTML += `</div>`;
    bottomNavContainer.innerHTML = bottomHTML;
  }

  // Render Top Header Component (Notifications dropdown, Greeting)
  if (headerContainer) {
    const pageTitles = {
      "dashboard.html": "dashboard",
      "income.html": "income",
      "expenses.html": "expenses",
      "budget.html": "budget",
      "savings.html": "savingsGoals",
      "analytics.html": "analytics",
      "reports.html": "reports",
      "calendar.html": "calendar",
      "profile.html": "profile",
      "settings.html": "settings"
    };
    const activeKey = pageTitles[pageName] || "dashboard";
    const headerTitle = dict[activeKey] || "ExpenseBook Pro";

    const notifications = window.ExpenseBook.getNotifications();
    const alertCount = notifications.length;

    let headerHTML = `
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold text-slate-800 dark:text-white" data-i18n="${activeKey}">${headerTitle}</h2>
          <p class="text-xs text-slate-400 font-medium">${dict.welcome}, ${profile.name}</p>
        </div>

        <div class="flex items-center gap-4">
          <!-- Notification Bell -->
          <div class="relative">
            <button onclick="toggleNotificationDropdown()" class="p-2 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <i class="fa-regular fa-bell text-lg"></i>
              ${alertCount > 0 ? `<span class="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-100 dark:border-slate-900"></span>` : ''}
            </button>
            
            <!-- Notifications Dropdown -->
            <div id="noti-dropdown" class="hidden absolute right-0 mt-3 w-80 glass-panel rounded-2xl p-4 shadow-xl z-50 animate-fade-in">
              <div class="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-800/60">
                <span class="font-bold text-sm text-slate-800 dark:text-slate-200">Alerts & Notifications</span>
                <button onclick="clearAllNotifications()" class="text-xs text-indigo-500 hover:text-indigo-600 font-semibold">Clear All</button>
              </div>
              <div class="space-y-3 max-h-60 overflow-y-auto" id="noti-list">
    `;

    if (notifications.length === 0) {
      headerHTML += `<p class="text-xs text-slate-400 text-center py-4">No new notifications</p>`;
    } else {
      notifications.forEach(n => {
        let icon = "fa-bell";
        let color = "text-amber-500 bg-amber-500/10";
        if (n.type === "salary") {
          icon = "fa-wallet";
          color = "text-emerald-500 bg-emerald-500/10";
        } else if (n.type === "budget") {
          icon = "fa-triangle-exclamation";
          color = "text-red-500 bg-red-500/10";
        }
        headerHTML += `
          <div class="flex items-start gap-3 p-2 rounded-lg hover:bg-slate-500/5 transition">
            <div class="w-8 h-8 rounded-lg ${color} flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
              <i class="fa-solid ${icon}"></i>
            </div>
            <div>
              <p class="text-xs font-semibold text-slate-700 dark:text-slate-300">${n.title}</p>
              <p class="text-[10px] text-slate-400 mt-0.5">${n.message}</p>
            </div>
          </div>
        `;
      });
    }

    headerHTML += `
              </div>
            </div>
          </div>

          <!-- User Avatar Menu -->
          <a href="profile.html" title="View Profile">
            <img class="w-10 h-10 rounded-xl object-cover border-2 border-indigo-500/10 hover:border-indigo-500 transition" src="${profile.photo}" alt="${profile.name}">
          </a>

          <!-- Log Out Button -->
          <button onclick="window.ExpenseBook.logout()" class="p-2 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition" title="Log Out">
            <i class="fa-solid fa-right-from-bracket text-lg"></i>
          </button>
        </div>
      </div>
    `;
    headerContainer.innerHTML = headerHTML;
  }
}

// --- POPUPS & NOTIFICATION UTILS ---
function toggleNotificationDropdown() {
  const drop = document.getElementById("noti-dropdown");
  if (!drop) return;

  if (drop.classList.contains("hidden")) {
    drop.classList.remove("hidden");
    drop.style.display = "block";
    drop.style.opacity = "0";
    drop.style.transform = "translateY(-8px) scale(0.96)";
    drop.style.transition = "opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1), transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)";
    
    // Force reflow
    void drop.offsetWidth;
    
    drop.style.opacity = "1";
    drop.style.transform = "translateY(0) scale(1)";
  } else {
    drop.style.opacity = "0";
    drop.style.transform = "translateY(-8px) scale(0.96)";
    
    // Keep it readable during fade-out, hide after animation completes
    setTimeout(() => {
      drop.classList.add("hidden");
      drop.style.display = "";
      drop.style.opacity = "";
      drop.style.transform = "";
      drop.style.transition = "";
    }, 220);
  }
}

function clearAllNotifications() {
  window.ExpenseBook.clearNotifications();
  window.ExpenseBook.initDatabase(); // Reload structures
  renderNavigation();
}

// Global Banner Notification Toast builder
function showToast(title, message, type = "info") {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    const tc = document.createElement("div");
    tc.id = "toast-container";
    tc.className = "fixed top-4 right-4 z-50 space-y-3 pointer-events-none";
    document.body.appendChild(tc);
  }

  const toast = document.createElement("div");
  let colors = "border-indigo-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-white";
  let icon = "fa-info-circle text-indigo-500";
  if (type === "success") {
    colors = "border-emerald-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-white";
    icon = "fa-check-circle text-emerald-500";
  } else if (type === "danger") {
    colors = "border-red-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-white";
    icon = "fa-circle-xmark text-red-500";
  } else if (type === "warning") {
    colors = "border-amber-500 bg-white dark:bg-slate-900 text-slate-800 dark:text-white";
    icon = "fa-triangle-exclamation text-amber-500";
  }

  toast.className = `alert-banner flex items-start gap-3 p-4 rounded-xl shadow-xl border-l-4 w-80 glass-panel pointer-events-auto ${colors}`;
  toast.innerHTML = `
    <div class="text-lg mt-0.5"><i class="fa-solid ${icon}"></i></div>
    <div>
      <h4 class="font-bold text-xs">${title}</h4>
      <p class="text-[10px] text-slate-400 mt-1">${message}</p>
    </div>
  `;

  document.getElementById("toast-container").appendChild(toast);
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-x-10");
    toast.style.transition = "all 0.4s ease";
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// Listening for app.js internal budget event alerts
window.addEventListener("eb_new_notification", (e) => {
  const noti = e.detail;
  showToast(noti.title, noti.message, noti.type === "budget" ? "danger" : "success");
});

// Render UI Components on DOM Loaded
document.addEventListener("DOMContentLoaded", () => {
  // 1. Instantly inject and show the premium splash screen if not shown in this session
  const showSplash = !sessionStorage.getItem("eb_splash_shown");
  const splashStartTime = Date.now();
  let splashElement = null;

  if (showSplash) {
    splashElement = document.createElement("div");
    splashElement.id = "app-splash-screen";
    splashElement.className = "splash-screen";
    splashElement.innerHTML = `
      <div class="splash-logo-glow"></div>
      <div class="splash-logo-container">
        <i class="fa-solid fa-book-bookmark text-white text-4xl"></i>
      </div>
      <h1 class="splash-title">ExpenseBook Pro</h1>
      <p class="splash-subtitle">Smart Wealth Management</p>
      <div class="splash-loader-bar">
        <div class="splash-loader-progress"></div>
      </div>
      <div class="absolute bottom-6 text-center flex flex-col items-center gap-2">
        <div style="width:64px;height:64px;border-radius:50%;overflow:hidden;border:2.5px solid rgba(99,102,241,0.7);box-shadow:0 0 0 4px rgba(99,102,241,0.15),0 8px 24px rgba(79,70,229,0.35);flex-shrink:0;">
          <img src="IMAGE.jpeg" alt="Thakkar Darshan" style="width:100%;height:100%;object-fit:cover;object-position:top;" />
        </div>
        <p class="text-[10px] font-bold text-slate-500/80 uppercase tracking-[2px]">Developed by Thakkar Darshan</p>
      </div>
    `;
    document.body.appendChild(splashElement);
    sessionStorage.setItem("eb_splash_shown", "true");
  }

  function hideSplash() {
    if (!splashElement) return;
    const elapsed = Date.now() - splashStartTime;
    const remainingTime = Math.max(0, 2500 - elapsed);
    setTimeout(() => {
      splashElement.classList.add("fade-out");
      setTimeout(() => {
        splashElement.remove();
      }, 500);
    }, remainingTime);
  }

  let isInitialAuthCheck = true;

  // Inject glassmorphism background orbs for inner dashboard/detail pages
  if (!document.getElementById("glass-bg-orbs") && !window.location.href.includes("index.html")) {
    const orbs = document.createElement("div");
    orbs.id = "glass-bg-orbs";
    orbs.className = "pointer-events-none fixed inset-0 overflow-hidden";
    orbs.style.zIndex = "1";
    orbs.innerHTML = `
      <div class="absolute w-[500px] h-[500px] rounded-full opacity-30 dark:opacity-45" style="background: radial-gradient(circle, rgba(79, 70, 229, 0.45) 0%, rgba(168, 85, 247, 0) 70%); top: -10%; left: -10%; filter: blur(95px); animation: pulseOrb 15s ease-in-out infinite alternate;"></div>
      <div class="absolute w-[550px] h-[550px] rounded-full opacity-25 dark:opacity-40" style="background: radial-gradient(circle, rgba(244, 63, 94, 0.35) 0%, rgba(225, 29, 72, 0) 70%); bottom: -15%; right: -10%; filter: blur(95px); animation: pulseOrb 15s ease-in-out infinite alternate-reverse; animation-delay: -7.5s;"></div>
    `;
    document.body.appendChild(orbs);
  }

  // Inject font awesome & google font if missing
  if (!document.getElementById("font-awesome-cdn")) {
    const fa = document.createElement("link");
    fa.id = "font-awesome-cdn";
    fa.rel = "stylesheet";
    fa.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    document.head.appendChild(fa);
  }

  if (!document.getElementById("google-font-outfit")) {
    const gf = document.createElement("link");
    gf.id = "google-font-outfit";
    gf.rel = "stylesheet";
    gf.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap";
    document.head.appendChild(gf);
  }

  const href = window.location.href;
  const isAuthPage = href.includes("index.html") || href.endsWith("8000/") || href.endsWith("8000") || (href.endsWith("/") && !href.includes(".html"));

  // Render layouts immediately using local cached session for instantaneous rendering
  renderNavigation();
  window.ExpenseBook.applySettings();
  initAIChatAssistant();
  initMobileMenuDrawer();

  // Redirect immediately if not logged in and not on auth portal to prevent content flashes
  const activeSession = localStorage.getItem("eb_active_session");
  if (!activeSession && !isAuthPage) {
    window.location.href = "index.html";
    return;
  }

  // Load Firebase scripts dynamically in background, completely non-blocking
  loadFirebaseSDKs().then(() => {
    // Handle Magic Email Link Sign-In (Passwordless Auth)
    if (window.firebase && window.firebase.auth().isSignInWithEmailLink(window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) {
        email = window.prompt('Please provide your email for confirmation');
      }
      if (email) {
        if (typeof showToast === "function") {
          showToast("Signing In", "Confirming email link...", "info");
        }
        window.firebase.auth().signInWithEmailLink(email, window.location.href)
          .then(() => {
            window.localStorage.removeItem('emailForSignIn');
          })
          .catch((error) => {
            if (typeof showToast === "function") {
              showToast("Auth Error", error.message, "danger");
            }
          });
      }
    }

    window.firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        // Build active session
        const sessionUser = { email: user.email, name: user.displayName || user.email.split('@')[0], uid: user.uid };
        const oldSession = localStorage.getItem("eb_active_session");
        localStorage.setItem("eb_active_session", JSON.stringify(sessionUser));

        // Sync authenticated user details to local profile immediately
        let localProfile = JSON.parse(localStorage.getItem("eb_profile"));
        let profileUpdated = false;
        if (!localProfile) {
          localProfile = {
            name: sessionUser.name,
            email: sessionUser.email,
            phone: "",
            photo: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22black%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2235%22%20r%3D%2218%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M20%2085c0-20%2015-30%2030-30s30%2010%2030%2030z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E",
            currency: "₹",
            language: "en"
          };
          localStorage.setItem("eb_profile", JSON.stringify(localProfile));
          profileUpdated = true;
        } else {
          let updated = false;
          // Only update email if it changed or was empty
          if (!localProfile.email || localProfile.email !== sessionUser.email) {
            localProfile.email = sessionUser.email;
            updated = true;
          }
          // Only update name if it is empty, missing, or set to default 'New User'
          if (!localProfile.name || localProfile.name === "New User") {
            localProfile.name = sessionUser.name;
            updated = true;
          }
          if (updated) {
            localStorage.setItem("eb_profile", JSON.stringify(localProfile));
            profileUpdated = true;
          }
        }

        // Redirect immediately if on auth page
        if (isAuthPage) {
          window.location.href = "dashboard.html";
          return;
        }

        // Redraw navigation sidebar/header details only if updated/fresh session
        if (profileUpdated || !oldSession) {
          renderNavigation();
        }

        // Sync from Cloud Firestore in background
        window.ExpenseBook.syncFromFirebase(user.uid).then(() => {
          // Trigger silent active view reload to display latest synchronized cloud data
          triggerPageReload();
        }).catch(err => {
          console.warn("Background Firestore sync failed:", err);
        }).finally(() => {
          if (isInitialAuthCheck) {
            isInitialAuthCheck = false;
            hideSplash();
          }
        });

      } else {
        localStorage.removeItem("eb_active_session");
        if (isInitialAuthCheck) {
          isInitialAuthCheck = false;
          hideSplash();
        }
        if (!isAuthPage) {
          window.location.href = "index.html";
        }
      }
    });
  }).catch((err) => {
    console.error("Firebase loading failed, running in offline fallback mode:", err);
    if (isInitialAuthCheck) {
      isInitialAuthCheck = false;
      hideSplash();
    }
    if (!isAuthPage && !window.ExpenseBook.getCurrentUser()) {
      window.location.href = "index.html";
    }
  });
});

// --- AUTO LOGOUT ON INACTIVITY (30 minutes) ---
(function initIdleAutoLogout() {
  const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
  let idleTimer = null;

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      const href = window.location.href;
      const isAuthPage = href.includes("index.html") || href.endsWith("/");
      if (!isAuthPage && localStorage.getItem("eb_active_session")) {
        // Clear session and redirect
        localStorage.removeItem("eb_active_session");
        sessionStorage.clear();
        if (typeof showToast === "function") {
          showToast("Session Expired", "Aap 30 minutes se inactive hain. Please login karein.", "warning");
        }
        setTimeout(() => { window.location.href = "index.html"; }, 1500);
      }
    }, IDLE_TIMEOUT_MS);
  }

  // Listen to any user activity
  ["mousemove", "mousedown", "keydown", "touchstart", "scroll", "click"].forEach(event => {
    document.addEventListener(event, resetIdleTimer, { passive: true });
  });

  // Start timer on load
  resetIdleTimer();
})();

// --- GLOBAL ADD TRANSACTION MODAL IN MOBILE VIEW ---
function openQuickTransactionModal() {
  // Check if we are on dashboard/expenses/income
  // Redirect to dashboard with parameter to open add modal, or we can build a simple modal insertion
  if (document.getElementById("quick-add-modal")) {
    document.getElementById("quick-add-modal").classList.remove("hidden");
  } else {
    // If not declared, create modal on the fly
    const modalHTML = `
      <div id="quick-add-modal" class="fixed inset-0 modal-backdrop flex items-center justify-center p-4 z-50">
        <div class="w-full max-w-md glass-panel rounded-3xl p-6 modal-content-anim">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-lg text-slate-800 dark:text-white">Add Transaction</h3>
            <button onclick="document.getElementById('quick-add-modal').classList.add('hidden')" class="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white">
              <i class="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>
          
          <form id="quick-add-form" onsubmit="handleQuickAdd(event)" class="flex flex-col h-full overflow-hidden">
            <div class="modal-form-body space-y-4">
              <div>
                <label class="block text-xs font-semibold text-slate-400 uppercase mb-1">Transaction Type</label>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" onclick="selectQuickType('expense')" id="btn-quick-exp" class="py-2.5 rounded-xl text-sm font-semibold border-2 border-red-500/20 bg-red-500/10 text-red-500 shadow-md shadow-red-500/10">Expense</button>
                  <button type="button" onclick="selectQuickType('income')" id="btn-quick-inc" class="py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-800 text-slate-500">Income</button>
                </div>
                <input type="hidden" id="quick-tx-type" value="expense">
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-400 uppercase mb-1">Title</label>
                <input type="text" id="quick-tx-title" required class="w-full custom-input px-4 py-2.5 text-sm" placeholder="e.g. Shopping Bag">
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-400 uppercase mb-1">Amount</label>
                  <input type="number" step="0.01" id="quick-tx-amount" required class="w-full custom-input px-4 py-2.5 text-sm" placeholder="0.00">
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-400 uppercase mb-1">Date</label>
                  <input type="date" id="quick-tx-date" required class="w-full custom-input px-4 py-2.5 text-sm">
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-400 uppercase mb-1">Category</label>
                  <select id="quick-tx-cat" class="w-full custom-input px-4 py-2.5 text-sm">
                    <!-- Will be loaded dynamically -->
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-400 uppercase mb-1">Payment Method</label>
                  <select id="quick-tx-method" class="w-full custom-input px-4 py-2.5 text-sm">
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="UPI">UPI/Digital Wallet</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-400 uppercase mb-1">Notes</label>
                <textarea id="quick-tx-notes" class="w-full custom-input px-4 py-2 text-sm h-16" placeholder="Optional notes..."></textarea>
              </div>
            </div>

            <div class="modal-form-footer">
              <button type="submit" class="w-full py-3 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 hover:from-indigo-500 text-white font-bold shadow-lg shadow-indigo-500/20 text-sm">Add Transaction</button>
            </div>
          </form>
        </div>
      </div>
    `;
    const container = document.createElement("div");
    container.innerHTML = modalHTML;
    document.body.appendChild(container);
    
    // Set date to today
    document.getElementById("quick-tx-date").value = new Date().toISOString().split('T')[0];
    populateQuickCategories();
  }
}

function selectQuickType(type) {
  const isExp = type === 'expense';
  const expBtn = document.getElementById("btn-quick-exp");
  const incBtn = document.getElementById("btn-quick-inc");
  const typeField = document.getElementById("quick-tx-type");

  typeField.value = type;
  if (isExp) {
    expBtn.className = "py-2.5 rounded-xl text-sm font-semibold border-2 border-red-500/20 bg-red-500/10 text-red-500 shadow-md shadow-red-500/10";
    incBtn.className = "py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-800 text-slate-500";
  } else {
    incBtn.className = "py-2.5 rounded-xl text-sm font-semibold border-2 border-emerald-500/20 bg-emerald-500/10 text-emerald-500 shadow-md shadow-emerald-500/10";
    expBtn.className = "py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-800 text-slate-500";
  }
  populateQuickCategories();
}

function populateQuickCategories() {
  const type = document.getElementById("quick-tx-type").value;
  const select = document.getElementById("quick-tx-cat");
  let options = "";

  if (type === "expense") {
    const cats = ["Food", "Travel", "Shopping", "Bills", "Education", "Entertainment", "Health", "Business", "Rent", "Fuel", "EMI", "Other"];
    cats.forEach(c => options += `<option value="${c}">${c}</option>`);
  } else {
    const sources = ["Salary", "Business Income", "Freelance Income", "Bonus", "Other Income"];
    sources.forEach(s => options += `<option value="${s}">${s}</option>`);
  }
  select.innerHTML = options;
}

function handleQuickAdd(e) {
  e.preventDefault();
  const submitBtn = e.target.querySelector("button[type='submit']");
  if (submitBtn) {
    if (submitBtn.disabled) return;
    submitBtn.disabled = true;
  }

  const tx = {
    title: document.getElementById("quick-tx-title").value,
    amount: parseFloat(document.getElementById("quick-tx-amount").value),
    date: document.getElementById("quick-tx-date").value,
    category: document.getElementById("quick-tx-cat").value,
    paymentMethod: document.getElementById("quick-tx-method").value,
    notes: document.getElementById("quick-tx-notes").value,
    type: document.getElementById("quick-tx-type").value,
    billImage: ""
  };

  window.ExpenseBook.addTransaction(tx);
  document.getElementById("quick-add-modal").classList.add("hidden");
  showToast("Success", "Transaction added successfully!", "success");
  
  // Refresh page data if reload trigger exists
  if (typeof loadDashboardData === "function") loadDashboardData();
  else if (typeof loadExpensesData === "function") loadExpensesData();
  else if (typeof loadIncomeData === "function") loadIncomeData();
  else if (typeof renderCalendar === "function") renderCalendar();
  
  // Reset form
  document.getElementById("quick-add-form").reset();
  if (submitBtn) {
    submitBtn.disabled = false;
  }
}

// --- AI CHAT ASSISTANT WIDGET ---
function initAIChatAssistant() {
  const href = window.location.href;
  const isAuthPage = href.includes("index.html") || href.endsWith("8000/") || href.endsWith("8000") || (href.endsWith("/") && !href.includes(".html"));
  if (isAuthPage) return; // Don't run on login portal

  if (document.getElementById("ai-chat-trigger")) return; // Prevent duplicate instantiation

  // 1. Create floating bubble trigger
  const trigger = document.createElement("div");
  trigger.id = "ai-chat-trigger";
  trigger.className = "ai-trigger-pulse";
  trigger.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i>`;
  document.body.appendChild(trigger);

  // 2. Create glassmorphism chat window
  const chatWindow = document.createElement("div");
  chatWindow.id = "ai-chat-window";
  chatWindow.className = "glass-panel";
  chatWindow.innerHTML = `
    <!-- Header -->
    <div class="ai-chat-header">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs shadow-md">
          <i class="fa-solid fa-robot"></i>
        </div>
        <div>
          <h4 class="font-extrabold text-sm text-slate-800 dark:text-white">FinAI Assistant</h4>
          <p class="text-[8px] text-indigo-500 dark:text-indigo-400 font-bold leading-none">Developed by Thakkar Darshan</p>
          <div class="flex items-center gap-1 mt-0.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Online</span>
          </div>
        </div>
      </div>
      <button id="ai-chat-close" class="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white transition">
        <i class="fa-solid fa-xmark text-base"></i>
      </button>
    </div>

    <!-- Chat Body -->
    <div class="ai-chat-body" id="ai-chat-body-list">
      <div class="ai-msg-bubble ai-msg-assistant">
        Hello! I am <strong>FinAI</strong>, your personal financial assistant (Developed by <strong>Thakkar Darshan</strong>). Ask me questions about your budgets, transactions, savings, or ask for dynamic recommendations.
      </div>
    </div>

    <!-- Suggestions area -->
    <div class="flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-none" style="flex-shrink: 0; -webkit-overflow-scrolling: touch; mask-image: linear-gradient(to right, white 85%, transparent 100%);">
      <button class="ai-chip bg-indigo-600/10 text-indigo-500 border border-indigo-500/20 font-bold" onclick="window.toggleAITemplatesPanel(true)"><i class="fa-solid fa-list-ul"></i> Templates</button>
      <button class="ai-chip" onclick="window.handleAISuggest('balance')">₹ Balance Summary</button>
      <button class="ai-chip" onclick="window.handleAISuggest('breakdown')">₹ Category Spend</button>
      <button class="ai-chip" onclick="window.handleAISuggest('savings')">₹ Savings Goals</button>
      <button class="ai-chip" onclick="window.handleAISuggest('tip')">₹ Financial Health Advice</button>
      <button class="ai-chip" onclick="window.handleAISuggest('review')">⭐ Rate FinAI</button>
    </div>

    <!-- Input Footer -->
    <div class="ai-chat-footer">
      <form id="ai-chat-form" class="flex gap-2 items-center" onsubmit="window.handleAIChatSubmit(event)">
        <input type="text" id="ai-chat-input" class="flex-1 custom-input px-3 py-2 text-xs" placeholder="Ask FinAI something..." required autocomplete="off">
        <button type="submit" class="w-8 h-8 rounded-lg bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 active:scale-95 transition-all">
          <i class="fa-solid fa-paper-plane text-xs"></i>
        </button>
      </form>
    </div>

    <!-- Templates Library Panel (Sliding drawer) -->
    <div id="ai-templates-panel" class="ai-templates-drawer">
      <div class="ai-templates-header">
        <h4 class="font-extrabold text-sm text-slate-800 dark:text-white flex items-center gap-1.5">
          <i class="fa-solid fa-wand-magic-sparkles text-indigo-500"></i> Suggestion Templates
        </h4>
        <button onclick="window.toggleAITemplatesPanel(false)" class="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white transition">
          <i class="fa-solid fa-xmark text-base"></i>
        </button>
      </div>
      <div class="px-3 py-2 border-b border-slate-100 dark:border-slate-800/40">
        <input type="text" id="ai-templates-search" class="w-full custom-input px-3 py-1.5 text-xs" placeholder="Search templates..." oninput="window.filterAITemplates()">
      </div>
      <div class="ai-templates-body" id="ai-templates-body-list">
        <!-- Loaded dynamically -->
      </div>
    </div>
  `;
  document.body.appendChild(chatWindow);

  // 3. Setup event listeners
  trigger.addEventListener("click", () => {
    chatWindow.classList.toggle("open");
    if (chatWindow.classList.contains("open")) {
      const input = document.getElementById("ai-chat-input");
      if (input) input.focus();
      trigger.classList.remove("ai-trigger-pulse");
      scrollAIChatToBottom();
    } else {
      trigger.classList.add("ai-trigger-pulse");
    }
  });

  document.getElementById("ai-chat-close").addEventListener("click", () => {
    chatWindow.classList.remove("open");
    trigger.classList.add("ai-trigger-pulse");
  });
}

function scrollAIChatToBottom() {
  const list = document.getElementById("ai-chat-body-list");
  if (list) {
    list.scrollTop = list.scrollHeight;
  }
}

function handleAISuggest(type) {
  let prompt = "";
  if (type === 'balance') prompt = "Show my balance summary";
  else if (type === 'breakdown') prompt = "Give me a category spending breakdown";
  else if (type === 'savings') prompt = "Show my savings goals progress";
  else if (type === 'tip') prompt = "Give me a financial health tip";
  else if (type === 'review') prompt = "I want to give feedback/rate FinAI";

  const input = document.getElementById("ai-chat-input");
  if (input) {
    input.value = prompt;
    document.getElementById("ai-chat-form").dispatchEvent(new Event('submit'));
  }
}

function handleAIChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("ai-chat-input");
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  // Append user message
  appendAIChatMessage(text, 'user');
  input.value = "";

  // Show typing indicator
  showAITypingIndicator();

  // Simulate AI typing delay
  setTimeout(() => {
    hideAITypingIndicator();
    const reply = generateAIResponse(text);
    appendAIChatMessage(reply, 'assistant');
  }, 1000);
}

function appendAIChatMessage(text, sender) {
  const list = document.getElementById("ai-chat-body-list");
  if (!list) return;

  const msg = document.createElement("div");
  msg.className = `ai-msg-bubble ${sender === 'user' ? 'ai-msg-user' : 'ai-msg-assistant'}`;
  msg.innerHTML = text.replace(/\n/g, '<br>');
  list.appendChild(msg);
  scrollAIChatToBottom();
}

function showAITypingIndicator() {
  const list = document.getElementById("ai-chat-body-list");
  if (!list) return;

  if (document.getElementById("ai-typing")) return;

  const indicator = document.createElement("div");
  indicator.id = "ai-typing";
  indicator.className = "ai-msg-bubble ai-msg-assistant ai-typing-indicator";
  indicator.innerHTML = `
    <span class="ai-typing-dot"></span>
    <span class="ai-typing-dot"></span>
    <span class="ai-typing-dot"></span>
  `;
  list.appendChild(indicator);
  scrollAIChatToBottom();
}

function hideAITypingIndicator() {
  const ind = document.getElementById("ai-typing");
  if (ind) ind.remove();
}

function generateAIResponse(query) {
  const q = query.toLowerCase().trim();
  const db = window.ExpenseBook;
  if (!db) return "Sorry, I can't access the database right now.";

  const txs = db.getTransactions() || [];
  const budgets = db.getBudgets() || { monthlyOverall: 0, weeklyOverall: 0, categories: {} };
  const savings = db.getSavingsGoals() || [];

  // Helper formatting currency
  const formatVal = (val) => "₹" + parseFloat(val || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // 1. General Balance & Overview Rules
  if (q.includes("how many transactions") || q.includes("number of transactions") || q.includes("transactions recorded?")) {
    return `You have recorded a total of <strong>${txs.length}</strong> transaction(s) in your local database.`;
  }

  if (q.includes("average transaction")) {
    if (txs.length === 0) return "You have no transactions to calculate an average.";
    const total = txs.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
    const avg = total / txs.length;
    return `Your average transaction value is <strong>${formatVal(avg)}</strong> across all recorded items.`;
  }

  if (q.includes("latest transaction") || q.includes("recent transaction") || q.includes("last transaction")) {
    if (txs.length === 0) return "You have no transactions recorded yet.";
    const sorted = [...txs].sort((a, b) => new Date(b.date) - new Date(a.date));
    const latest = sorted[0];
    return `Here is your latest transaction details:<br><br>
    📝 Title: <strong>${latest.title}</strong><br>
    💰 Amount: <strong>${formatVal(latest.amount)}</strong> (${latest.type.toUpperCase()})<br>
    📅 Date: <strong>${latest.date}</strong><br>
    💳 Method: <strong>${latest.paymentMethod || '-'}</strong>`;
  }

  if (q.includes("highest expense") || q.includes("highest spending") || q.includes("highest spend") || q.includes("spent most")) {
    const expensesList = txs.filter(t => t.type === 'expense');
    if (expensesList.length === 0) return "No expense transactions recorded yet.";
    const highest = expensesList.sort((a, b) => parseFloat(b.amount || 0) - parseFloat(a.amount || 0))[0];
    return `Your highest recorded expense is <strong>${formatVal(highest.amount)}</strong> on <strong>"${highest.title}"</strong> (Category: ${highest.category}, Date: ${highest.date}).`;
  }

  if (q.includes("lowest expense") || q.includes("lowest spending") || q.includes("lowest spend")) {
    const expensesList = txs.filter(t => t.type === 'expense');
    if (expensesList.length === 0) return "No expense transactions recorded yet.";
    const lowest = expensesList.sort((a, b) => parseFloat(a.amount || 0) - parseFloat(b.amount || 0))[0];
    return `Your lowest recorded expense is <strong>${formatVal(lowest.amount)}</strong> on <strong>"${lowest.title}"</strong> (Category: ${lowest.category}, Date: ${lowest.date}).`;
  }

  // Check individual category spent
  const categoriesList = ["Food", "Travel", "Shopping", "Bills", "Rent", "Entertainment", "Health", "Education", "Business", "Fuel", "EMI", "Other"];
  for (let cat of categoriesList) {
    if (q.includes("how much did i spend on " + cat.toLowerCase()) || (q.includes("spend on") && q.includes(cat.toLowerCase())) || (q.includes("spent on") && q.includes(cat.toLowerCase()))) {
      let catSpent = 0;
      txs.forEach(t => {
        if (t.type === 'expense' && t.category.toLowerCase() === cat.toLowerCase()) {
          catSpent += parseFloat(t.amount || 0);
        }
      });
      return `You have spent <strong>${formatVal(catSpent)}</strong> on <strong>${cat}</strong> transactions.`;
    }
  }

  if (q.includes("highest spending category") || q.includes("top category") || q.includes("most spent category")) {
    const cats = {};
    let totalExp = 0;
    txs.forEach(t => {
      if (t.type === 'expense') {
        const amt = parseFloat(t.amount || 0);
        cats[t.category] = (cats[t.category] || 0) + amt;
        totalExp += amt;
      }
    });
    if (totalExp === 0) return "No expense transactions recorded yet.";
    const sorted = Object.keys(cats).sort((a,b) => cats[b] - cats[a]);
    const top = sorted[0];
    return `Your highest spending category is <strong>${top}</strong>, with a total of <strong>${formatVal(cats[top])}</strong> spent (${((cats[top]/totalExp)*100).toFixed(0)}% of total expenses).`;
  }

  if (q.includes("lowest spending category") || q.includes("bottom category")) {
    const cats = {};
    txs.forEach(t => {
      if (t.type === 'expense') {
        cats[t.category] = (cats[t.category] || 0) + parseFloat(t.amount || 0);
      }
    });
    if (Object.keys(cats).length === 0) return "No expense transactions recorded yet.";
    const sorted = Object.keys(cats).sort((a,b) => cats[a] - cats[b]);
    const bottom = sorted[0];
    return `Your lowest spending category is <strong>${bottom}</strong>, with a total of <strong>${formatVal(cats[bottom])}</strong> spent.`;
  }

  if (q.includes("balance") || q.includes("summary") || q.includes("total") || q.includes("income") || q.includes("expense") || q.includes("spent") || q.includes("cash status") || q.includes("saving money")) {
    let totalIncome = 0;
    let totalExpense = 0;
    
    txs.forEach(t => {
      const amt = parseFloat(t.amount || 0);
      if (t.type === 'income') totalIncome += amt;
      else if (t.type === 'expense') totalExpense += amt;
    });
    
    const netBalance = totalIncome - totalExpense;

    if (q.includes("income") && !q.includes("expense")) {
      return `Your total recorded income is <strong>${formatVal(totalIncome)}</strong> across all transactions.`;
    }
    if (q.includes("expense") && !q.includes("income") && !q.includes("balance")) {
      return `Your total recorded expenses stand at <strong>${formatVal(totalExpense)}</strong>. Let me know if you want a category breakdown!`;
    }

    return `Here is your financial status summary:<br><br>
    📈 Total Income: <strong>${formatVal(totalIncome)}</strong><br>
    📉 Total Expenses: <strong>${formatVal(totalExpense)}</strong><br>
    💎 Net Balance: <strong>${formatVal(netBalance)}</strong>${netBalance < 0 ? ' (Outflow is higher than income!)' : ''}`;
  }

  // 2. Category spending breakdown
  if (q.includes("category") || q.includes("breakdown") || q.includes("where did i")) {
    const cats = {};
    let totalExp = 0;
    txs.forEach(t => {
      if (t.type === 'expense') {
        const amt = parseFloat(t.amount || 0);
        cats[t.category] = (cats[t.category] || 0) + amt;
        totalExp += amt;
      }
    });

    if (totalExp === 0) {
      return "You have no recorded expenses to break down yet!";
    }

    let reply = "Here is your category spending breakdown:<br><br>";
    Object.keys(cats).sort((a,b) => cats[b] - cats[a]).forEach(c => {
      const amt = cats[c];
      const pct = ((amt / totalExp) * 100).toFixed(0);
      reply += `▫️ <strong>${c}</strong>: ${formatVal(amt)} (${pct}%)<br>`;
    });
    reply += `<br>💰 Total spent: <strong>${formatVal(totalExp)}</strong>`;
    return reply;
  }

  // 3. Category budget progress matching
  if (q.includes("budget progress") || q.includes("category budget")) {
    const catsList = ["Food", "Travel", "Shopping", "Bills", "Rent", "Entertainment", "Health"];
    let matchedCat = null;
    catsList.forEach(c => {
      if (q.includes(c.toLowerCase())) matchedCat = c;
    });

    if (matchedCat) {
      const limit = budgets.categories[matchedCat] || 0;
      let spent = 0;
      const currentDate = new Date();
      const curYear = currentDate.getFullYear();
      const curMonth = currentDate.getMonth();

      txs.forEach(t => {
        if (t.type === 'expense' && t.category === matchedCat) {
          const d = new Date(t.date);
          if (d.getFullYear() === curYear && d.getMonth() === curMonth) {
            spent += parseFloat(t.amount || 0);
          }
        }
      });

      if (limit === 0) {
        return `You haven't set a budget limit for <strong>${matchedCat}</strong>. You spent <strong>${formatVal(spent)}</strong> in this category this month.`;
      }

      const pct = ((spent / limit) * 100).toFixed(0);
      return `📅 <strong>${matchedCat} Budget Progress</strong><br><br>
      Limit: <strong>${formatVal(limit)}</strong><br>
      Spent: <strong>${formatVal(spent)}</strong> (${pct}%)<br>
      Remaining: <strong>${formatVal(Math.max(0, limit - spent))}</strong>`;
    }
  }

  // 4. Budget Limits check
  if (q.includes("budget") || q.includes("limit") || q.includes("exceed")) {
    const overall = budgets.monthlyOverall || 0;
    let totalSpentThisMonth = 0;
    const currentDate = new Date();
    const curYear = currentDate.getFullYear();
    const curMonth = currentDate.getMonth();

    txs.forEach(t => {
      if (t.type === 'expense') {
        const d = new Date(t.date);
        if (d.getFullYear() === curYear && d.getMonth() === curMonth) {
          totalSpentThisMonth += parseFloat(t.amount || 0);
        }
      }
    });

    const percent = overall > 0 ? ((totalSpentThisMonth / overall) * 100).toFixed(0) : 0;
    let advice = "";
    if (percent >= 100) advice = "⚠️ You have exceeded your budget! Consider cutting down non-essential expenses.";
    else if (percent >= 85) advice = "⚠️ Warning: You have used over 85% of your monthly budget limit!";
    else advice = "👍 Good job! You are well within your monthly limits.";

    return `📅 <strong>Monthly Budget Status</strong><br><br>
    Limit: <strong>${formatVal(overall)}</strong><br>
    Spent: <strong>${formatVal(totalSpentThisMonth)}</strong> (${percent}%)<br><br>
    ${advice}`;
  }

  // 5. Savings Goals
  if (q.includes("savings") || q.includes("goals") || q.includes("saving") || q.includes("target")) {
    if (savings.length === 0) {
      return "You haven't set up any savings goals yet. Add one in the Savings page!";
    }

    let reply = "Here is your savings progress:<br><br>";
    savings.forEach(g => {
      const current = parseFloat(g.currentSavings || 0);
      const target = parseFloat(g.targetAmount || 0);
      const pct = target > 0 ? ((current / target) * 100).toFixed(0) : 0;
      reply += `🎯 <strong>${g.title || g.name}</strong><br>
      Progress: ${formatVal(current)} / ${formatVal(target)} (<strong>${pct}%</strong>)<br><br>`;
    });
    return reply;
  }

  // 6. Informational / Educational Financial Health Rules
  if (q.includes("50/30/20") || q.includes("rule of budgeting")) {
    return `💡 <strong>The 50/30/20 Budgeting Rule:</strong><br><br>
    This is a simple financial rule of thumb to divide your after-tax income into three spending categories:<br>
    🔹 <strong>50% Needs</strong>: Essential expenses like rent, bills, groceries, and debt payments.<br>
    🔹 <strong>30% Wants</strong>: Non-essential spends like dining out, shopping, hobbies, and subscriptions.<br>
    🔹 <strong>20% Savings</strong>: Contributing to savings goals, emergency fund, investments, or retirement pots.`;
  }

  if (q.includes("emergency fund")) {
    return `💡 <strong>Building an Emergency Fund:</strong><br><br>
    An emergency fund is money set aside to cover life's unexpected expenses (medical, car repairs, job loss). Guidelines:<br>
    1. <strong>Target size</strong>: Aim to accumulate 3 to 6 months of living expenses.<br>
    2. <strong>Liquidity</strong>: Keep it in a separate, easily accessible savings account, not tied up in stocks/lock-ins.<br>
    3. <strong>Consistency</strong>: Automate a set amount (e.g., 5-10% of monthly income) until the target is met.`;
  }

  if (q.includes("compound interest")) {
    return `💡 <strong>Compound Interest Explained:</strong><br><br>
    Compound interest is the interest you earn on interest. It means your money grows exponentially over time because you earn interest not only on your initial principal but also on the interest that accumulates.<br><br>
    Albert Einstein famously called it the "Eighth Wonder of the World." The earlier you start saving and investing, the more time compounding has to work its magic!`;
  }

  if (q.includes("impulse buying") || q.includes("avoid buying") || q.includes("cut shopping")) {
    return `💡 <strong>Tips to Avoid Impulse Buying:</strong><br><br>
    1. <strong>The 24-Hour Rule</strong>: Wait 24 hours before making any non-essential purchase. Often, the urge passes.<br>
    2. <strong>Make a Shopping List</strong>: Buy only what is on your list, and stick to it strictly.<br>
    3. <strong>Calculate in Work Hours</strong>: Divide the item price by your hourly wage to see if it's worth the hours of work.<br>
    4. <strong>Unsubscribe from Promos</strong>: Keep marketing emails out of your inbox to reduce temptation.`;
  }

  if (q.includes("investing") || q.includes("invest") || q.includes("mutual fund") || q.includes("sip")) {
    return `💡 <strong>Simple Rules for Investing:</strong><br><br>
    1. <strong>Start Early</strong>: Leverage compounding as early as possible.<br>
    2. <strong>Diversification</strong>: Spread your money across different assets (Mutual funds, ETFs, fixed income) to reduce risk.<br>
    3. <strong>Invest what you don't need immediately</strong>: Only invest money you won't need for the next 3 to 5 years.<br>
    4. <strong>Consistent SIPs</strong>: Regular monthly investments help average out market volatility (Rupee Cost Averaging).`;
  }

  if (q.includes("debt") || q.includes("pay off")) {
    return `💡 <strong>Strategies for Paying Off Debt:</strong><br><br>
    🔹 <strong>Debt Avalanche</strong>: Pay off debts with the highest interest rates first. This saves the most money mathematically.<br>
    🔹 <strong>Debt Snowball</strong>: Pay off the smallest debts first. This gives quick psychological wins and builds momentum.`;
  }

  if (q.includes("reduce bills") || q.includes("reduce monthly bills") || q.includes("cut expenses")) {
    return `💡 <strong>Tips to Cut Monthly Expenses & Bills:</strong><br><br>
    1. <strong>Audit Subscriptions</strong>: Cancel streaming, apps, or memberships not used in 30 days.<br>
    2. <strong>Shop Around for Insurance</strong>: Compare provider rates for utilities or insurance policies annually.<br>
    3. <strong>Reduce Energy Leaks</strong>: Unplug idle devices, adjust thermostat levels, and switch to LED bulbs.<br>
    4. <strong>Meal Plan</strong>: Planning meals reduces grocery waste and saves on takeaway charges.`;
  }

  // 7. Tips & Advice
  if (q.includes("tip") || q.includes("advice") || q.includes("suggest") || q.includes("help") || q.includes("recommend")) {
    const tips = [
      "Track every expense, no matter how small. Small daily spends on coffee or snacks add up significantly over a month.",
      "Follow the 50/30/20 rule: Allocate 50% of income to Needs, 30% to Wants, and 20% to Savings or paying off debt.",
      "Check your category breakdown regularly. If Food or Shopping represents more than 20% of your outflow, try to set category budget limits.",
      "Automate your savings! Transfer 10% of your income to a separate savings pot or investment account immediately upon receiving your salary.",
      "Review your recurring bills and subscription services. Cancel any subscriptions you haven't used in the past 30 days."
    ];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    return `💡 <strong>Financial Health Tip:</strong><br><br>${randomTip}`;
  }

  // Conversational greetings
  if (q.includes("hi") || q.includes("hello") || q.includes("hey") || q.includes("greetings")) {
    return "Hi there! I am FinAI, your ExpenseBook Pro assistant. How can I help you manage your finances today?";
  }
  if (q.includes("thank") || q.includes("thanks")) {
    return "You're very welcome! If you need more insights into your transactions or savings, just ask.";
  }

  // 8. User Reviews & Rating Flow
  if (q.includes("review") || q.includes("rate") || q.includes("feedback") || q.includes("star")) {
    return `<div id="ai-rating-form-block" class="space-y-1">
      <strong>⭐ Rate FinAI</strong><br>
      We value your feedback! Rate your experience:<br>
      <div class="flex gap-2 my-2 justify-center" id="ai-rating-stars-container">
        <i class="fa-solid fa-star text-slate-300 dark:text-slate-600 text-xl cursor-pointer transition hover:scale-110" onclick="window.setAIChatRating(1)" data-star="1"></i>
        <i class="fa-solid fa-star text-slate-300 dark:text-slate-600 text-xl cursor-pointer transition hover:scale-110" onclick="window.setAIChatRating(2)" data-star="2"></i>
        <i class="fa-solid fa-star text-slate-300 dark:text-slate-600 text-xl cursor-pointer transition hover:scale-110" onclick="window.setAIChatRating(3)" data-star="3"></i>
        <i class="fa-solid fa-star text-slate-300 dark:text-slate-600 text-xl cursor-pointer transition hover:scale-110" onclick="window.setAIChatRating(4)" data-star="4"></i>
        <i class="fa-solid fa-star text-slate-300 dark:text-slate-600 text-xl cursor-pointer transition hover:scale-110" onclick="window.setAIChatRating(5)" data-star="5"></i>
      </div>
      <input type="hidden" id="ai-rating-value" value="0">
      <textarea id="ai-feedback-comment" class="w-full custom-input px-3 py-1.5 text-xs h-12" placeholder="Write comment (optional)..."></textarea>
      <button onclick="window.submitAIChatReview()" class="w-full py-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 hover:from-indigo-500 text-white font-bold text-xs shadow-md transition-all active:scale-95 mt-1">Submit Feedback</button>
    </div>`;
  }

  // Fallback smart tip + explanation
  return `I'm not fully sure how to answer that, but I can help you with your finances! Try asking:<br><br>
  👉 "Show my balance summary"<br>
  👉 "Give me a category spending breakdown"<br>
  👉 "Show my savings goals progress"<br>
  👉 "Give me a financial health tip"`;
}

function setAIChatRating(rating) {
  const container = document.getElementById("ai-rating-stars-container");
  if (!container) return;
  
  const stars = container.querySelectorAll("[data-star]");
  document.getElementById("ai-rating-value").value = rating;

  stars.forEach(star => {
    const starVal = parseInt(star.getAttribute("data-star"));
    if (starVal <= rating) {
      star.classList.remove("text-slate-300", "dark:text-slate-600");
      star.classList.add("text-amber-400");
    } else {
      star.classList.remove("text-amber-400");
      star.classList.add("text-slate-300", "dark:text-slate-600");
    }
  });
}

function submitAIChatReview() {
  const ratingVal = parseInt(document.getElementById("ai-rating-value").value);
  const comment = document.getElementById("ai-feedback-comment").value.trim();

  if (ratingVal === 0) {
    showToast("Rating Required", "Please select at least 1 star!", "danger");
    return;
  }

  // Save to localStorage
  const reviews = JSON.parse(localStorage.getItem("eb_ai_reviews")) || [];
  const newReview = {
    rating: ratingVal,
    comment: comment,
    date: new Date().toISOString().split('T')[0]
  };
  reviews.push(newReview);
  localStorage.setItem("eb_ai_reviews", JSON.stringify(reviews));

  const profile = window.ExpenseBook.getProfile();
  const userName = profile.name || "User";

  // Update DOM container block to success message
  const block = document.getElementById("ai-rating-form-block");
  if (block) {
    block.innerHTML = `
      <div class="text-center py-2 space-y-2">
        <div class="text-3xl">🎉</div>
        <strong>Thank You, ${userName}!</strong>
        <p class="text-xs text-slate-500 dark:text-slate-400">Your review has been successfully saved.</p>
        <div class="flex gap-1 justify-center my-1">
          ${Array.from({ length: ratingVal }).map(() => '<i class="fa-solid fa-star text-amber-400 text-sm"></i>').join('')}
          ${Array.from({ length: 5 - ratingVal }).map(() => '<i class="fa-solid fa-star text-slate-300 dark:text-slate-600 text-sm"></i>').join('')}
        </div>
        ${comment ? `<div class="text-[10px] italic bg-slate-500/5 p-2 rounded-lg text-left">"${comment}"</div>` : ''}
      </div>
    `;
  }
  showToast("Success", "Feedback submitted. Thank you!", "success");
}

// --- AI Chat Suggestion Templates Pool (50 templates categorized) ---
const AI_SUGGESTION_TEMPLATES = [
  {
    category: "General Overview",
    items: [
      "What is my overall net balance?",
      "Show my total recorded income",
      "Show my total recorded expenses",
      "Compare my income vs expenses",
      "How many transactions have I recorded?",
      "What is my cash status summary?",
      "Show my recent transactions list",
      "What is my average transaction amount?",
      "Show my latest transaction details",
      "Am I saving money this month?"
    ]
  },
  {
    category: "Category Spending",
    items: [
      "Give me a category spending breakdown",
      "Show my highest spending category",
      "How much did I spend on Food?",
      "How much did I spend on Travel?",
      "How much did I spend on Shopping?",
      "How much did I spend on Bills?",
      "How much did I spend on Rent?",
      "How much did I spend on Entertainment?",
      "How much did I spend on Health?",
      "Show my lowest spending category"
    ]
  },
  {
    category: "Budgeting & Limits",
    items: [
      "What is my monthly budget status?",
      "What is my weekly limit status?",
      "Am I close to exceeding my monthly budget?",
      "How much budget is remaining for this month?",
      "Show my food category budget progress",
      "Show my travel category budget progress",
      "Show my shopping category budget progress",
      "Show my bills category budget progress",
      "How does my weekly spend average look?",
      "What happens if I exceed my budget?"
    ]
  },
  {
    category: "Savings Goals",
    items: [
      "Show my savings goals progress",
      "How much have I saved towards my active goals?",
      "List all my savings goals targets",
      "Which savings goal is closest to completion?",
      "How much more do I need to save for goals?",
      "Show savings timeline estimates",
      "How can I create a new savings goal?",
      "What is my total target amount for savings?",
      "Explain the difference between savings and budgets",
      "Show my savings percentage of income"
    ]
  },
  {
    category: "Financial Health & Advice",
    items: [
      "Give me a random financial health tip",
      "What is the 50/30/20 rule of budgeting?",
      "How can I reduce my monthly bills?",
      "How to build an emergency fund?",
      "What are some tips to cut shopping expense?",
      "What is compound interest and why is it important?",
      "Explain how to avoid impulse buying",
      "What are simple rules for investing?",
      "How to pay off high-interest debt?",
      "How to plan a weekly expense budget?"
    ]
  }
];

function toggleAITemplatesPanel(show) {
  const panel = document.getElementById("ai-templates-panel");
  if (!panel) return;
  if (show) {
    panel.classList.add("open");
    renderAITemplatesList();
    const searchInput = document.getElementById("ai-templates-search");
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
  } else {
    panel.classList.remove("open");
  }
}

function renderAITemplatesList(filterText = "") {
  const container = document.getElementById("ai-templates-body-list");
  if (!container) return;
  container.innerHTML = "";

  const query = filterText.toLowerCase().trim();

  AI_SUGGESTION_TEMPLATES.forEach(cat => {
    const matchedItems = cat.items.filter(item => item.toLowerCase().includes(query));
    if (matchedItems.length === 0) return;

    const catBlock = document.createElement("div");
    catBlock.className = "flex flex-col gap-1.5";
    
    const catTitle = document.createElement("div");
    catTitle.className = "ai-template-cat-title";
    catTitle.textContent = cat.category;
    catBlock.appendChild(catTitle);

    const listDiv = document.createElement("div");
    listDiv.className = "ai-template-list";

    matchedItems.forEach(item => {
      const btn = document.createElement("button");
      btn.className = "ai-template-item";
      btn.textContent = item;
      btn.onclick = () => {
        const input = document.getElementById("ai-chat-input");
        if (input) {
          input.value = item;
          toggleAITemplatesPanel(false);
          document.getElementById("ai-chat-form").dispatchEvent(new Event('submit'));
        }
      };
      listDiv.appendChild(btn);
    });

    catBlock.appendChild(listDiv);
    container.appendChild(catBlock);
  });

  if (container.children.length === 0) {
    container.innerHTML = `<p class="text-xs text-slate-400 text-center py-8">No matching suggestion templates found.</p>`;
  }
}

function filterAITemplates() {
  const input = document.getElementById("ai-templates-search");
  if (input) {
    renderAITemplatesList(input.value);
  }
}

// Bind to window so global event handlers work correctly
window.handleAISuggest = handleAISuggest;
window.handleAIChatSubmit = handleAIChatSubmit;
window.initAIChatAssistant = initAIChatAssistant;
window.setAIChatRating = setAIChatRating;
window.submitAIChatReview = submitAIChatReview;
window.toggleAITemplatesPanel = toggleAITemplatesPanel;
window.renderAITemplatesList = renderAITemplatesList;
window.filterAITemplates = filterAITemplates;

// --- MOBILE MENU DRAWER CONTROLLERS ---
function toggleMobileMenu(isOpen) {
  const drawer = document.getElementById("mobile-menu-drawer");
  const overlay = document.getElementById("mobile-menu-overlay");
  if (!drawer || !overlay) return;

  if (isOpen) {
    overlay.classList.remove("hidden");
    drawer.classList.remove("hidden");
    // Force reflow
    void drawer.offsetWidth;
    drawer.classList.add("open");
    overlay.classList.add("open");
  } else {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    setTimeout(() => {
      drawer.classList.add("hidden");
      overlay.classList.add("hidden");
    }, 300);
  }
}

function initMobileMenuDrawer() {
  const href = window.location.href;
  const isAuthPage = href.includes("index.html") || href.endsWith("8000/") || href.endsWith("8000") || (href.endsWith("/") && !href.includes(".html"));
  if (isAuthPage) return; // Don't run on login portal

  if (document.getElementById("mobile-menu-drawer")) return;

  const overlay = document.createElement("div");
  overlay.id = "mobile-menu-overlay";
  overlay.className = "mobile-menu-overlay hidden";
  overlay.onclick = () => toggleMobileMenu(false);

  const drawer = document.createElement("div");
  drawer.id = "mobile-menu-drawer";
  drawer.className = "mobile-menu-drawer hidden p-6 flex flex-col";

  const settings = window.ExpenseBook.getSettings();
  const dict = TRANSLATIONS[settings.language] || TRANSLATIONS.en;
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf("/") + 1) || "index.html";

  const menuItems = [
    { name: "dashboard", icon: "fa-chart-pie", file: "dashboard.html" },
    { name: "income", icon: "fa-wallet", file: "income.html" },
    { name: "expenses", icon: "fa-receipt", file: "expenses.html" },
    { name: "budget", icon: "fa-sliders", file: "budget.html" },
    { name: "savingsGoals", icon: "fa-piggy-bank", file: "savings.html" },
    { name: "analytics", icon: "fa-chart-line", file: "analytics.html" },
    { name: "reports", icon: "fa-file-invoice-dollar", file: "reports.html" },
    { name: "calendar", icon: "fa-calendar-days", file: "calendar.html" },
    { name: "profile", icon: "fa-user", file: "profile.html" },
    { name: "settings", icon: "fa-gear", file: "settings.html" }
  ];

  let gridHTML = `
    <div class="flex items-center justify-between mb-6">
      <h3 class="font-extrabold text-lg text-slate-800 dark:text-white" data-i18n="menu">${dict.menu || "Menu"}</h3>
      <button onclick="toggleMobileMenu(false)" class="p-2 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
        <i class="fa-solid fa-xmark text-base"></i>
      </button>
    </div>
    <div class="grid grid-cols-2 gap-3 overflow-y-auto max-h-[60vh] pb-8 pr-1">
  `;

  menuItems.forEach(item => {
    const isActive = pageName === item.file;
    gridHTML += `
      <a href="${item.file}" class="mobile-menu-grid-item flex flex-col items-center justify-center p-4 rounded-2xl transition border ${isActive ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-500 font-bold' : 'border-slate-200/50 dark:border-slate-800/50 bg-slate-500/5 text-slate-600 dark:text-slate-400'}" onclick="toggleMobileMenu(false)">
        <i class="fa-solid ${item.icon} text-xl mb-2"></i>
        <span class="text-xs text-center" data-i18n="${item.name}">${dict[item.name]}</span>
      </a>
    `;
  });

  gridHTML += `</div>`;
  drawer.innerHTML = gridHTML;

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);
}

window.toggleMobileMenu = toggleMobileMenu;
window.initMobileMenuDrawer = initMobileMenuDrawer;

// Register Service Worker for PWA Add to Home Screen support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log('Service Worker registered successfully:', reg.scope))
      .catch(err => console.warn('Service Worker registration failed:', err));
  });
}
