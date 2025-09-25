// Basic interactivity for Features page
(function () {
  // Payment modal
  const payBtn = document.getElementById('btnPay500');
  const modal = document.getElementById('paymentModal');
  const closeModal = document.getElementById('closePaymentModal');
  if (payBtn && modal && closeModal) {
    payBtn.addEventListener('click', () => {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
    closeModal.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }

  // Voice simulation
  const voiceBtn = document.getElementById('voiceBtn');
  const voiceStatus = document.getElementById('voiceStatus');
  const voiceDot = document.getElementById('voiceDot');
  if (voiceBtn && voiceStatus && voiceDot) {
    voiceBtn.addEventListener('click', () => {
      voiceStatus.textContent = 'Listening…';
      voiceDot.classList.add('animate-ping');
      setTimeout(() => {
        voiceStatus.textContent = 'Paid ₹200 to Sharma Kirana';
        voiceDot.classList.remove('animate-ping');
      }, 1800);
    });
  }

  // Finance chart
  const chartEl = document.getElementById('financeChart');
  if (chartEl && window.Chart) {
    const ctx = chartEl.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['This Month'],
        datasets: [
          { label: 'Expenses', data: [12450], backgroundColor: 'rgba(99,102,241,0.7)' },
          { label: 'Savings', data: [300], backgroundColor: 'rgba(16,185,129,0.7)' }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color: '#cbd5e1' } } },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.1)' } },
          y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.1)' } }
        }
      }
    });
  }

  // AI assistant chatbot (static)
  const chatWindow = document.getElementById('chatWindow');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  function pushMsg(sender, text) {
    if (!chatWindow) return;
    const row = document.createElement('div');
    row.className = 'flex ' + (sender === 'you' ? 'justify-end' : 'justify-start');
    const bubble = document.createElement('div');
    bubble.className = 'max-w-[80%] rounded-lg px-3 py-2 text-sm ' + (sender === 'you' ? 'bg-indigo-600' : 'bg-slate-800');
    bubble.textContent = text;
    row.appendChild(bubble);
    chatWindow.appendChild(row);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }
  if (chatSend && chatInput) {
    chatSend.addEventListener('click', () => {
      const q = chatInput.value.trim();
      if (!q) return;
      pushMsg('you', q);
      setTimeout(() => {
        pushMsg('bot', 'Try our Micro-Savings Engine to auto-save spare change 💰');
      }, 600);
      chatInput.value = '';
    });
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        chatSend.click();
      }
    });
  }

  // Quiz
  const options = document.querySelectorAll('.quiz-option');
  const quizResult = document.getElementById('quizResult');
  if (options && options.length) {
    options.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isCorrect = btn.getAttribute('data-correct') === 'true';
        if (quizResult) {
          if (isCorrect) {
            quizResult.textContent = '🎉 You earned a badge: Saver!';
            quizResult.className = 'mt-3 text-sm text-emerald-400';
          } else {
            quizResult.textContent = 'Not quite. Hint: UPI enables instant bank transfers.';
            quizResult.className = 'mt-3 text-sm text-amber-300';
          }
        }
      });
    });
  }

  // Vendor onboarding
  const vendorForm = document.getElementById('vendorForm');
  const vendorResult = document.getElementById('vendorResult');
  if (vendorForm) {
    vendorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(vendorForm);
      const shop = fd.get('shop') || 'Shop';
      const city = fd.get('city') || 'City';
      if (vendorResult) {
        vendorResult.textContent = `${shop} – ${city} Onboarded ✅`;
        vendorResult.className = 'mt-3 text-sm text-emerald-400';
      }
      vendorForm.reset();
    });
  }

  // PDF download (dummy generated)
  const btnPdf = document.getElementById('btnDownloadPdf');
  if (btnPdf && window.jspdf) {
    btnPdf.addEventListener('click', async () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.text('InfraDestiny - Monthly Report', 14, 16);
      doc.setFontSize(11);
      doc.text('User: Rajesh Kumar (Lucknow)', 14, 26);
      doc.text('Expenses: ₹12,450 | Savings: ₹300', 14, 34);
      doc.text('Transactions:', 14, 46);
      const lines = [
        '01 Jan - Groceries - ₹850',
        '04 Jan - Mobile Recharge - ₹199',
        '10 Jan - Metro Card - ₹300',
        '17 Jan - Vegetables - ₹420'
      ];
      lines.forEach((l, i) => doc.text(l, 20, 58 + i * 8));
      doc.save('report.pdf');
    });
  }
})();

