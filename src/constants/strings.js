// Centralized UI strings in English + Thai. `strings.x` reads the active
// language live (see the Proxy at the bottom); <App> sets it from
// settings.language. getStrings(lang) returns a specific tree for effects.

const en = {
  appName: 'MySync',

  nav: { dashboard: 'Home', transactions: 'Records', debt: 'Debt', tax: 'Tax', split: 'Split', settings: 'Settings' },

  common: {
    add: 'Add', edit: 'Edit', delete: 'Delete', save: 'Save', cancel: 'Cancel',
    confirm: 'Confirm', close: 'Close', optional: 'optional', all: 'All', none: 'None', today: 'Today', total: 'Total',
    moveUp: 'Move up', moveDown: 'Move down',
  },

  balance: {
    title: 'Income vs Expense', income: 'Income', expense: 'Expense', net: 'Net',
    totalIncome: 'Total income', totalExpense: 'Total expense',
    noData: 'No transactions in this year.', tapMonthHint: 'Tap a month to see its breakdown',
    netThisYear: 'Net this year', savingsRate: 'Savings rate', avgPerMonth: 'Avg / active month',
    thisMonth: 'This month', best: 'Best month', chartTitle: 'Monthly income & expense',
    byMethod: 'Money by payment method', byMethodHint: 'Net flow through each method (all-time)',
    methodUnknown: 'Unspecified',
    byMethodEmptyHint: 'Tag a payment method on your transactions to see each method’s balance.',
  },

  spendCal: {
    title: 'Daily spending', monthExpense: 'This month',
    tapHint: 'Tap a day to see its transactions', empty: 'No spending recorded this month.',
    dayNoTx: 'No transactions on this day.',
  },

  month: {
    incomeByCat: 'Income by category', expenseByCat: 'Expense by category',
    noIncome: 'No income', noExpense: 'No expense',
    transactions: 'Transactions', other: 'Other', noTx: 'No transactions this month.',
    shareImage: 'Share as image', madeWith: 'Made with MySync', investments: 'Investments',
    saved: 'Saved', vsPrev: 'vs last month',
    topGainer: 'Top gainer', topHolding: 'Top holding',
  },

  dashboard: {
    title: 'This Month', income: 'Income', expense: 'Expense', balance: 'Balance',
    recent: 'Recent transactions', empty: 'No transactions yet. Tap + to add your first one.',
    topCategories: 'Top spending', spendingByCategory: 'Spending by category',
    quickAdd: 'Quick add', trackStocks: 'Track your stocks →',
    vsLastMonth: 'vs last month', noChange: 'no change', noExpenseData: 'No spending this month yet.',
    spentThisMonth: 'Spent this month',
    trend: 'Monthly trend', noTrendData: 'Not enough data to show a trend yet.',
    trendUp: (pct) => `This month's spending is ${pct}% above your 3-month average`,
    trendDown: (pct) => `This month's spending is ${pct}% below your 3-month average`,
    trendSame: "This month's spending is about the same as your 3-month average",
  },

  tx: {
    income: 'Income', expense: 'Expense', amount: 'Amount', category: 'Category',
    tags: 'Tags', tagsHint: 'Comma separated, e.g. trip, work', newTag: 'New tag',
    noTagsHint: 'No tags yet. Tap Add to create one.', note: 'Note', date: 'Date',
    method: 'Payment method',
    addTitle: 'Add transaction', editTitle: 'Edit transaction', deleteConfirm: 'Delete this transaction?',
    empty: 'No transactions.', pickCategory: 'Select a category', noResults: 'No transactions match your filters.',
    emptyTitle: 'Start tracking', emptyBody: 'Your income and expenses will appear here. Tap + to add your first entry.',
    prevMonth: 'Previous month', nextMonth: 'Next month', selectMonth: 'Select month',
    makeRecurring: 'Make this a recurring income',
    makeRecurringHint: 'We’ll log this income automatically each period, starting next cycle. Manage it under Records → recurring income.',
    recurringSaved: 'Saved · recurring income set up',
    splitOn: 'Split across categories', splitOff: 'Back to a single entry', splitMode: 'Split',
    splitByCategory: 'Split by category', splitAddLine: 'Add category',
    splitNeedTwo: 'Add at least two categories with an amount.',
    splitTitle: (n) => `Split · ${n} categories`,
    splitBadge: (n) => `Split ${n}`,
  },

  filter: {
    search: 'Search', searchHint: 'Search note, tag or category', type: 'Type', allTypes: 'All',
    category: 'Category', allCategories: 'All categories', from: 'From', to: 'To',
    tags: 'Tags (match all selected)',
    clear: 'Clear filters', filters: 'Filters', tagSummary: 'Totals by tag',
    resultCount: (n) => `${n} result${n === 1 ? '' : 's'}`,
  },

  tag: {
    title: 'Totals by tag', empty: 'No tags used yet. Add tags to transactions to see totals here.',
    spent: 'Spent', received: 'Received', count: (n) => `${n} item${n === 1 ? '' : 's'}`,
    tapHint: 'Tap a tag to see its transactions',
  },

  tagManage: {
    title: 'Manage tags', name: 'New tag name', empty: 'No tags yet. Create one below.',
    deleteConfirm: 'Delete this tag? It will be removed from all transactions that use it.',
    rename: 'Name', color: 'Color', mergeInto: 'Merge into…', mergeNone: 'Don’t merge',
    used: (n) => `${n} use${n === 1 ? '' : 's'}`, edit: 'Edit tag',
    mergeHint: 'Picking another tag merges this one into it and rewrites every transaction.',
  },

  methodManage: {
    title: 'Payment methods', name: 'New method name', empty: 'No methods yet. Create one below.',
    deleteConfirm: 'Delete this payment method? Transactions keep their record but will no longer show it.',
    rename: 'Name', icon: 'Icon', edit: 'Edit method',
    used: (n) => `${n} use${n === 1 ? '' : 's'}`,
  },

  methodBalanceEdit: {
    action: 'Adjust method balances',
    actionHint: 'Set the real amount in each method',
    title: 'Adjust balances',
    intro: 'Type the real balance in each method. We store the difference and keep it updated as you add transactions — your transactions are not changed.',
    countUnder: "Count ‘Unspecified’ as",
    none: 'Keep separate',
    balance: 'Balance',
    fromTx: 'From transactions',
    reset: 'Reset',
    empty: 'Add a payment method first (Settings → Payment methods).',
  },

  category: {
    manage: 'Manage categories', name: 'Category name', type: 'Type', both: 'Both',
    addTitle: 'Add category',
    deleteConfirm: 'Delete this category? Transactions using it will keep their record but show as uncategorized.',
    deleteInUse: (n) => `This category is used by ${n} item${n === 1 ? '' : 's'}. They'll become uncategorized. Merging or hiding keeps them tidy — delete anyway?`,
    defaultBadge: 'default',
    pin: 'Pin to top', unpin: 'Unpin', pinnedBadge: 'pinned',
    archive: 'Hide', unarchive: 'Unhide', archivedBadge: 'hidden',
    archiveHint: 'Hidden categories stay on past transactions but won’t show when adding new ones.',
    mergeInto: 'Merge into…', mergeNone: 'Don’t merge',
    mergeHint: 'Moves every transaction here to the chosen category, then removes this one.',
    used: (n) => `${n} use${n === 1 ? '' : 's'}`, edit: 'Edit category',
    showArchived: 'Show hidden', hideArchived: 'Hide hidden',
  },

  debt: {
    title: 'Debts', totalOutstanding: 'Total outstanding', dueSoon: 'Due soon', upcoming: 'Upcoming debts',
    paid: 'Paid', unpaid: 'Unpaid', markPaid: 'Mark as paid', markUnpaid: 'Mark as unpaid',
    addTitle: 'Add debt', editTitle: 'Edit debt', creditor: 'Creditor', creditorHint: 'e.g. KTC card, car loan',
    amount: 'Amount', dueDate: 'Due date', note: 'Note', empty: 'No debts. Tap + to add one.',
    deleteConfirm: 'Delete this debt?', overdue: 'Overdue',
    dueInDays: (n) => (n === 0 ? 'Due today' : `Due in ${n} day${n === 1 ? '' : 's'}`),
    allPaid: 'All debts paid. Nice!', showPaid: 'Show paid',
    category: 'Category', tags: 'Tags',
    kind: 'Type', kindOnce: 'One-time', kindRecurring: 'Recurring', kindInstallment: 'Installment',
    kindHint: 'One-time = pay once. Recurring = rent / bills / subscriptions (no end). Installment = a loan you pay off (car, house).',
    freq: { weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' },
    perCycle: 'Amount per cycle', perInstallment: 'Amount per installment',
    totalInstallments: 'Total installments', paidInstallments: 'Paid so far',
    installmentOf: (a, b) => `Installment ${a}/${b}`,
    remaining: 'Remaining', remainingBalance: 'Remaining balance', paidOff: 'Paid off 🎉',
    nextDue: 'Next due', payPeriod: 'Pay this period', payInstallment: 'Pay this installment',
    countItems: (n) => `${n} item${n === 1 ? '' : 's'}`,
    // Recurring page
    recurringTitle: 'Recurring', recurringTotal: 'Recurring total',
    recurringEmptyTitle: 'No recurring bills', recurringEmpty: 'Add bills like rent or subscriptions and MySync tracks each due date. Tap + to start.',
    // Installment page
    installmentTitle: 'Installments', installmentTotalRemaining: 'Total remaining',
    installmentEmptyTitle: 'No installment loans', installmentEmpty: 'Track a car or home loan with its number of payments. Tap + to add one.',
    finishedTitle: 'Paid off',
    nextPayment: 'Next payment', onceEmpty: 'No one-time debts. Tap + to add one.',
    sortLabel: 'Sort', sortExpensive: 'Most expensive', sortCheap: 'Cheapest',
    sortDueSoon: 'Due soonest', sortDueLate: 'Due latest',
  },

  tax: {
    cta: 'Income tax calculator →',
    title: 'Tax Calculator', subtitle: 'Thai personal income tax (progressive)',
    annualIncome: 'Annual income', perYear: 'year', infoAria: 'How tax is calculated',
    extraDeductions: 'Extra deductions', extraHint: 'Insurance, RMF/SSF, donations, etc.',
    calculate: 'Calculate', result: 'Estimated tax', effectiveRate: 'Effective rate',
    afterTax: 'Income after tax', breakdownTitle: 'Deductions', personal: 'Personal allowance',
    expense: 'Expense deduction (50%, max 100k)', extra: 'Extra deductions',
    totalDeductions: 'Total deductions', taxableIncome: 'Taxable income', bracketsTitle: 'Tax by bracket',
    band: 'Band', rate: 'Rate', taxedAmount: 'Taxable', taxAmount: 'Tax',
    noTax: 'No tax due — taxable income is within the exempt band.',
    disclaimer: 'Estimate only. Rates and allowances change yearly — verify with the Revenue Department. Not tax advice.',
  },

  taxInfo: {
    title: 'Thai income tax (overview)',
    formulaTitle: 'How it works',
    formula: "Thailand taxes progressively on 'net income', not your whole income.",
    formulaLine: 'Net income = annual income − expenses − deductions',
    bracketsTitle: 'Progressive rates (each band taxed on its portion)',
    thresholdTitle: 'When do you start paying?',
    threshold:
      'With basic deductions (50% expenses up to 100,000 + personal 60,000), income up to ~25,800 THB/month (~310,000/yr) usually owes no tax. More deductions raise that. But if annual income exceeds 120,000 you must still file, even if tax is zero.',
    deductionsTitle: 'Common deductions',
    deductions:
      'Besides the 60,000 personal allowance: spouse without income 60,000, child 30,000 each, parents 30,000 each, social security (~9,000 max), life/health insurance, SSF/RMF/Thai ESG funds, home loan interest, donations, etc.',
    otherIncomeTitle: 'Income beyond salary',
    otherIncome:
      'A bonus counts as salary (same 50%/100k cap). Rent/freelance/business/professional income use different expense rules — this calculator is built for salary + bonus, so other income types are rough estimates.',
    usageTitle: 'Using this page',
    usage:
      'Annual income: your whole-year income (incl. bonus). Extra deductions: the sum of your other deductions besides personal + expenses (auto-applied), e.g. social security + insurance + SSF.',
    disclaimer:
      'General information, not tax advice. Rates and allowances change yearly — always verify with the Revenue Department (rd.go.th) before filing.',
  },

  stock: {
    title: 'Investments', totalValue: 'Total value', today: 'Today', allGainLoss: 'Total gain/loss',
    addPortfolio: 'Add portfolio', editPortfolio: 'Edit portfolio', portfolioName: 'Portfolio name',
    portfolioNameHint: 'e.g. Long-term', note: 'Note',
    emptyTitle: 'No portfolios yet', emptyPortfolios: 'Create a portfolio, then add the stocks you hold to track value and gains.',
    deletePortfolioConfirm: 'Delete this portfolio and all of its holdings?',
    positions: (n) => `${n} position${n === 1 ? '' : 's'}`,
    holdings: 'Holdings', addHolding: 'Add holding', editHolding: 'Edit holding', symbol: 'Symbol',
    symbolHint: 'e.g. AAPL, or PTT.BK for Thai', shares: 'Shares', avgCost: 'Avg cost / share',
    currency: 'Currency', deleteHoldingConfirm: 'Delete this holding?', emptyHoldings: 'No holdings yet. Tap + to add one.',
    refresh: 'Refresh', refreshing: 'Refreshing…', price: 'Price', value: 'Value', cost: 'Cost',
    updated: 'Updated', notFetched: 'Price not fetched yet',
    noKey: 'Add your stock API key in Settings to fetch live prices.',
    fetchError: 'Could not fetch some prices — check the symbol or your API key.',
    thaiHint: 'Thai (SET) symbols use a .BK suffix and may have limited free coverage.',
    sortLabel: 'Sort', sortDefault: 'Default',
    sortGainDesc: 'Gain: high → low', sortGainAsc: 'Gain: low → high',
    sortValueDesc: 'Value: high → low', sortValueAsc: 'Value: low → high',
    sortTodayDesc: "Today: high → low", sortTodayAsc: "Today: low → high",
    showKey: 'Show key', hideKey: 'Hide key',
  },

  invest: {
    calendarAll: 'Daily change · all portfolios',
    calendarOne: 'Daily change',
    dow: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    monthReturn: 'This month', prevMonth: 'Previous month', nextMonth: 'Next month',
    up: 'Up', down: 'Down',
    noData: 'Open this page each day to build up the calendar — today onward.',
  },

  savings: {
    title: 'Savings goals',
    trackSavings: 'Set a savings goal →',
    addGoal: 'Add goal',
    editGoal: 'Edit goal',
    name: 'Goal name',
    nameHint: 'e.g. Emergency fund',
    target: 'Target amount',
    current: 'Saved so far',
    deadline: 'Target date',
    empty: 'Set a target, then put money aside bit by bit and watch the progress.',
    emptyTitle: 'Save toward a goal',
    deleteConfirm: 'Delete this goal?',
    addFunds: 'Add money',
    addFundsTitle: 'Add to savings',
    toGo: 'to go',
    reached: 'Goal reached! 🎉',
    saved: 'Saved',
    totalSaved: 'Total saved',
    daysLeft: (n) => (n < 0 ? 'Past target date' : n === 0 ? 'Due today' : `${n} days left`),
  },

  split: {
    title: 'Split the bill',
    cta: 'Split a bill with friends →',
    people: 'People',
    addPerson: 'Add name',
    personHint: 'Name',
    needPeople: 'Add who is splitting first.',
    items: 'Items',
    itemName: 'Item',
    price: 'Price',
    addItem: 'Add item',
    whoShared: 'Who shared this?',
    noItems: 'Add items and tick who shared each one.',
    total: 'Total bill',
    perPerson: 'Each person pays',
    unassigned: 'Some items have nobody selected yet.',
    subtotal: 'Subtotal',
    charges: 'Service & tax',
    service: 'Service charge',
    vat: 'VAT',
    tip: 'Tip',
    shareResult: 'Share result',
    clear: 'Clear all',
    clearConfirm: 'Clear everything?',
  },

  notifCenter: {
    title: 'Notifications',
    empty: "You're all caught up.",
    aria: 'Notifications',
  },

  guide: {
    title: 'User guide',
    subtitle: 'How every feature works',
    whatFor: 'What it does',
    location: 'Where to find it',
    howTo: 'How to use it',
    example: 'Example',
    notes: 'Good to know',
  },

  pageSub: {
    records: 'All your income & expenses',
    balance: 'Month by month, all year',
    debt: 'Debts and dues to pay',
    recurring: 'Bills you pay every cycle',
    installment: "Loans you're paying off",
    recIncome: 'Income that arrives on a schedule',
    savings: 'Your saving targets',
    stocks: 'Your holdings and gain/loss',
    split: 'Divide a shared bill with friends',
    settings: 'Preferences & security',
  },

  toast: {
    saved: 'Saved', updated: 'Updated', deleted: 'Deleted',
    paid: 'Payment logged', undo: 'Undo',
    backup: 'Backup saved', added: 'Money added', cleared: 'Cleared',
    imported: 'Data imported',
    demoLoaded: 'Sample data loaded', allCleared: 'All data cleared',
  },

  welcome: {
    title: 'Welcome to MySync',
    body: 'Your private finance tracker — everything stays on your device. Track spending, debts, savings and investments, all in one place.',
    start: 'Get started',
    openGuide: 'View the guide',
    tryDemo: 'Explore with sample data',
  },
  recIncome: {
    title: 'Recurring income',
    name: 'Source', nameHint: 'e.g. Salary, Allowance',
    amount: 'Amount', frequency: 'Frequency', category: 'Category',
    nextDate: 'Next date', nextDateHint: "When the next deposit lands. It's logged automatically on that day.",
    next: 'Next', monthlyTotal: 'Per month (approx.)',
    autoNote: 'These post themselves as income automatically — no need to tap anything.',
    addTitle: 'Add recurring income', editTitle: 'Edit recurring income',
    deleteConfirm: 'Delete this recurring income? Transactions already logged are kept.',
    emptyTitle: 'No recurring income yet',
    empty: 'Add income that arrives on a schedule — like salary — and it will be logged automatically each period.',
    manage: 'Recurring income',
  },
  pwa: {
    updateReady: 'A new version is available.',
    reload: 'Refresh',
    dismiss: 'Later',
  },
  error: {
    title: 'Something went wrong',
    body: 'The app hit an unexpected error. Your data is safe on this device — reloading usually fixes it.',
    reload: 'Reload app',
  },

  demo: {
    title: 'Sample data',
    banner: 'You are viewing sample data',
    bannerAction: 'Clear',
    load: 'Load sample data',
    loadHint: 'See what MySync looks like with example transactions, debts, goals and investments.',
    clear: 'Clear all data',
    clearHint: 'Erase everything and start over with a clean app.',
    // Load sample over existing real data
    loadTitle: 'Load sample data?',
    loadBody: 'This replaces your current data with sample data so you can explore the app.',
    loadBackupNote: 'Your current data was first saved to your Downloads folder.',
    loadConfirm: 'Load sample data',
    // Clear all — step 1
    clearTitle: 'Clear all data?',
    clearBody: 'This erases every transaction, debt, goal and investment on this device.',
    clearBackupNote: 'A backup was first saved to your Downloads folder, just in case.',
    clearNext: 'Continue',
    // Clear all — step 2 (final)
    clearFinalTitle: 'Are you absolutely sure?',
    clearFinalBody: 'Last check — this permanently clears all of your data and cannot be undone.',
    clearFinalConfirm: 'Yes, clear everything',
    // Exit demo (clearing sample data — no backup needed)
    exitTitle: 'Exit sample data?',
    exitBody: 'This removes the sample data and leaves you with a clean, empty app.',
    exitConfirm: 'Exit & clear',
  },

  settings: {
    title: 'Settings', appearance: 'Appearance', appearanceHint: 'Theme, colors, language & more', uiTheme: 'Theme', darkMode: 'Dark mode', hideBalances: 'Hide balances',
    haptics: 'Vibration feedback',
    accentColor: 'Accent color',
    animSpeed: 'Animation speed',
    animOff: 'Off', animNormal: 'Normal', animFast: 'Fast',
    seasonalEffect: 'Seasonal effect',
    seasonalHint: 'A gentle background animation. "Auto" changes with the month.',
    seasonOff: 'Off', seasonAuto: 'Auto',
    seasonSnow: 'Snow', seasonLeaves: 'Falling leaves', seasonSakura: 'Blossoms',
    seasonRain: 'Rain', seasonHearts: 'Hearts',
    celebrations: 'Celebration effects',
    celebrationsHint: 'Confetti when you reach a goal, pay off a debt, or finish installments.',
    homeCards: 'Home screen cards',
    showInvestments: 'Show Investments', showSavings: 'Show Savings goals', showTrend: 'Show Monthly trend',
    installApp: 'Install app', installHint: 'Add MySync to your home screen for a full-screen, app-like experience.',
    language: 'Language', currency: 'Primary currency',
    currencyNote: 'Changing currency only changes the symbol/format — it does not convert existing amounts.',
    data: 'Data', exportExcel: 'Export to Excel', exportCsv: 'Export to CSV', importFile: 'Import from file',
    shareBackup: 'Back up to cloud', shareFailed: 'Could not share the backup. Try again.',
    savedToDownloads: 'Backup saved to your Downloads folder.',
    importHint: 'Import a previously exported .json, .txt, .xlsx or .csv backup.', importDone: 'Import complete.',
    importError: 'Could not read that file. Make sure it is a MySync export.',
    lastBackup: 'Last backup', never: 'never', about: 'About',
    aboutText: 'MySync keeps all your data on this device only. Back up regularly via export.',
    stocks: 'Stocks', stockApiKey: 'Stock API key',
    stockApiKeyHint: 'Prices use your own free API key, stored on this device only. Get a free key, then paste it here.',
    getFreeKey: 'Get a free key', provider: 'Provider', saved: 'Saved',
    investMarket: 'Calendar market',
    investMarketHint: 'Which market’s trading day the investment calendar logs a price under. Use "US" if you hold US stocks — its session ends in the early Thai morning, so this keeps each price on the correct day.',
    investMarketUs: 'US', investMarketLocal: 'Device (Thai)',
    security: 'Security & alerts', appLock: 'App lock (PIN)', biometric: 'Unlock with biometrics',
    autoLock: 'Auto-lock', autoLockOff: 'Off', minuteShort: 'min',
    biometricHint: 'Use your fingerprint or Face to unlock (falls back to PIN).',
    biometricUnavailable: 'Biometrics are not available on this device/browser.',
    biometricFailed: 'Could not set up biometrics. Try again.',
    debtReminders: 'Debt due reminders',
    debtRemindersHint: 'Get a notification when a debt is overdue or due soon — checked when you open the app.',
    dailyReminder: 'Daily logging reminder', dailyReminderTime: 'Reminder time',
    dailyReminderHint: 'A nudge at your chosen time if you haven’t logged anything that day. The timed alert works best with the app installed; otherwise you’ll still get a reminder when you next open the app.',
    notifBlocked: 'Notifications are blocked in your browser settings.',
  },

  lock: {
    setTitle: 'Set a PIN', enterNew: 'Enter a 6-digit PIN', confirmNew: 'Re-enter your PIN',
    mismatch: 'PINs do not match. Try again.', unlockTitle: 'Enter PIN', wrong: 'Wrong PIN. Try again.',
    disableTitle: 'Enter PIN to turn off lock', lockedNote: 'MySync is locked', useBiometric: 'Use biometrics',
  },

  reminder: {
    backupTitle: 'Time to back up',
    backupBody: "It's been a while since your last backup. Export your data to keep it safe.",
    backupAction: 'Back up now',
  },

  notify: {
    debtTitle: 'Debt reminder',
    debtOne: (creditor) => `${creditor} is due soon`,
    debtMany: (n) => `${n} debts are due soon or overdue`,
    dailyTitle: 'Log today’s spending?',
    dailyBody: 'You haven’t recorded anything today. Tap to add.',
  },
}

const th = {
  appName: 'MySync',

  nav: { dashboard: 'หน้าหลัก', transactions: 'รายการ', debt: 'หนี้สิน', tax: 'ภาษี', split: 'หารบิล', settings: 'ตั้งค่า' },

  common: {
    add: 'เพิ่ม', edit: 'แก้ไข', delete: 'ลบ', save: 'บันทึก', cancel: 'ยกเลิก',
    confirm: 'ยืนยัน', close: 'ปิด', optional: 'ไม่บังคับ', all: 'ทั้งหมด', none: 'ไม่มี', today: 'วันนี้', total: 'รวม',
    moveUp: 'เลื่อนขึ้น', moveDown: 'เลื่อนลง',
  },

  balance: {
    title: 'รายรับ vs รายจ่าย', income: 'รายรับ', expense: 'รายจ่าย', net: 'คงเหลือ',
    totalIncome: 'รายรับรวม', totalExpense: 'รายจ่ายรวม',
    noData: 'ไม่มีรายการในปีนี้', tapMonthHint: 'แตะที่เดือนเพื่อดูรายละเอียด',
    netThisYear: 'คงเหลือสุทธิปีนี้', savingsRate: 'อัตราการออม', avgPerMonth: 'เฉลี่ย/เดือนที่มีรายการ',
    thisMonth: 'เดือนนี้', best: 'เดือนที่ดีที่สุด', chartTitle: 'รายรับ-รายจ่ายรายเดือน',
    byMethod: 'เงินแต่ละวิธีจ่าย', byMethodHint: 'ยอดสุทธิที่ไหลผ่านแต่ละวิธี (ทั้งหมด)',
    methodUnknown: 'ไม่ระบุวิธี',
    byMethodEmptyHint: 'ระบุวิธีจ่ายในแต่ละรายการ เพื่อดูยอดแยกตามวิธี',
  },

  spendCal: {
    title: 'ปฏิทินรายจ่าย', monthExpense: 'เดือนนี้',
    tapHint: 'แตะวันเพื่อดูรายการ', empty: 'เดือนนี้ยังไม่มีรายจ่าย',
    dayNoTx: 'ไม่มีรายการในวันนี้',
  },

  month: {
    incomeByCat: 'รายรับตามหมวด', expenseByCat: 'รายจ่ายตามหมวด',
    noIncome: 'ไม่มีรายรับ', noExpense: 'ไม่มีรายจ่าย',
    transactions: 'รายการ', other: 'อื่น ๆ', noTx: 'เดือนนี้ไม่มีรายการ',
    shareImage: 'แชร์เป็นรูป', madeWith: 'สร้างด้วย MySync', investments: 'การลงทุน',
    saved: 'ออม', vsPrev: 'เทียบเดือนก่อน',
    topGainer: 'กำไรสูงสุด', topHolding: 'มูลค่าสูงสุด',
  },

  dashboard: {
    title: 'เดือนนี้', income: 'รายรับ', expense: 'รายจ่าย', balance: 'คงเหลือ',
    recent: 'รายการล่าสุด', empty: 'ยังไม่มีรายการ แตะ + เพื่อเพิ่มรายการแรก',
    topCategories: 'หมวดที่ใช้จ่ายมาก', spendingByCategory: 'รายจ่ายตามหมวด',
    quickAdd: 'เพิ่มด่วน', trackStocks: 'ติดตามหุ้นของคุณ →',
    vsLastMonth: 'เทียบเดือนก่อน', noChange: 'ไม่เปลี่ยนแปลง', noExpenseData: 'เดือนนี้ยังไม่มีรายจ่าย',
    spentThisMonth: 'รายจ่ายเดือนนี้',
    trend: 'แนวโน้มรายเดือน', noTrendData: 'ข้อมูลยังไม่พอแสดงแนวโน้ม',
    trendUp: (pct) => `เดือนนี้ใช้จ่ายมากกว่าค่าเฉลี่ย 3 เดือน ${pct}%`,
    trendDown: (pct) => `เดือนนี้ใช้จ่ายน้อยกว่าค่าเฉลี่ย 3 เดือน ${pct}%`,
    trendSame: 'เดือนนี้ใช้จ่ายพอ ๆ กับค่าเฉลี่ย 3 เดือน',
  },

  tx: {
    income: 'รายรับ', expense: 'รายจ่าย', amount: 'จำนวนเงิน', category: 'หมวดหมู่',
    tags: 'แท็ก', tagsHint: 'คั่นด้วยจุลภาค เช่น ทริป, งาน', newTag: 'แท็กใหม่',
    noTagsHint: 'ยังไม่มีแท็ก แตะเพิ่มเพื่อสร้าง', note: 'โน้ต', date: 'วันที่',
    method: 'ประเภทเงิน',
    addTitle: 'เพิ่มรายการ', editTitle: 'แก้ไขรายการ', deleteConfirm: 'ลบรายการนี้?',
    empty: 'ไม่มีรายการ', pickCategory: 'เลือกหมวดหมู่', noResults: 'ไม่มีรายการตรงกับตัวกรอง',
    emptyTitle: 'เริ่มบันทึกรายการ', emptyBody: 'รายรับและรายจ่ายของคุณจะแสดงที่นี่ แตะ + เพื่อเพิ่มรายการแรก',
    prevMonth: 'เดือนก่อนหน้า', nextMonth: 'เดือนถัดไป', selectMonth: 'เลือกเดือน',
    makeRecurring: 'ตั้งเป็นรายรับประจำ',
    makeRecurringHint: 'ระบบจะบันทึกรายรับนี้ให้อัตโนมัติทุกงวด เริ่มงวดถัดไป · จัดการได้ที่ รายการ → รายรับประจำ',
    recurringSaved: 'บันทึกแล้ว · ตั้งรายรับประจำให้แล้ว',
    splitOn: 'แยกหลายหมวด', splitOff: 'กลับเป็นรายการเดียว', splitMode: 'แยกหมวด',
    splitByCategory: 'แยกตามหมวด', splitAddLine: 'เพิ่มหมวด',
    splitNeedTwo: 'ใส่อย่างน้อย 2 หมวดพร้อมจำนวนเงิน',
    splitTitle: (n) => `แยก ${n} หมวด`,
    splitBadge: (n) => `แยก ${n}`,
  },

  filter: {
    search: 'ค้นหา', searchHint: 'ค้นหาโน้ต แท็ก หรือหมวด', type: 'ประเภท', allTypes: 'ทั้งหมด',
    category: 'หมวดหมู่', allCategories: 'ทุกหมวด', from: 'จาก', to: 'ถึง',
    tags: 'แท็ก (ตรงทุกอันที่เลือก)',
    clear: 'ล้างตัวกรอง', filters: 'ตัวกรอง', tagSummary: 'สรุปตามแท็ก',
    resultCount: (n) => `${n} รายการ`,
  },

  tag: {
    title: 'สรุปตามแท็ก', empty: 'ยังไม่มีแท็กที่ใช้ เพิ่มแท็กในรายการเพื่อดูสรุปที่นี่',
    spent: 'จ่าย', received: 'รับ', count: (n) => `${n} รายการ`,
    tapHint: 'แตะแท็กเพื่อดูรายการ',
  },

  tagManage: {
    title: 'จัดการแท็ก', name: 'ชื่อแท็กใหม่', empty: 'ยังไม่มีแท็ก สร้างด้านล่าง',
    deleteConfirm: 'ลบแท็กนี้? จะถูกเอาออกจากทุกรายการที่ใช้แท็กนี้',
    rename: 'ชื่อ', color: 'สี', mergeInto: 'รวมเข้ากับ…', mergeNone: 'ไม่รวม',
    used: (n) => `ใช้ ${n} รายการ`, edit: 'แก้ไขแท็ก',
    mergeHint: 'เลือกแท็กอื่นเพื่อรวมแท็กนี้เข้าไป แล้วเขียนทับทุกรายการให้',
  },

  methodManage: {
    title: 'จัดการประเภทเงิน', name: 'ชื่อประเภทใหม่', empty: 'ยังไม่มีประเภทเงิน สร้างด้านล่าง',
    deleteConfirm: 'ลบประเภทเงินนี้? รายการเดิมยังอยู่แต่จะไม่แสดงประเภทนี้แล้ว',
    rename: 'ชื่อ', icon: 'ไอคอน', edit: 'แก้ไขประเภทเงิน',
    used: (n) => `ใช้ ${n} รายการ`,
  },

  methodBalanceEdit: {
    action: 'แก้ยอดเงินแต่ละวิธี',
    actionHint: 'ตั้งยอดเงินจริงของแต่ละวิธีจ่าย',
    title: 'แก้ยอดแต่ละวิธี',
    intro: 'พิมพ์ยอดเงินจริงของแต่ละวิธี แอพจะเก็บส่วนต่างไว้และอัปเดตให้เองเมื่อมีรายการใหม่ — ไม่แก้รายการเดิมของคุณ',
    countUnder: 'นับ ‘ไม่ระบุวิธี’ เป็นของ',
    none: 'แยกไว้ต่างหาก',
    balance: 'ยอดคงเหลือ',
    fromTx: 'จากรายการ',
    reset: 'รีเซ็ต',
    empty: 'เพิ่มวิธีจ่ายก่อน (ตั้งค่า → ประเภทเงิน)',
  },

  category: {
    manage: 'จัดการหมวดหมู่', name: 'ชื่อหมวด', type: 'ประเภท', both: 'ทั้งคู่',
    addTitle: 'เพิ่มหมวด',
    deleteConfirm: 'ลบหมวดนี้? รายการที่ใช้หมวดนี้จะยังอยู่แต่แสดงเป็นไม่มีหมวด',
    deleteInUse: (n) => `หมวดนี้ถูกใช้ ${n} รายการ ถ้าลบ รายการเหล่านั้นจะกลายเป็นไม่มีหมวด · แนะนำให้รวมหรือซ่อนแทน · ยืนยันลบ?`,
    defaultBadge: 'เริ่มต้น',
    pin: 'ปักหมุดขึ้นบน', unpin: 'เลิกปักหมุด', pinnedBadge: 'ปักหมุด',
    archive: 'ซ่อน', unarchive: 'เลิกซ่อน', archivedBadge: 'ซ่อนอยู่',
    archiveHint: 'หมวดที่ซ่อนจะยังอยู่กับรายการเดิม แต่ไม่โผล่ตอนเพิ่มรายการใหม่',
    mergeInto: 'รวมเข้ากับ…', mergeNone: 'ไม่รวม',
    mergeHint: 'ย้ายทุกรายการในหมวดนี้ไปหมวดที่เลือก แล้วลบหมวดนี้ทิ้ง',
    used: (n) => `ใช้ ${n} รายการ`, edit: 'แก้ไขหมวด',
    showArchived: 'แสดงที่ซ่อน', hideArchived: 'ซ่อนที่ซ่อน',
  },

  debt: {
    title: 'หนี้สิน', totalOutstanding: 'ยอดหนี้คงค้าง', dueSoon: 'ใกล้ครบกำหนด', upcoming: 'หนี้ใกล้ครบกำหนด',
    paid: 'จ่ายแล้ว', unpaid: 'ยังไม่จ่าย', markPaid: 'ทำเครื่องหมายว่าจ่ายแล้ว', markUnpaid: 'ทำเครื่องหมายว่ายังไม่จ่าย',
    addTitle: 'เพิ่มหนี้', editTitle: 'แก้ไขหนี้', creditor: 'เจ้าหนี้', creditorHint: 'เช่น บัตร KTC, สินเชื่อรถ',
    amount: 'จำนวนเงิน', dueDate: 'วันครบกำหนด', note: 'โน้ต', empty: 'ไม่มีหนี้ แตะ + เพื่อเพิ่ม',
    deleteConfirm: 'ลบหนี้รายการนี้?', overdue: 'เกินกำหนด',
    dueInDays: (n) => (n === 0 ? 'ครบกำหนดวันนี้' : `อีก ${n} วัน`),
    allPaid: 'จ่ายครบทุกรายการแล้ว เยี่ยม!', showPaid: 'แสดงที่จ่ายแล้ว',
    category: 'หมวดหมู่', tags: 'แท็ก',
    kind: 'ประเภท', kindOnce: 'ก้อนเดียว', kindRecurring: 'รายจ่ายประจำ', kindInstallment: 'หนี้ผ่อน',
    kindHint: 'ก้อนเดียว = จ่ายครั้งเดียวจบ · รายจ่ายประจำ = ค่าเช่า/บิล/สมาชิก (ไม่มีวันจบ) · หนี้ผ่อน = ผ่อนจนเป็นเจ้าของ (รถ/บ้าน)',
    freq: { weekly: 'ทุกสัปดาห์', monthly: 'ทุกเดือน', yearly: 'ทุกปี' },
    perCycle: 'ยอดต่อรอบ', perInstallment: 'ยอดต่องวด',
    totalInstallments: 'จำนวนงวดทั้งหมด', paidInstallments: 'จ่ายไปแล้ว (งวด)',
    installmentOf: (a, b) => `งวดที่ ${a}/${b}`,
    remaining: 'เหลือ', remainingBalance: 'ยอดคงเหลือ', paidOff: 'ผ่อนครบแล้ว 🎉',
    nextDue: 'ครบกำหนดถัดไป', payPeriod: 'จ่ายงวดนี้', payInstallment: 'จ่ายงวดนี้',
    countItems: (n) => `${n} รายการ`,
    // Recurring page
    recurringTitle: 'รายจ่ายประจำ', recurringTotal: 'ยอดรวมต่อรอบ',
    recurringEmptyTitle: 'ยังไม่มีรายจ่ายประจำ', recurringEmpty: 'เพิ่มรายจ่ายอย่างค่าเช่าหรือค่าสมาชิก แล้วแอปจะคอยเตือนทุกรอบ แตะ + เพื่อเริ่ม',
    // Installment page
    installmentTitle: 'หนี้ผ่อน', installmentTotalRemaining: 'ยอดคงเหลือรวม',
    installmentEmptyTitle: 'ยังไม่มีหนี้ผ่อน', installmentEmpty: 'ติดตามหนี้ผ่อนรถหรือบ้านพร้อมจำนวนงวด แตะ + เพื่อเพิ่ม',
    finishedTitle: 'ผ่อนครบแล้ว',
    nextPayment: 'จ่ายครั้งถัดไป', onceEmpty: 'ยังไม่มีหนี้ก้อนเดียว แตะ + เพื่อเพิ่ม',
    sortLabel: 'เรียง', sortExpensive: 'แพงสุด', sortCheap: 'ถูกสุด',
    sortDueSoon: 'ใกล้กำหนดสุด', sortDueLate: 'ไกลกำหนดสุด',
  },

  tax: {
    cta: 'คำนวณภาษีเงินได้ →',
    title: 'คำนวณภาษี', subtitle: 'ภาษีเงินได้บุคคลธรรมดา (ขั้นบันได)',
    annualIncome: 'รายได้ทั้งปี', perYear: 'ปี', infoAria: 'วิธีคิดภาษี',
    extraDeductions: 'ค่าลดหย่อนเพิ่มเติม', extraHint: 'ประกัน, RMF/SSF, เงินบริจาค ฯลฯ',
    calculate: 'คำนวณ', result: 'ภาษีโดยประมาณ', effectiveRate: 'อัตราภาษีที่จ่ายจริง',
    afterTax: 'รายได้หลังหักภาษี', breakdownTitle: 'ค่าลดหย่อน', personal: 'ลดหย่อนส่วนตัว',
    expense: 'หักค่าใช้จ่าย (50% สูงสุด 100k)', extra: 'ค่าลดหย่อนเพิ่มเติม',
    totalDeductions: 'ลดหย่อนรวม', taxableIncome: 'เงินได้สุทธิ', bracketsTitle: 'ภาษีรายขั้น',
    band: 'ช่วง', rate: 'อัตรา', taxedAmount: 'เงินได้', taxAmount: 'ภาษี',
    noTax: 'ไม่มีภาษี — เงินได้สุทธิอยู่ในช่วงยกเว้น',
    disclaimer: 'เป็นค่าประเมินเท่านั้น อัตรา/ค่าลดหย่อนเปลี่ยนได้ทุกปี — ตรวจกับกรมสรรพากร ไม่ใช่คำแนะนำทางภาษี',
  },

  taxInfo: {
    title: 'ภาษีเงินได้บุคคลธรรมดา (คร่าวๆ)',
    formulaTitle: 'คิดยังไง',
    formula: 'ไทยเก็บภาษีแบบขั้นบันได จาก "เงินได้สุทธิ" ไม่ใช่รายได้ทั้งก้อน',
    formulaLine: 'เงินได้สุทธิ = รายได้ทั้งปี − ค่าใช้จ่าย − ค่าลดหย่อน',
    bracketsTitle: 'อัตราขั้นบันได (คิดเฉพาะส่วนที่อยู่ในแต่ละช่วง)',
    thresholdTitle: 'รายได้เท่าไหร่เริ่มเสียภาษี',
    threshold:
      'ด้วยลดหย่อนพื้นฐาน (ค่าใช้จ่าย 50% สูงสุด 100,000 + ส่วนตัว 60,000) รายได้ประมาณ ≤ 25,800 บาท/เดือน (~310,000/ปี) มักไม่ต้องเสียภาษี ยิ่งมีลดหย่อนเพิ่มเพดานยิ่งสูงขึ้น แต่ถ้าเงินได้ทั้งปีเกิน 120,000 ยังต้อง "ยื่นแบบ" แม้ภาษีเป็นศูนย์',
    deductionsTitle: 'ค่าลดหย่อนที่เจอบ่อย',
    deductions:
      'นอกจากส่วนตัว 60,000: คู่สมรสไม่มีรายได้ 60,000, บุตร 30,000/คน, พ่อแม่ 30,000/คน, ประกันสังคม (สูงสุด ~9,000), ประกันชีวิต/สุขภาพ, กองทุน SSF/RMF/Thai ESG, ดอกเบี้ยบ้าน, เงินบริจาค ฯลฯ',
    otherIncomeTitle: 'รายได้อื่นนอกจากเงินเดือน',
    otherIncome:
      'โบนัสนับรวมเป็นเงินเดือน (หัก 50% เพดาน 100,000 เหมือนกัน) ส่วนค่าเช่า/ฟรีแลนซ์/ค้าขาย/วิชาชีพอิสระ หักค่าใช้จ่ายคนละเรต — เครื่องคิดเลขนี้ออกแบบสำหรับเงินเดือน+โบนัส ถ้ามีรายได้ประเภทอื่นตัวเลขจะเป็นค่าประเมินคร่าวๆ',
    usageTitle: 'วิธีใช้หน้านี้',
    usage:
      'ช่อง Annual income ใส่รายได้ทั้งปี (รวมโบนัส) | ช่อง Extra deductions ใส่ผลรวมลดหย่อนอื่นๆ ยกเว้นส่วนตัวกับค่าใช้จ่าย (แอพหักให้อัตโนมัติ) เช่น ประกันสังคม+ประกัน+SSF',
    disclaimer:
      'ข้อมูลนี้เป็นความรู้ทั่วไป ไม่ใช่คำแนะนำทางภาษี อัตรา/ค่าลดหย่อนเปลี่ยนได้ทุกปี ตรวจกับกรมสรรพากร (rd.go.th) ก่อนยื่นจริงเสมอ',
  },

  stock: {
    title: 'การลงทุน', totalValue: 'มูลค่ารวม', today: 'วันนี้', allGainLoss: 'กำไร/ขาดทุนรวม',
    addPortfolio: 'เพิ่มพอร์ต', editPortfolio: 'แก้ไขพอร์ต', portfolioName: 'ชื่อพอร์ต',
    portfolioNameHint: 'เช่น ระยะยาว', note: 'โน้ต',
    emptyTitle: 'ยังไม่มีพอร์ต', emptyPortfolios: 'สร้างพอร์ตแล้วเพิ่มหุ้นที่ถือ เพื่อติดตามมูลค่าและกำไร/ขาดทุน',
    deletePortfolioConfirm: 'ลบพอร์ตนี้และหุ้นทั้งหมดในพอร์ต?',
    positions: (n) => `${n} รายการ`,
    holdings: 'หุ้นในพอร์ต', addHolding: 'เพิ่มหุ้น', editHolding: 'แก้ไขหุ้น', symbol: 'สัญลักษณ์',
    symbolHint: 'เช่น AAPL หรือ PTT.BK สำหรับหุ้นไทย', shares: 'จำนวนหุ้น', avgCost: 'ต้นทุนเฉลี่ย/หุ้น',
    currency: 'สกุลเงิน', deleteHoldingConfirm: 'ลบหุ้นตัวนี้?', emptyHoldings: 'ยังไม่มีหุ้น แตะ + เพื่อเพิ่ม',
    refresh: 'รีเฟรช', refreshing: 'กำลังรีเฟรช…', price: 'ราคา', value: 'มูลค่า', cost: 'ต้นทุน',
    updated: 'อัปเดต', notFetched: 'ยังไม่ได้ดึงราคา',
    noKey: 'ใส่ API key หุ้นในตั้งค่าเพื่อดึงราคาล่าสุด',
    fetchError: 'ดึงราคาบางตัวไม่ได้ — ตรวจสัญลักษณ์หรือ API key',
    thaiHint: 'หุ้นไทย (SET) ใช้ .BK ต่อท้าย แผนฟรีอาจไม่ครบ',
    sortLabel: 'เรียง', sortDefault: 'ค่าเริ่มต้น',
    sortGainDesc: 'กำไร: มาก → น้อย', sortGainAsc: 'กำไร: น้อย → มาก',
    sortValueDesc: 'มูลค่า: มาก → น้อย', sortValueAsc: 'มูลค่า: น้อย → มาก',
    sortTodayDesc: 'วันนี้: มาก → น้อย', sortTodayAsc: 'วันนี้: น้อย → มาก',
    showKey: 'แสดงคีย์', hideKey: 'ซ่อนคีย์',
  },

  invest: {
    calendarAll: 'เปลี่ยนแปลงรายวัน · รวมทุกพอร์ต',
    calendarOne: 'เปลี่ยนแปลงรายวัน',
    dow: ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'],
    monthReturn: 'เดือนนี้', prevMonth: 'เดือนก่อนหน้า', nextMonth: 'เดือนถัดไป',
    up: 'ขึ้น', down: 'ลง',
    noData: 'เปิดดูหน้านี้ทุกวัน แล้วปฏิทินจะค่อยๆ เก็บข้อมูลให้ตั้งแต่วันนี้เป็นต้นไป',
  },

  savings: {
    title: 'เป้าหมายการออม',
    trackSavings: 'ตั้งเป้าหมายการออม →',
    addGoal: 'เพิ่มเป้าหมาย',
    editGoal: 'แก้ไขเป้าหมาย',
    name: 'ชื่อเป้าหมาย',
    nameHint: 'เช่น เงินสำรองฉุกเฉิน',
    target: 'ยอดเป้าหมาย',
    current: 'ออมแล้ว',
    deadline: 'วันที่ตั้งเป้า',
    empty: 'ตั้งเป้าหมายแล้วหยอดเงินเก็บทีละนิด เห็นความคืบหน้าชัดเจน',
    emptyTitle: 'ออมเงินเข้าเป้าหมาย',
    deleteConfirm: 'ลบเป้าหมายนี้?',
    addFunds: 'เพิ่มเงิน',
    addFundsTitle: 'เพิ่มเงินออม',
    toGo: 'ที่เหลือ',
    reached: 'ถึงเป้าแล้ว! 🎉',
    saved: 'ออมแล้ว',
    totalSaved: 'ออมรวมทั้งหมด',
    daysLeft: (n) => (n < 0 ? 'เลยกำหนดแล้ว' : n === 0 ? 'ครบกำหนดวันนี้' : `เหลืออีก ${n} วัน`),
  },

  split: {
    title: 'หารบิล',
    cta: 'หารบิลกับเพื่อน →',
    people: 'คนที่หาร',
    addPerson: 'เพิ่มชื่อ',
    personHint: 'ชื่อ',
    needPeople: 'เพิ่มคนที่จะหารก่อน',
    items: 'รายการ',
    itemName: 'รายการ',
    price: 'ราคา',
    addItem: 'เพิ่มรายการ',
    whoShared: 'ใครหารรายการนี้บ้าง?',
    noItems: 'เพิ่มรายการแล้วติ๊กว่าใครหารบ้าง',
    total: 'ยอดรวมทั้งบิล',
    perPerson: 'แต่ละคนต้องจ่าย',
    unassigned: 'บางรายการยังไม่ได้เลือกคน',
    subtotal: 'ยอดก่อนชาร์จ',
    charges: 'ค่าบริการและภาษี',
    service: 'ค่าบริการ',
    vat: 'VAT',
    tip: 'ทิป',
    shareResult: 'แชร์สรุปผล',
    clear: 'ล้างทั้งหมด',
    clearConfirm: 'ล้างทั้งหมด?',
  },

  notifCenter: {
    title: 'การแจ้งเตือน',
    empty: 'ไม่มีการแจ้งเตือน',
    aria: 'การแจ้งเตือน',
  },

  guide: {
    title: 'คู่มือการใช้งาน',
    subtitle: 'อธิบายวิธีใช้ทุกฟังก์ชัน',
    whatFor: 'ใช้ทำอะไร',
    location: 'อยู่ที่ไหน',
    howTo: 'วิธีใช้',
    example: 'ตัวอย่าง',
    notes: 'ข้อควรรู้',
  },

  pageSub: {
    records: 'รายรับ-รายจ่ายทั้งหมด',
    balance: 'ดูทั้งปีแยกรายเดือน',
    debt: 'หนี้และรายการที่ต้องจ่าย',
    recurring: 'ค่าใช้จ่ายที่จ่ายซ้ำเรื่อยๆ',
    installment: 'หนี้ผ่อนที่มีวันจบ',
    recIncome: 'รายรับที่เข้าตามรอบเวลา',
    savings: 'เป้าหมายเก็บเงินของคุณ',
    stocks: 'พอร์ตหุ้นและกำไร/ขาดทุน',
    split: 'หารบิลกับเพื่อนหลายคน',
    settings: 'ปรับแต่งแอปและความปลอดภัย',
  },

  toast: {
    saved: 'บันทึกแล้ว', updated: 'อัปเดตแล้ว', deleted: 'ลบแล้ว',
    paid: 'บันทึกการจ่ายแล้ว', undo: 'เลิกทำ',
    backup: 'สำรองข้อมูลแล้ว', added: 'เพิ่มเงินแล้ว', cleared: 'ล้างแล้ว',
    imported: 'นำเข้าข้อมูลแล้ว',
    demoLoaded: 'โหลดข้อมูลตัวอย่างแล้ว', allCleared: 'ล้างข้อมูลทั้งหมดแล้ว',
  },

  welcome: {
    title: 'ยินดีต้อนรับสู่ MySync',
    body: 'แอปจัดการเงินส่วนตัว ข้อมูลทั้งหมดเก็บในเครื่องคุณเท่านั้น ติดตามรายรับรายจ่าย หนี้สิน เงินออม และการลงทุน ครบในที่เดียว',
    start: 'เริ่มใช้งาน',
    openGuide: 'ดูคู่มือ',
    tryDemo: 'ลองดูด้วยข้อมูลตัวอย่าง',
  },
  recIncome: {
    title: 'รายรับประจำ',
    name: 'แหล่งที่มา', nameHint: 'เช่น เงินเดือน, ค่าขนม',
    amount: 'จำนวนเงิน', frequency: 'ความถี่', category: 'หมวดหมู่',
    nextDate: 'รอบถัดไป', nextDateHint: 'วันที่เงินจะเข้ารอบหน้า ระบบจะบันทึกให้อัตโนมัติในวันนั้น',
    next: 'ถัดไป', monthlyTotal: 'ต่อเดือน (โดยประมาณ)',
    autoNote: 'รายการเหล่านี้จะถูกบันทึกเป็นรายรับให้อัตโนมัติ ไม่ต้องกดเอง',
    addTitle: 'เพิ่มรายรับประจำ', editTitle: 'แก้ไขรายรับประจำ',
    deleteConfirm: 'ลบรายรับประจำนี้? รายการที่บันทึกไปแล้วจะยังอยู่',
    emptyTitle: 'ยังไม่มีรายรับประจำ',
    empty: 'เพิ่มรายรับที่เข้าตามรอบ เช่น เงินเดือน แล้วระบบจะบันทึกให้อัตโนมัติทุกงวด',
    manage: 'รายรับประจำ',
  },
  pwa: {
    updateReady: 'มีเวอร์ชันใหม่พร้อมใช้งาน',
    reload: 'รีเฟรช',
    dismiss: 'ไว้ก่อน',
  },
  error: {
    title: 'เกิดข้อผิดพลาด',
    body: 'แอปเจอข้อผิดพลาดที่ไม่คาดคิด ข้อมูลของคุณยังปลอดภัยในเครื่อง — กดรีโหลดมักจะหายเอง',
    reload: 'รีโหลดแอป',
  },

  demo: {
    title: 'ข้อมูลตัวอย่าง',
    banner: 'กำลังแสดงข้อมูลตัวอย่าง',
    bannerAction: 'ล้าง',
    load: 'โหลดข้อมูลตัวอย่าง',
    loadHint: 'ดูหน้าตาแอปเมื่อมีรายการ หนี้สิน เป้าหมายการออม และการลงทุนตัวอย่าง',
    clear: 'ล้างข้อมูลทั้งหมด',
    clearHint: 'ลบทุกอย่างแล้วเริ่มต้นใหม่จากแอปเปล่า ๆ',
    // โหลดตัวอย่างทับข้อมูลจริง
    loadTitle: 'โหลดข้อมูลตัวอย่าง?',
    loadBody: 'จะแทนที่ข้อมูลปัจจุบันด้วยข้อมูลตัวอย่าง เพื่อให้คุณได้ลองใช้งานแอป',
    loadBackupNote: 'ได้สำรองข้อมูลปัจจุบันไว้ในโฟลเดอร์ดาวน์โหลดให้ก่อนแล้ว',
    loadConfirm: 'โหลดข้อมูลตัวอย่าง',
    // ล้างทั้งหมด — ขั้นที่ 1
    clearTitle: 'ล้างข้อมูลทั้งหมด?',
    clearBody: 'จะลบทุกรายการ ทั้งรายรับรายจ่าย หนี้สิน เป้าหมายการออม และการลงทุนในเครื่องนี้',
    clearBackupNote: 'ได้สำรองข้อมูลไว้ในโฟลเดอร์ดาวน์โหลดให้ก่อนแล้ว เผื่อไว้',
    clearNext: 'ดำเนินการต่อ',
    // ล้างทั้งหมด — ขั้นที่ 2 (ยืนยันสุดท้าย)
    clearFinalTitle: 'แน่ใจจริง ๆ ใช่ไหม?',
    clearFinalBody: 'เช็กอีกครั้ง — การล้างนี้จะลบข้อมูลทั้งหมดอย่างถาวร และกู้คืนไม่ได้',
    clearFinalConfirm: 'ใช่ ล้างทั้งหมด',
    // ออกจากโหมดตัวอย่าง (ล้างข้อมูลตัวอย่าง — ไม่ต้องสำรอง)
    exitTitle: 'ออกจากข้อมูลตัวอย่าง?',
    exitBody: 'จะลบข้อมูลตัวอย่างออก แล้วเหลือไว้เป็นแอปเปล่า ๆ สะอาด',
    exitConfirm: 'ออกและล้าง',
  },

  settings: {
    title: 'ตั้งค่า', appearance: 'การแสดงผล', appearanceHint: 'ธีม สี ภาษา และอื่นๆ', uiTheme: 'ธีม', darkMode: 'โหมดมืด', hideBalances: 'ซ่อนยอดเงิน',
    haptics: 'สั่นเมื่อกดปุ่ม',
    accentColor: 'สีธีม',
    animSpeed: 'ความเร็วอนิเมชัน',
    animOff: 'ปิด', animNormal: 'ปกติ', animFast: 'เร็ว',
    seasonalEffect: 'เอฟเฟกต์ตามฤดู',
    seasonalHint: 'อนิเมชันพื้นหลังแบบเบาๆ เลือก "อัตโนมัติ" เพื่อเปลี่ยนตามเดือน',
    seasonOff: 'ปิด', seasonAuto: 'อัตโนมัติ',
    seasonSnow: 'หิมะ', seasonLeaves: 'ใบไม้ร่วง', seasonSakura: 'ดอกไม้บาน',
    seasonRain: 'สายฝน', seasonHearts: 'หัวใจ',
    celebrations: 'เอฟเฟกต์ฉลอง',
    celebrationsHint: 'โปรยกระดาษเมื่อถึงเป้าหมาย ปลดหนี้ หรือผ่อนครบ',
    homeCards: 'การ์ดบนหน้าหลัก',
    showInvestments: 'แสดงการลงทุน', showSavings: 'แสดงเป้าหมายการออม', showTrend: 'แสดงแนวโน้มรายเดือน',
    installApp: 'ติดตั้งแอป', installHint: 'เพิ่ม MySync ลงหน้าจอโฮม ใช้งานแบบเต็มจอเหมือนแอปจริง',
    language: 'ภาษา', currency: 'สกุลเงินหลัก',
    currencyNote: 'เปลี่ยนสกุลเงินจะเปลี่ยนแค่สัญลักษณ์/รูปแบบ ไม่แปลงตัวเลขข้อมูลเดิม',
    data: 'ข้อมูล', exportExcel: 'ส่งออกเป็น Excel', exportCsv: 'ส่งออกเป็น CSV', importFile: 'นำเข้าจากไฟล์',
    shareBackup: 'สำรองขึ้นคลาวด์', shareFailed: 'แชร์ไฟล์สำรองไม่สำเร็จ ลองใหม่',
    savedToDownloads: 'บันทึกไฟล์สำรองไว้ในโฟลเดอร์ดาวน์โหลดแล้ว',
    importHint: 'นำเข้าไฟล์สำรอง .json, .txt, .xlsx หรือ .csv ที่เคยส่งออก', importDone: 'นำเข้าเสร็จแล้ว',
    importError: 'อ่านไฟล์ไม่ได้ ตรวจว่าเป็นไฟล์ส่งออกจาก MySync',
    lastBackup: 'สำรองล่าสุด', never: 'ยังไม่เคย', about: 'เกี่ยวกับ',
    aboutText: 'MySync เก็บข้อมูลทั้งหมดไว้ในเครื่องนี้เท่านั้น สำรองข้อมูลสม่ำเสมอด้วยการส่งออก',
    stocks: 'หุ้น', stockApiKey: 'API key หุ้น',
    stockApiKeyHint: 'ราคาหุ้นใช้ API key ฟรีของคุณเอง เก็บในเครื่องนี้เท่านั้น ขอ key ฟรีแล้ววางที่นี่',
    getFreeKey: 'ขอ key ฟรี', provider: 'ผู้ให้บริการ', saved: 'บันทึกแล้ว',
    investMarket: 'ตลาดอ้างอิงปฏิทิน',
    investMarketHint: 'ปฏิทินหุ้นจะบันทึกราคาลงใน "วันเทรด" ของตลาดไหน ถ้าถือหุ้นสหรัฐให้เลือก "สหรัฐ" เพราะตลาดปิดตอนเช้ามืดเวลาไทย ตัวเลือกนี้จะทำให้ราคาลงวันที่ถูกต้อง',
    investMarketUs: 'สหรัฐ', investMarketLocal: 'ตามเครื่อง (ไทย)',
    security: 'ความปลอดภัย & แจ้งเตือน', appLock: 'ล็อกแอพ (PIN)', biometric: 'ปลดล็อกด้วยไบโอเมตริก',
    autoLock: 'ล็อกอัตโนมัติ', autoLockOff: 'ปิด', minuteShort: 'นาที',
    biometricHint: 'ใช้ลายนิ้วมือหรือใบหน้าปลดล็อก (ใช้ PIN สำรองได้)',
    biometricUnavailable: 'อุปกรณ์/เบราว์เซอร์นี้ไม่รองรับไบโอเมตริก',
    biometricFailed: 'ตั้งค่าไบโอเมตริกไม่สำเร็จ ลองใหม่',
    debtReminders: 'แจ้งเตือนหนี้ใกล้ครบ',
    debtRemindersHint: 'แจ้งเตือนเมื่อหนี้เกินกำหนดหรือใกล้ครบ — เช็กตอนเปิดแอพ',
    dailyReminder: 'เตือนบันทึกรายจ่ายประจำวัน', dailyReminderTime: 'เวลาเตือน',
    dailyReminderHint: 'เตือนตามเวลาที่ตั้งถ้าวันนั้นยังไม่ได้ลงรายการ · การเตือนตามเวลาจริงได้ผลดีสุดเมื่อติดตั้งแอป ถ้าไม่ก็จะเตือนให้ตอนเปิดแอปครั้งถัดไป',
    notifBlocked: 'การแจ้งเตือนถูกปิดในตั้งค่าเบราว์เซอร์',
  },

  lock: {
    setTitle: 'ตั้ง PIN', enterNew: 'ตั้ง PIN 6 หลัก', confirmNew: 'ใส่ PIN อีกครั้ง',
    mismatch: 'PIN ไม่ตรงกัน ลองใหม่', unlockTitle: 'ใส่ PIN', wrong: 'PIN ไม่ถูกต้อง ลองใหม่',
    disableTitle: 'ใส่ PIN เพื่อปิดล็อก', lockedNote: 'MySync ถูกล็อก', useBiometric: 'ใช้ไบโอเมตริก',
  },

  reminder: {
    backupTitle: 'ถึงเวลาสำรองข้อมูล',
    backupBody: 'ไม่ได้สำรองข้อมูลมานานแล้ว ส่งออกข้อมูลเพื่อความปลอดภัย',
    backupAction: 'สำรองเลย',
  },

  notify: {
    debtTitle: 'เตือนหนี้',
    debtOne: (creditor) => `${creditor} ใกล้ครบกำหนด`,
    debtMany: (n) => `มีหนี้ ${n} รายการใกล้ครบ/เกินกำหนด`,
    dailyTitle: 'บันทึกรายจ่ายวันนี้หรือยัง?',
    dailyBody: 'วันนี้ยังไม่มีรายการเลย แตะเพื่อเพิ่ม',
  },
}

const dict = { en, th }

// Active language, updated by <App> from settings.language before children render.
let _lang = 'en'

/** Set the active language (called by App on every render). */
export function setLang(lang) {
  if (dict[lang]) _lang = lang
}

/** Get a specific language's tree (falls back to English). */
export function getStrings(lang) {
  return dict[lang] || dict.en
}

// `strings.x` reads the CURRENT language live. Access it inside render (or an
// effect/handler) so it reflects the active language — not at module top-level.
export const strings = new Proxy(
  {},
  {
    get(_t, key) {
      return (dict[_lang] || dict.en)[key]
    },
  }
)
