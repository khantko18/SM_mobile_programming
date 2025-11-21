import React, { createContext, useState, useContext } from "react";

const LanguageContext = createContext();

export const translations = {
  en: {
    // App & Navigation
    moneyTracker: "Money Tracker",
    home: "Home",
    add: "Add",
    analytics: "Analytics",
    settings: "Settings",

    // Home Screen
    manageDailyFinances: "Manage your daily finances",
    totalBalance: "Total Balance",
    income: "Income",
    expenses: "Expenses",
    noTransactions: "No transactions yet",
    addFirstTransaction: "Add your first transaction to get started",

    // Add Screen
    addTransaction: "Add Transaction",
    recordYourIncome: "Record your income",
    recordYourExpense: "Record your expense",
    expense: "Expense",
    selectCategory: "Select Category",
    amount: "Amount",
    descriptionOptional: "Description (Optional)",
    saveTransaction: "Save Transaction",
    placeholderIncome: "E.g., Monthly salary",
    placeholderExpense: "E.g., Lunch at restaurant",

    // Analytics
    trackSpending: "Track your spending patterns",
    balance: "Balance",
    savingsRate: "Savings Rate",
    expensesBreakdown: "Expenses Breakdown",
    totalExpenses: "Total Expenses",
    incomeBreakdown: "Income Breakdown",
    totalIncome: "Total Income",
    noExpenseData: "No expense data yet",
    noIncomeData: "No income data yet",
    transactions: "transactions",

    // Drawer/Settings
    settingsPreferences: "Settings & Preferences",
    statistics: "STATISTICS",
    totalTransactions: "Total Transactions",
    currentBalance: "Current Balance",
    appearance: "APPEARANCE",
    theme: "Theme",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    language: "LANGUAGE",
    currency: "CURRENCY",
    selectCurrency: "Select Currency",
    appInformation: "APP INFORMATION",
    about: "About",
    moneyTrackerVersion: "Money Tracker v1.0.0",
    helpSupport: "User Guide",
    getHelp: "Learn how to use the app",
    dataManagement: "DATA MANAGEMENT",
    exportData: "Export Data",
    downloadHistory: "Download transaction history",
    importData: "Import Data",
    restoreBackup: "Restore from backup",
    clearAllData: "Clear All Data",
    deleteAllTransactions: "Delete all transactions",
    madeWithLove: "Mobile Programming Project",
    version: "Version 1.0.0",

    // Categories
    salary: "Salary",
    freelance: "Freelance",
    business: "Business",
    investment: "Investment",
    gift: "Gift",
    food: "Food",
    transport: "Transport",
    shopping: "Shopping",
    bills: "Bills",
    entertainment: "Entertainment",
    health: "Health",
    education: "Education",
    other: "Other",

    // Alerts
    success: "Success",
    error: "Error",
    transactionAdded: "Transaction added successfully!",
    addAnother: "Add Another",
    viewHome: "View Home",
    validAmount: "Please enter a valid amount",
    selectCategoryError: "Please select a category",
    clearDataTitle: "Clear All Data",
    clearDataMessage:
      "Are you sure you want to delete all transactions? This action cannot be undone.",
    cancel: "Cancel",
    deleteAll: "Delete All",
    allDeleted: "All transactions have been deleted.",
    deleteTransaction: "Delete Transaction",
    deleteConfirm: "Are you sure you want to delete this transaction?",
    delete: "Delete",
    comingSoon: "Coming Soon",
    languageSelected: "Language selected",
    aboutMessage: "Money Tracker - A simple and elegant money management app",
    helpMessage:
      "Welcome to Money Tracker!\n\n• Long press on any transaction to delete it\n• Use the bottom tabs to navigate between screens\n• Tap the eye icon to hide/show your balance\n• Access settings from the menu button in the header",
    exportComingSoon: "Export feature coming soon",
    importComingSoon: "Import feature coming soon",
  },

  ko: {
    // App & Navigation
    moneyTracker: "머니 트래커",
    home: "홈",
    add: "추가",
    analytics: "분석",
    settings: "설정",

    // Home Screen
    manageDailyFinances: "일일 재정 관리",
    totalBalance: "총 잔액",
    income: "수입",
    expenses: "지출",
    noTransactions: "아직 거래가 없습니다",
    addFirstTransaction: "첫 거래를 추가하여 시작하세요",

    // Add Screen
    addTransaction: "거래 추가",
    recordYourIncome: "수입 기록",
    recordYourExpense: "지출 기록",
    expense: "지출",
    selectCategory: "카테고리 선택",
    amount: "금액",
    descriptionOptional: "설명 (선택사항)",
    saveTransaction: "거래 저장",
    placeholderIncome: "예: 월급",
    placeholderExpense: "예: 레스토랑에서 점심",

    // Analytics
    trackSpending: "지출 패턴 추적",
    balance: "잔액",
    savingsRate: "저축률",
    expensesBreakdown: "지출 분석",
    totalExpenses: "총 지출",
    incomeBreakdown: "수입 분석",
    totalIncome: "총 수입",
    noExpenseData: "아직 지출 데이터가 없습니다",
    noIncomeData: "아직 수입 데이터가 없습니다",
    transactions: "거래",

    // Drawer/Settings
    settingsPreferences: "설정 및 환경설정",
    statistics: "통계",
    totalTransactions: "총 거래 수",
    currentBalance: "현재 잔액",
    appearance: "외관",
    theme: "테마",
    lightMode: "라이트 모드",
    darkMode: "다크 모드",
    language: "언어",
    currency: "통화",
    selectCurrency: "통화 선택",
    appInformation: "앱 정보",
    about: "정보",
    moneyTrackerVersion: "머니 트래커 v1.0.0",
    helpSupport: "사용자 가이드",
    getHelp: "앱 사용 방법 배우기",
    dataManagement: "데이터 관리",
    exportData: "데이터 내보내기",
    downloadHistory: "거래 내역 다운로드",
    importData: "데이터 가져오기",
    restoreBackup: "백업에서 복원",
    clearAllData: "모든 데이터 삭제",
    deleteAllTransactions: "모든 거래 삭제",
    madeWithLove: "모바일 프로그래밍 프로젝트",
    version: "버전 1.0.0",

    // Categories
    salary: "급여",
    freelance: "프리랜스",
    business: "사업",
    investment: "투자",
    gift: "선물",
    food: "음식",
    transport: "교통",
    shopping: "쇼핑",
    bills: "공과금",
    entertainment: "엔터테인먼트",
    health: "건강",
    education: "교육",
    other: "기타",

    // Alerts
    success: "성공",
    error: "오류",
    transactionAdded: "거래가 성공적으로 추가되었습니다!",
    addAnother: "더 추가",
    viewHome: "홈 보기",
    validAmount: "유효한 금액을 입력하세요",
    selectCategoryError: "카테고리를 선택하세요",
    clearDataTitle: "모든 데이터 삭제",
    clearDataMessage:
      "모든 거래를 삭제하시겠습니까? 이 작업은 취소할 수 없습니다.",
    cancel: "취소",
    deleteAll: "모두 삭제",
    allDeleted: "모든 거래가 삭제되었습니다.",
    deleteTransaction: "거래 삭제",
    deleteConfirm: "이 거래를 삭제하시겠습니까?",
    delete: "삭제",
    comingSoon: "곧 출시",
    languageSelected: "언어가 선택되었습니다",
    aboutMessage: "머니 트래커 - 간단하고 우아한 자금 관리 앱",
    helpMessage:
      "머니 트래커에 오신 것을 환영합니다!\n\n• 거래를 길게 눌러 삭제하세요\n• 하단 탭을 사용하여 화면을 탐색하세요\n• 눈 아이콘을 탭하여 잔액을 숨기거나 표시하세요\n• 메뉴 설정에 언어 변경 및 통화 변경 테마 변경을 하세요",
    exportComingSoon: "내보내기 기능 곧 출시",
    importComingSoon: "가져오기 기능 곧 출시",
  },

  mm: {
    // App & Navigation (Myanmar/Burmese)
    moneyTracker: "ငွေစာရင်း",
    home: "ပင်မ",
    add: "ထည့်မည်",
    analytics: "စာရင်းဇယား",
    settings: "ဆက်တင်များ",

    // Home Screen
    manageDailyFinances: "နေ့စဉ် ငွေကြေး စီမံခန့်ခွဲမှု",
    totalBalance: "စုစုပေါင်း လက်ကျန်",
    income: "ဝင်ငွေ",
    expenses: "ထွက်ငွေ",
    noTransactions: "ငွေစာရင်း မရှိသေးပါ",
    addFirstTransaction:
      "စာရင်းမှတ်တမ်းတင်ရန် သင်၏ ထွက်ငွေ / ထွက်ငွေကို ထည့်ပါ",

    // Add Screen
    addTransaction: "စာရင်း ထည့်မည်",
    recordYourIncome: "သင်၏ ဝင်ငွေကို မှတ်တမ်းတင်မည်",
    recordYourExpense: "သင်၏ ကုန်ကျစရိတ်ကို မှတ်တမ်းတင်မည်",
    expense: "ထွက်ငွေ",
    selectCategory: "အမျိုးအစား ရွေးချယ်မည်",
    amount: "ပမာဏ",
    descriptionOptional: "အကြောင်းအရာ (မှတ်ချက်)",
    saveTransaction: "စာရင်း သိမ်းမည်",
    placeholderIncome: "ဥပမာ: လစဉ် လစာ",
    placeholderExpense: "ဥပမာ: စားသောက်ဆိုင်တွင် နေ့လည်စာ",

    // Analytics
    trackSpending: "သင်၏ အသုံးစရိတ် ပုံစံများကို ခြေရာခံမည်",
    balance: "လက်ကျန်",
    savingsRate: "စုဆောင်းမှု နှုန်း",
    expensesBreakdown: "ထွက်ငွေ ခွဲခြမ်းစိတ်ဖြာမှု",
    totalExpenses: "စုစုပေါင်း ကုန်ကျစရိတ်",
    incomeBreakdown: "ဝင်ငွေ ခွဲခြမ်းစိတ်ဖြာမှု",
    totalIncome: "စုစုပေါင်း ဝင်ငွေ",
    noExpenseData: "ထွက်ငွေ စာရင်း မရှိသေးပါ",
    noIncomeData: "ဝင်ငွေ စာရင်း မရှိသေးပါ",
    transactions: "စာရင်းများ",

    // Drawer/Settings
    settingsPreferences: "ဆက်တင်များ နှင့် ဘာသာစကား ရွေးချယ်မှုများ",
    statistics: "စာရင်းဇယား",
    totalTransactions: "စုစုပေါင်း စာရင်း",
    currentBalance: "လက်ရှိ လက်ကျန်",
    appearance: "အသွင်အပြင်",
    theme: "အလင်းအမှောင်",
    lightMode: "အလင်း မုဒ်",
    darkMode: "အမှောင် မုဒ်",
    language: "ဘာသာစကား",
    currency: "ငွေကြေး",
    selectCurrency: "ငွေကြေး ရွေးချယ်မည်",
    appInformation: "အက်ပ် သတင်းအချက်အလက်",
    about: "အကြောင်း",
    moneyTrackerVersion: "ငွေစာရင်း v1.0.0",
    helpSupport: "အသုံးပြုသူ လမ်းညွှန်",
    getHelp: "အက်ပ် အသုံးပြုနည်း လေ့လာမည်",
    dataManagement: "ဒေတာ စီမံခန့်ခွဲမှု",
    exportData: "ဒေတာ တင်ပို့မည်",
    downloadHistory: "စာရင်း မှတ်တမ်း တင်ပို့မည်",
    importData: "ဒေတာ တင်သွင်းမည်",
    restoreBackup: "အရံ မှ ပြန်လည်ရယူမည်",
    clearAllData: "ဒေတာ အားလုံး ဖျက်မည်",
    deleteAllTransactions: "စာရင်း အားလုံး ဖျက်မည်",
    madeWithLove: "မိုဘိုင်းလ် ပရိုဂရမ်မင် ပရောဂျက်",
    version: "ဗားရှင်း 1.0.0",

    // Categories
    salary: "လစာ",
    freelance: "အလွတ်",
    business: "လုပ်ငန်း",
    investment: "ရင်းနှီးမြှုပ်နှံမှု",
    gift: "လက်ဆောင်",
    food: "အစားအသောက်",
    transport: "သယ်ယူပို့ဆောင်ရေး",
    shopping: "ဈေးဝယ်ခြင်း",
    bills: "ဘေလ်",
    entertainment: "ဖျော်ဖြေမှု",
    health: "ကျန်းမာရေး",
    education: "ပညာရေး",
    other: "အခြား",

    // Alerts
    success: "အောင်မြင်ပါသည်",
    error: "အမှား",
    transactionAdded: "စာရင်း အောင်မြင်စွာ ထည့်ပြီးပါပြီ!",
    addAnother: "နောက်တစ်ခု ထည့်မည်",
    viewHome: "အိုခေ",
    validAmount: "တရားဝင် ပမာဏ ထည့်ပါ",
    selectCategoryError: "အမျိုးအစား ရွေးချယ်ပါ",
    clearDataTitle: "ဒေတာ အားလုံး ဖျက်မည်",
    clearDataMessage:
      "စာရင်း အားလုံးကို ဖျက်လိုပါသလား? ဤလုပ်ဆောင်ချက်ကို ပြန်ပြင်၍ မရပါ။",
    cancel: "ပယ်ဖျက်မည်",
    deleteAll: "အားလုံး ဖျက်မည်",
    allDeleted: "စာရင်း အားလုံး ဖျက်ပြီးပါပြီ။",
    deleteTransaction: "စာရင်း ဖျက်မည်",
    deleteConfirm: "ဤ စာရင်းကို ဖျက်လိုပါသလား?",
    delete: "ဖျက်မည်",
    comingSoon: "မကြာမီ",
    languageSelected: "ဘာသာစကား ရွေးချယ်ပြီးပါပြီ",
    aboutMessage:
      "ငွေစာရင်း - ရိုးရှင်းပြီး လှပသော ငွေကြေး စီမံခန့်ခွဲမှု အက်ပ်",
    helpMessage:
      "Money Tracker မှကြိုဆိုပါတယ်!\n\n• စာရင်းများ ပြန်ဖျက်လိုပါက ကြာရှည်စွာ ဖိနှိပ်၍ ဖျက်ပါ\n• ဖန်သားပြင် များကို လှည့်လည်ရန် အောက်ခြေ တက်ဘ် များကို အသုံးပြုပါ\n• စုစုပေါင်းစာရင်းကို ဖျောက်ရန်/ပြရန် မျက်လုံး အိုင်ကွန် ကို နှိပပါ\n• မီနူး ခလုတ် မှ ချိန်ညှိမှု များကို ဝင်ရောက်ပါ",
    exportComingSoon: "တင်ပို့ခြင်း လုပ်ဆောင်ချက် မကြာမီ",
    importComingSoon: "တင်သွင်းခြင်း လုပ်ဆောင်ချက် မကြာမီ",
  },
};

export const currencies = {
  USD: { symbol: "$", name: "US Dollar", code: "USD" },
  KRW: { symbol: "₩", name: "Korean Won", code: "KRW" },
  MMK: { symbol: "MMK", name: "Myanmar Kyat", code: "MMK" },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("ko");
  const [currency, setCurrency] = useState("KRW");

  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  const changeCurrency = (curr) => {
    setCurrency(curr);
  };

  const formatCurrency = (amount) => {
    const curr = currencies[currency];
    const formattedAmount = Math.abs(amount).toFixed(2);

    // Korean Won doesn't use decimals
    if (currency === "KRW") {
      return `${curr.symbol} ${Math.round(amount).toLocaleString()}`;
    }

    // Myanmar Kyat and USD
    return `${curr.symbol} ${parseFloat(formattedAmount).toLocaleString()}`;
  };

  const getCurrencySymbol = () => {
    return currencies[currency].symbol;
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        currency,
        changeCurrency,
        formatCurrency,
        getCurrencySymbol,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