// Finance Tools: simple localStorage-backed state
(function () {
  const storage = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  };

  const state = {
    user: storage.get('id_user', null),
    expenses: storage.get('id_expenses', []),
    budget: storage.get('id_budget', 0),
    investments: storage.get('id_investments', []),
    savings: storage.get('id_savings', [])
  };

  // Helpers
  function formatINR(n) {
    try { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n || 0); } catch { return `₹${Number(n||0).toFixed(2)}`; }
  }

  // Login
  const loginForm = document.getElementById('loginForm');
  const loginStatus = document.getElementById('loginStatus');
  const userAvatar = document.getElementById('userAvatar');
  const userTierEl = document.getElementById('userTier');
  const logoutBtn = document.getElementById('logoutBtn');
  function renderLogin() {
    if (!loginStatus) return;
    if (state.user) {
      loginStatus.textContent = `Logged in as ${state.user.name} — ${state.user.city} (${state.user.role || 'Citizen'})`;
      loginStatus.className = 'mt-3 text-sm text-emerald-400';
      if (userAvatar) userAvatar.textContent = (state.user.name || 'U').trim().charAt(0).toUpperCase();
    } else {
      loginStatus.textContent = 'Not logged in';
      loginStatus.className = 'mt-3 text-sm text-slate-300';
      if (userAvatar) userAvatar.textContent = 'U';
    }
    // update tier from points if available
    try {
      const pts = JSON.parse(localStorage.getItem('id_points')) || 0;
      if (userTierEl) userTierEl.textContent = `Tier: ${pts >= 2000 ? 'Platinum' : pts >= 1000 ? 'Gold' : pts >= 500 ? 'Silver' : 'Bronze'}`;
    } catch {}
  }
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      state.user = { name: String(fd.get('name')||'User'), city: String(fd.get('city')||'City'), role: String(fd.get('role')||'Citizen') };
      storage.set('id_user', state.user);

      // Optional demo seeding
      const demo = String(fd.get('demo')||'none');
      if (demo && demo !== 'none') {
        const now = new Date();
        const ym = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-`;
        let demoExpenses = [];
        let demoBudget = 15000;
        let demoInvest = [];
        let demoSavings = [];
        let demoPoints = 0;
        let demoHist = [];
        if (demo === 'rajesh') {
          demoExpenses = [
            { title: 'Vegetables', category: 'Groceries', amount: 420, date: `${ym}02`, ts: Date.now()-86400000*10 },
            { title: 'Auto Rickshaw', category: 'Transport', amount: 80, date: `${ym}03`, ts: Date.now()-86400000*9 },
            { title: 'Electricity Bill', category: 'Bills', amount: 1200, date: `${ym}05`, ts: Date.now()-86400000*7 },
            { title: 'Tea & Snacks', category: 'Food', amount: 90, date: `${ym}06`, ts: Date.now()-86400000*6 },
            { title: 'Medicines', category: 'Health', amount: 350, date: `${ym}09`, ts: Date.now()-86400000*3 },
            { title: 'Metro Card', category: 'Transport', amount: 300, date: `${ym}10`, ts: Date.now()-86400000*2 }
          ];
          demoInvest = [{ scheme: 'PPF', amount: 1000, ts: Date.now()-86400000*12 }];
          demoSavings = [{ label: 'Emergency', amount: 500, ts: Date.now()-86400000*8 }];
          demoPoints = 220;
          demoHist = [ { type: 'QR Scan', delta: 50, ts: Date.now()-86400000*11 }, { type: 'Spend Reward', delta: 20, ts: Date.now()-86400000*8 } ];
        } else if (demo === 'ananya') {
          demoExpenses = [
            { title: 'Books', category: 'Education', amount: 800, date: `${ym}03`, ts: Date.now()-86400000*9 },
            { title: 'Coffee', category: 'Food', amount: 150, date: `${ym}04`, ts: Date.now()-86400000*8 },
            { title: 'Bus Pass', category: 'Transport', amount: 500, date: `${ym}05`, ts: Date.now()-86400000*7 }
          ];
          demoInvest = [{ scheme: 'SIP (Equity)', amount: 1500, ts: Date.now()-86400000*15 }];
          demoSavings = [{ label: 'Travel', amount: 1200, ts: Date.now()-86400000*5 }];
          demoBudget = 18000;
          demoPoints = 620;
          demoHist = [ { type: 'QR Scan', delta: 50, ts: Date.now()-86400000*14 }, { type: 'Redeem', delta: -100, ts: Date.now()-86400000*6 } ];
        } else if (demo === 'amit') {
          demoExpenses = [
            { title: 'Shirt', category: 'Shopping', amount: 999, date: `${ym}01`, ts: Date.now()-86400000*12 },
            { title: 'Data Pack', category: 'Bills', amount: 299, date: `${ym}08`, ts: Date.now()-86400000*5 }
          ];
          demoInvest = [{ scheme: 'RD', amount: 500, ts: Date.now()-86400000*28 }];
          demoSavings = [{ label: 'Festival', amount: 300, ts: Date.now()-86400000*18 }];
          demoBudget = 12000;
          demoPoints = 320;
          demoHist = [ { type: 'Spend Reward', delta: 10, ts: Date.now()-86400000*20 } ];
        }
        storage.set('id_expenses', demoExpenses);
        storage.set('id_budget', demoBudget);
        storage.set('id_investments', demoInvest);
        storage.set('id_savings', demoSavings);
        localStorage.setItem('id_points', JSON.stringify(demoPoints));
        localStorage.setItem('id_rewards_history', JSON.stringify(demoHist));
      }

      // Refresh local state and UI
      state.expenses = storage.get('id_expenses', state.expenses);
      state.budget = storage.get('id_budget', state.budget);
      state.investments = storage.get('id_investments', state.investments);
      state.savings = storage.get('id_savings', state.savings);
      renderLogin();
      renderExpenses();
      renderBudget();
      renderInvestments();
      renderSavings();
      if (typeof window.renderRewardsUI === 'function') window.renderRewardsUI();
      if (typeof window.renderProfileStats === 'function') window.renderProfileStats();
      loginForm.reset();
    });
  }
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      state.user = null;
      storage.set('id_user', null);
      renderLogin();
    });
  }
  renderLogin();

  // Expenses
  const expenseForm = document.getElementById('expenseForm');
  const expenseList = document.getElementById('expenseList');
  const expenseTotal = document.getElementById('expenseTotal');
  function renderExpenses() {
    if (expenseTotal) expenseTotal.textContent = formatINR(state.expenses.reduce((a, e) => a + e.amount, 0));
    if (expenseList) {
      expenseList.innerHTML = '';
      state.expenses.slice(-6).reverse().forEach((e) => {
        const li = document.createElement('li');
        li.className = 'flex justify-between border-b border-white/10 pb-2';
        li.innerHTML = `<span>${e.title}</span><span>${formatINR(e.amount)}</span>`;
        expenseList.appendChild(li);
      });
    }
    renderBudget();
  }
  if (expenseForm) {
    expenseForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(expenseForm);
      const title = String(fd.get('title')||'Expense');
      const amount = Number(fd.get('amount')||0);
      if (!Number.isFinite(amount) || amount <= 0) return;
      state.expenses.push({ title, amount, ts: Date.now() });
      storage.set('id_expenses', state.expenses);
      renderExpenses();
      expenseForm.reset();
    });
  }
  renderExpenses();

  // Budget
  let budgetChartRef = null;
  const budgetForm = document.getElementById('budgetForm');
  const budgetAmount = document.getElementById('budgetAmount');
  const budgetSpent = document.getElementById('budgetSpent');
  const budgetRemaining = document.getElementById('budgetRemaining');
  const budgetChart = document.getElementById('budgetChart');
  function renderBudget() {
    const allExpenses = storage.get('id_expenses', state.expenses);
    const spent = allExpenses.reduce((a, e) => a + e.amount, 0);
    const remaining = Math.max(0, (Number(state.budget)||0) - spent);
    if (budgetAmount) budgetAmount.textContent = formatINR(state.budget);
    if (budgetSpent) budgetSpent.textContent = formatINR(spent);
    if (budgetRemaining) budgetRemaining.textContent = formatINR(remaining);
    if (budgetChart && window.Chart) {
      const ctx = budgetChart.getContext('2d');
      if (budgetChartRef) budgetChartRef.destroy();
      budgetChartRef = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Spent', 'Remaining'],
          datasets: [{ data: [spent, Math.max(0, (Number(state.budget)||0) - spent)], backgroundColor: ['rgba(239,68,68,0.8)','rgba(16,185,129,0.8)'] }]
        },
        options: { plugins: { legend: { labels: { color: '#cbd5e1' } } } }
      });
    }
  }
  if (budgetForm) {
    budgetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(budgetForm);
      state.budget = Number(fd.get('monthly')||0);
      storage.set('id_budget', state.budget);
      renderBudget();
      budgetForm.reset();
    });
  }
  renderBudget();

  // Investments
  const investForm = document.getElementById('investForm');
  const investList = document.getElementById('investList');
  const investTotal = document.getElementById('investTotal');
  function renderInvestments() {
    const total = state.investments.reduce((a, i) => a + i.amount, 0);
    if (investTotal) investTotal.textContent = formatINR(total);
    if (investList) {
      investList.innerHTML = '';
      state.investments.slice(-6).reverse().forEach((i) => {
        const li = document.createElement('li');
        li.className = 'flex justify-between border-b border-white/10 pb-2';
        li.innerHTML = `<span>${i.scheme}</span><span>${formatINR(i.amount)}</span>`;
        investList.appendChild(li);
      });
    }
  }
  if (investForm) {
    investForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(investForm);
      const scheme = String(fd.get('scheme')||'Scheme');
      const amount = Number(fd.get('amount')||0);
      if (!Number.isFinite(amount) || amount <= 0) return;
      state.investments.push({ scheme, amount, ts: Date.now() });
      storage.set('id_investments', state.investments);
      renderInvestments();
      investForm.reset();
    });
  }
  renderInvestments();

  // Savings
  const saveForm = document.getElementById('saveForm');
  const saveList = document.getElementById('saveList');
  const saveTotal = document.getElementById('saveTotal');
  function renderSavings() {
    const total = state.savings.reduce((a, s) => a + s.amount, 0);
    if (saveTotal) saveTotal.textContent = formatINR(total);
    if (saveList) {
      saveList.innerHTML = '';
      state.savings.slice(-6).reverse().forEach((s) => {
        const li = document.createElement('li');
        li.className = 'flex justify-between border-b border-white/10 pb-2';
        li.innerHTML = `<span>${s.label}</span><span>${formatINR(s.amount)}</span>`;
        saveList.appendChild(li);
      });
    }
  }
  if (saveForm) {
    saveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(saveForm);
      const label = String(fd.get('label')||'Savings');
      const amount = Number(fd.get('amount')||0);
      if (!Number.isFinite(amount) || amount <= 0) return;
      state.savings.push({ label, amount, ts: Date.now() });
      storage.set('id_savings', state.savings);
      renderSavings();
      saveForm.reset();
    });
  }
  renderSavings();
})();

// Rewards, categories, filters and seed data
(function () {
  const storage = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  };

  function formatINR(n) {
    try { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n || 0); } catch { return `₹${Number(n||0).toFixed(2)}`; }
  }

  // Rewards state
  const pointsTotalEl = document.getElementById('pointsTotal');
  let points = Number(storage.get('id_points', 0) || 0);
  function renderPoints() { if (pointsTotalEl) pointsTotalEl.textContent = String(points); renderTierAndBadges(); }
  renderPoints();
  const btnSimQR = document.getElementById('btnSimulateQR');
  if (btnSimQR) {
    btnSimQR.addEventListener('click', () => {
      points += 50;
      storage.set('id_points', points);
      renderPoints();
      pushRewardsHistory('QR Scan', 50);
    });
  }
  const redeemForm = document.getElementById('redeemForm');
  const redeemResult = document.getElementById('redeemResult');
  if (redeemForm) {
    redeemForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(redeemForm);
      const use = Number(fd.get('points') || 0);
      if (use > 0 && points >= use) {
        points -= use;
        storage.set('id_points', points);
        renderPoints();
        if (redeemResult) { redeemResult.textContent = `Redeemed ${use} points ✅`; redeemResult.className = 'mt-3 text-sm text-emerald-400'; }
        pushRewardsHistory('Redeem', -use);
      } else {
        if (redeemResult) { redeemResult.textContent = 'Not enough points'; redeemResult.className = 'mt-3 text-sm text-rose-300'; }
      }
      redeemForm.reset();
    });
  }

  // Rewards tier, badges, history
  const rewardsTierEl = document.getElementById('rewardsTier');
  const rewardsBadgesEl = document.getElementById('rewardsBadges');
  const rewardsHistoryEl = document.getElementById('rewardsHistory');
  function currentTier(p) {
    if (p >= 2000) return 'Platinum';
    if (p >= 1000) return 'Gold';
    if (p >= 500) return 'Silver';
    return 'Bronze';
  }
  function computeBadges(p) {
    const badges = [];
    if (p >= 100) badges.push('Starter');
    if (p >= 500) badges.push('Saver');
    if (p >= 1000) badges.push('Super Saver');
    if (p >= 1500) badges.push('Local Hero');
    return badges;
  }
  function renderTierAndBadges() {
    if (rewardsTierEl) rewardsTierEl.textContent = currentTier(points);
    if (rewardsBadgesEl) rewardsBadgesEl.textContent = computeBadges(points).join(', ') || '—';
    const userTier = document.getElementById('userTier');
    if (userTier) userTier.textContent = `Tier: ${currentTier(points)}`;
  }
  const history = storage.get('id_rewards_history', []);
  function pushRewardsHistory(type, delta) {
    const item = { type, delta, ts: Date.now() };
    history.push(item);
    storage.set('id_rewards_history', history);
    renderRewardsHistory();
  }
  function renderRewardsHistory() {
    if (!rewardsHistoryEl) return;
    rewardsHistoryEl.innerHTML = '';
    history.slice(-8).reverse().forEach((h) => {
      const li = document.createElement('li');
      const when = new Date(h.ts).toLocaleString('en-IN');
      const sign = h.delta >= 0 ? '+' : '';
      li.textContent = `${when}: ${h.type} (${sign}${h.delta} pts)`;
      rewardsHistoryEl.appendChild(li);
    });
  }
  renderRewardsHistory();
  window.renderRewardsUI = function () { renderPoints(); renderRewardsHistory(); };

  // Expense categories, filters and seeding
  const expenseList = document.getElementById('expenseList');
  const expenseTotal = document.getElementById('expenseTotal');
  const expenseFilter = document.getElementById('expenseFilter');
  const seedBtn = document.getElementById('seedExpenses');
  const monthFilter = document.getElementById('monthFilter');
  const categoryChartEl = document.getElementById('categoryChart');

  let expenses = storage.get('id_expenses', []);
  let categoryChartRef = null;

  const expenseTable = document.getElementById('expenseTable');
  function renderExpensesFiltered() {
    const cat = expenseFilter ? expenseFilter.value : 'All';
    const month = monthFilter && monthFilter.value ? monthFilter.value : null;
    const filtered = expenses.filter((e) => {
      const catOk = cat === 'All' || e.category === cat;
      if (!month) return catOk;
      const d = e.date ? new Date(e.date) : new Date(e.ts);
      const ym = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      return catOk && ym === month;
    });
    if (expenseTotal) expenseTotal.textContent = formatINR(filtered.reduce((a, e) => a + e.amount, 0));
    if (expenseTable) {
      expenseTable.innerHTML = '';
      filtered.slice(-20).reverse().forEach((e) => {
        const tr = document.createElement('tr');
        const d = e.date ? new Date(e.date) : new Date(e.ts);
        tr.innerHTML = `<td class=\"py-2\">${d.toLocaleDateString('en-IN')}</td><td class=\"py-2\">${e.title}</td><td class=\"py-2\">${e.category}</td><td class=\"py-2\">${formatINR(e.amount)}</td>`;
        expenseTable.appendChild(tr);
      });
    }

    // Category totals
    const byCat = {};
    for (const e of expenses) {
      byCat[e.category] = (byCat[e.category] || 0) + e.amount;
    }
    const labels = Object.keys(byCat);
    const data = labels.map((k) => byCat[k]);
    if (categoryChartEl && window.Chart) {
      if (categoryChartRef) categoryChartRef.destroy();
      categoryChartRef = new Chart(categoryChartEl.getContext('2d'), {
        type: 'pie',
        data: {
          labels,
          datasets: [{ data, backgroundColor: ['#60a5fa','#34d399','#f472b6','#f59e0b','#f87171','#a78bfa','#22d3ee','#93c5fd'] }]
        },
        options: { plugins: { legend: { labels: { color: '#cbd5e1' } } } }
      });
    }
  }

  if (expenseFilter) expenseFilter.addEventListener('change', renderExpensesFiltered);
  if (monthFilter) monthFilter.addEventListener('change', renderExpensesFiltered);

  if (seedBtn) {
    seedBtn.addEventListener('click', () => {
      const seed = [
        { title: 'Vegetables', category: 'Groceries', amount: 420, date: new Date().toISOString() },
        { title: 'Auto Rickshaw', category: 'Transport', amount: 80, date: new Date().toISOString() },
        { title: 'Electricity Bill', category: 'Bills', amount: 1200, date: new Date().toISOString() },
        { title: 'Tea & Snacks', category: 'Food', amount: 90, date: new Date().toISOString() },
        { title: 'Medicines', category: 'Health', amount: 350, date: new Date().toISOString() },
        { title: 'Books', category: 'Education', amount: 500, date: new Date().toISOString() },
        { title: 'Shirt', category: 'Shopping', amount: 699, date: new Date().toISOString() },
        { title: 'Misc', category: 'Other', amount: 150, date: new Date().toISOString() }
      ];
      expenses = expenses.concat(seed);
      storage.set('id_expenses', expenses);
      // award points for seeding spend
      points += 20;
      storage.set('id_points', points);
      renderPoints();
      renderExpensesFiltered();
    });
  }

  // Hook into the existing expense form (if present) to capture category/date
  const expenseForm = document.getElementById('expenseForm');
  if (expenseForm) {
    expenseForm.addEventListener('submit', (e) => {
      // this listener complements the earlier expense handler; prevent duplication by merging
      // Stop propagation to avoid double-push if another handler exists
      e.stopImmediatePropagation();
      e.preventDefault();
      const fd = new FormData(expenseForm);
      const title = String(fd.get('title')||'Expense');
      const amount = Number(fd.get('amount')||0);
      const category = String(fd.get('category')||'Other');
      const date = String(fd.get('date')||'');
      if (!Number.isFinite(amount) || amount <= 0) return;
      expenses.push({ title, amount, category, date, ts: Date.now() });
      storage.set('id_expenses', expenses);
      // award points: 1 point per ₹100
      const earned = Math.floor(amount / 100);
      if (earned > 0) {
        points += earned;
        storage.set('id_points', points);
        renderPoints();
        pushRewardsHistory('Spend Reward', earned);
      }
      renderExpensesFiltered();
      expenseForm.reset();
    }, { capture: true });
  }

  // Initial render
  renderExpensesFiltered();
})();

// Profile save/load and stats
(function () {
  const storage = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  };
  const profileForm = document.getElementById('profileForm');
  const statPoints = document.getElementById('statPoints');
  const statExpenseCount = document.getElementById('statExpenseCount');
  const statInvestCount = document.getElementById('statInvestCount');
  const statSavingsTotal = document.getElementById('statSavingsTotal');

  function formatINR(n) {
    try { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n || 0); } catch { return `₹${Number(n||0).toFixed(2)}`; }
  }

  function loadProfileIntoForm() {
    if (!profileForm) return;
    const user = storage.get('id_user', null) || {};
    profileForm.elements['name'].value = user.name || '';
    if (profileForm.elements['phone']) profileForm.elements['phone'].value = user.phone || '';
    profileForm.elements['city'].value = user.city || '';
    if (profileForm.elements['language']) profileForm.elements['language'].value = user.language || 'English';
    if (profileForm.elements['role']) profileForm.elements['role'].value = user.role || 'Citizen';
  }

  function renderStats() {
    const points = Number(storage.get('id_points', 0) || 0);
    const expenses = storage.get('id_expenses', []) || [];
    const invests = storage.get('id_investments', []) || [];
    const savings = storage.get('id_savings', []) || [];
    if (statPoints) statPoints.textContent = String(points);
    if (statExpenseCount) statExpenseCount.textContent = String(expenses.length);
    if (statInvestCount) statInvestCount.textContent = String(invests.length);
    const savingTotal = savings.reduce((a, s) => a + (s.amount || 0), 0);
    if (statSavingsTotal) statSavingsTotal.textContent = formatINR(savingTotal);
  }

  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(profileForm);
      const user = storage.get('id_user', {}) || {};
      user.name = String(fd.get('name')||user.name||'User');
      user.phone = String(fd.get('phone')||user.phone||'');
      user.city = String(fd.get('city')||user.city||'');
      user.language = String(fd.get('language')||user.language||'English');
      user.role = String(fd.get('role')||user.role||'Citizen');
      storage.set('id_user', user);
      // Update quick header login view
      const loginStatus = document.getElementById('loginStatus');
      if (loginStatus) loginStatus.textContent = `Logged in as ${user.name} — ${user.city} (${user.role})`;
      const userAvatar = document.getElementById('userAvatar');
      if (userAvatar) userAvatar.textContent = (user.name || 'U').trim().charAt(0).toUpperCase();
    });
  }

  window.renderProfileStats = renderStats;
  loadProfileIntoForm();
  renderStats();
})();


// Theme toggle and multilingual i18n (Features page)
(function () {
  const storage = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  };

  // i18n dictionary
  const dict = {
    en: {
      features_title: 'Features',
      built_for_bharat: 'Built for Bharat — minimal, responsive, and secure.',
      user_login: 'User Login (Static)',
      expense_tracker: 'Expense Tracker',
      budget: 'Budget',
      investments: 'Investments',
      savings: 'Savings',
      rewards_loyalty: 'Rewards & Loyalty',
      features: 'Features',
      impact: 'Impact',
      about: 'About',
      contact: 'Contact',
      get_started: 'Get Started',
      finance_tools: 'Finance Tools'
    },
    hi: {
      features_title: 'विशेषताएँ',
      built_for_bharat: 'भारत के लिए निर्मित — सरल, उत्तरदायी और सुरक्षित।',
      user_login: 'उपयोगकर्ता लॉगिन (स्थिर)',
      expense_tracker: 'खर्च ट्रैकर',
      budget: 'बजट',
      investments: 'निवेश',
      savings: 'बचत',
      rewards_loyalty: 'रिवॉर्ड्स और लॉयल्टी',
      features: 'विशेषताएँ',
      impact: 'प्रभाव',
      about: 'के बारे में',
      contact: 'संपर्क',
      get_started: 'शुरू करें',
      finance_tools: 'वित्त उपकरण'
    }
  };

  function applyI18n(lang) {
    const strings = dict[lang] || dict.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (strings[key]) {
        el.textContent = strings[key];
      }
    });
  }

  function setTheme(theme) {
    const body = document.body;
    if (!body) return;
    const icon = document.getElementById('themeIcon');
    
    if (theme === 'light') {
      // Remove dark classes and add light classes
      body.classList.remove('bg-slate-950', 'text-slate-100');
      body.classList.add('bg-white', 'text-slate-900');
      
      // Update header background
      const header = document.querySelector('header');
      if (header) {
        header.classList.remove('bg-slate-950/80', 'border-white/10');
        header.classList.add('bg-white/80', 'border-slate-200');
      }
      
      // Update cards and sections
      document.querySelectorAll('.bg-white/5, .bg-slate-900/50').forEach(el => {
        el.classList.remove('bg-white/5', 'bg-slate-900/50', 'border-white/10');
        el.classList.add('bg-slate-50', 'border-slate-200');
      });
      
      // Update text colors
      document.querySelectorAll('.text-slate-300, .text-slate-400').forEach(el => {
        el.classList.remove('text-slate-300', 'text-slate-400');
        el.classList.add('text-slate-600', 'text-slate-500');
      });
      
      if (icon) icon.textContent = '☀️';
    } else {
      // Remove light classes and add dark classes
      body.classList.remove('bg-white', 'text-slate-900');
      body.classList.add('bg-slate-950', 'text-slate-100');
      
      // Update header background
      const header = document.querySelector('header');
      if (header) {
        header.classList.remove('bg-white/80', 'border-slate-200');
        header.classList.add('bg-slate-950/80', 'border-white/10');
      }
      
      // Update cards and sections
      document.querySelectorAll('.bg-slate-50, .bg-slate-100').forEach(el => {
        el.classList.remove('bg-slate-50', 'bg-slate-100', 'border-slate-200');
        el.classList.add('bg-white/5', 'bg-slate-900/50', 'border-white/10');
      });
      
      // Update text colors
      document.querySelectorAll('.text-slate-600, .text-slate-500').forEach(el => {
        el.classList.remove('text-slate-600', 'text-slate-500');
        el.classList.add('text-slate-300', 'text-slate-400');
      });
      
      if (icon) icon.textContent = '🌙';
    }
  }

  // Wait for DOM to be ready
  function initThemeAndLang() {
    const savedLang = storage.get('id_lang', 'en');
    const savedTheme = storage.get('id_theme', 'dark');
    
    // Apply saved settings
    try { 
      applyI18n(savedLang); 
      setTheme(savedTheme);
    } catch (e) {
      console.log('Theme/Lang init error:', e);
    }

    // Bind controls if present
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
      try { 
        langSelect.value = savedLang; 
      } catch {}
      langSelect.addEventListener('change', () => {
        const lang = langSelect.value;
        storage.set('id_lang', lang);
        applyI18n(lang);
      });
    }

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = storage.get('id_theme', 'dark');
        const next = current === 'dark' ? 'light' : 'dark';
        storage.set('id_theme', next);
        setTheme(next);
      });
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeAndLang);
  } else {
    initThemeAndLang();
  }
})();

