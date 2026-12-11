// @ts-check
async function authRequest(action, body) {
  const response = await fetch('/api/admin/session?action=' + encodeURIComponent(action), {
    method: body === undefined ? 'GET' : 'POST',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (!response.ok) throw new Error('auth_request_failed');
  return response.json();
}

// State
let session = null;
let currentLeads = [];
let currentPage = 1;
let totalCount = 0;
let adminsList = [];

// DOM Elements
const screenLogin = document.getElementById('login-screen');
const screenDashboard = document.getElementById('dashboard-screen');
const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
const userEmailEl = document.getElementById('user-email');
const btnLogout = document.getElementById('logout-btn');

const tbody = document.getElementById('leads-tbody');
const mobileList = document.getElementById('leads-mobile-list');
const loadingIndicator = document.getElementById('loading-indicator');

// Filters
const filterSearch = document.getElementById('filter-search');
const filterStatus = document.getElementById('filter-status');
const filterActivity = document.getElementById('filter-activity');
const filterFrom = document.getElementById('filter-from');
const filterTo = document.getElementById('filter-to');
const btnRefresh = document.getElementById('btn-refresh');
const btnExport = document.getElementById('btn-export');
const btnRetryEmails = document.getElementById('btn-retry-emails');

// Pagination
const btnPrev = document.getElementById('btn-prev-page');
const btnNext = document.getElementById('btn-next-page');
const pageInfo = document.getElementById('page-info');

// Init
async function init() {
  setupListeners();
  try {
    const data = await authRequest('get-session');
    if (data?.user) {
      session = data;
      showDashboard();
    }
  } catch {
    showLogin();
  }
}

function showLogin() {
  screenDashboard.classList.remove('active');
  screenLogin.classList.add('active');
}

function showDashboard() {
  screenLogin.classList.remove('active');
  screenDashboard.classList.add('active');
  userEmailEl.textContent = session.user.email;
  loadLeads(1);
}

function setupListeners() {
  const emailField = document.getElementById('admin-email');
  const codeField = document.getElementById('admin-code');
  const sendCode = document.getElementById('send-code');
  const passwordField = document.getElementById('admin-password');
  const resetFields = document.getElementById('reset-fields');
  const toggle = document.getElementById('reset-toggle');
  const submit = loginForm.querySelector('[type=submit]');
  let resetting = false;

  function showReset(enabled) {
    resetting = enabled;
    codeField.required = enabled;
    resetFields.hidden = !enabled;
    passwordField.minLength = enabled ? 12 : 1;
    passwordField.autocomplete = enabled ? 'new-password' : 'current-password';
    passwordField.value = '';
    codeField.value = '';
    submit.textContent = enabled ? 'Đặt mật khẩu' : 'Đăng nhập';
    toggle.textContent = enabled ? 'Quay lại đăng nhập' : 'Đặt hoặc quên mật khẩu';
  }

  toggle.addEventListener('click', () => {
    showReset(!resetting);
    loginMessage.className = 'alert hidden';
  });

  function notify(message, type = 'info') {
    loginMessage.textContent = message;
    loginMessage.className = 'alert alert-' + type;
  }

  sendCode.addEventListener('click', async () => {
    if (!emailField.reportValidity()) return;
    sendCode.disabled = true;
    try {
      const response = await fetch('/api/admin/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailField.value.trim() })
      });
      if (!response.ok) throw new Error('send_failed');
      notify('Nếu email có quyền quản trị, mã đặt lại mật khẩu sẽ được gửi vào hộp thư.');
      codeField.focus();
    } catch {
      notify('Chưa thể gửi mã. Vui lòng thử lại sau.', 'error');
    } finally {
      setTimeout(() => { sendCode.disabled = false; }, 30000);
    }
  });

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    notify('Đang đăng nhập…');
    try {
      const email = emailField.value.trim().toLowerCase();
      const password = passwordField.value;
      if (resetting) {
        await authRequest('email-otp/reset-password', { email, password, otp: codeField.value.trim() });
        showReset(false);
        notify('Đã đặt mật khẩu. Anh/chị có thể đăng nhập ngay.');
        passwordField.focus();
        return;
      }
      await authRequest('sign-in/email', { email, password });
      const data = await authRequest('get-session');
      if (!data?.user) throw new Error('no_session');
      session = data;
      passwordField.value = '';
      loginMessage.className = 'alert hidden';
      showDashboard();
    } catch {
      notify(resetting ? 'Chưa đặt được mật khẩu. Kiểm tra mã email hoặc yêu cầu mã mới.' : 'Email hoặc mật khẩu không đúng. Nếu chưa đặt mật khẩu trên hệ thống mới, hãy chọn Đặt hoặc quên mật khẩu.', 'error');
    } finally {
      submit.disabled = false;
    }
  });

  btnLogout.addEventListener('click', signOut);

  btnRefresh.addEventListener('click', () => loadLeads(1));
  filterStatus.addEventListener('change', () => loadLeads(1));
  filterActivity.addEventListener('change', () => loadLeads(1));
  filterFrom.addEventListener('change', () => loadLeads(1));
  filterTo.addEventListener('change', () => loadLeads(1));
  btnExport.addEventListener('click', () => exportExcel());
  btnRetryEmails.addEventListener('click', () => retryUnsentEmails());

  let searchTimeout;
  filterSearch.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => loadLeads(1), 500);
  });

  btnPrev.addEventListener('click', () => {
    if (currentPage > 1) loadLeads(currentPage - 1);
  });

  btnNext.addEventListener('click', () => {
    if (currentPage * 25 < totalCount) loadLeads(currentPage + 1);
  });
}

async function signOut() {
  session = null;
  currentLeads = [];
  adminsList = [];
  totalCount = 0;
  tbody.replaceChildren();
  mobileList.replaceChildren();
  showLogin();
  try {
    await authRequest('sign-out', {});
  } catch {
    loginMessage.textContent = 'Chưa thể kết thúc phiên trên máy chủ. Vui lòng tải lại trang và thử đăng xuất lại.';
    loginMessage.className = 'alert alert-error';
  }
}

async function fetchAPI(endpoint, options = {}) {
  const url = `/api/admin/leads${endpoint === '/' ? '' : endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  let res;
  try {
    res = await fetch(url, { ...options, headers });
  } catch (e) {
    throw new Error('Network error: ' + e.message);
  }
  const text = await res.text();
  let result = {};
  try {
    if (text) result = JSON.parse(text);
  } catch (e) {
    throw new Error(`Parse error. Status: ${res.status}. Body: ${text.slice(0,100)}`);
  }
  if (!res.ok) {
    throw new Error(result.error || `HTTP ${res.status} error: ${text.slice(0, 100)}`);
  }
  return result;
}

async function loadLeads(page = 1) {
  currentPage = page;
  loadingIndicator.classList.remove('hidden');
  tbody.innerHTML = '';
  mobileList.innerHTML = '';

  try {
    const query = new URLSearchParams({
      page: page.toString(),
      status: filterStatus.value,
      activity: filterActivity.value,
      q: filterSearch.value
    });
    if (filterFrom.value) query.set('from', filterFrom.value);
    if (filterTo.value) query.set('to', filterTo.value);

    const data = await fetchAPI(`?${query.toString()}`);
    currentLeads = data.leads;
    totalCount = data.count;
    adminsList = data.admins;

    updateSummary(data.summary);
    renderLeads();
    updatePagination();
  } catch (err) {
    console.error(err);
    if (err.message === 'unauthorized' || err.message === 'forbidden') {
      await signOut();
      loginMessage.textContent = err.message === 'forbidden'
        ? 'Email này chưa được cấp quyền quản trị SNA.'
        : 'Không xác thực được phiên đăng nhập. Vui lòng đăng nhập lại.';
      loginMessage.className = 'alert alert-error';
    }
  } finally {
    loadingIndicator.classList.add('hidden');
  }
}

function updateSummary(summary) {
  if (!summary) return;
  document.getElementById('stat-today').textContent = summary.today;
  document.getElementById('stat-consulting').textContent = summary.consulting;
  document.getElementById('stat-followup').textContent = summary.followUp;
  document.getElementById('stat-enrolled').textContent = summary.enrolled;
  document.getElementById('stat-sync-errors').textContent = summary.syncErrors;
}

function updatePagination() {
  const totalPages = Math.ceil(totalCount / 25) || 1;
  pageInfo.textContent = `Trang ${currentPage} / ${totalPages} (${totalCount} leads)`;
  btnPrev.disabled = currentPage <= 1;
  btnNext.disabled = currentPage >= totalPages;
}

function renderLeads() {
  if (currentLeads.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align: center">Không có dữ liệu</td></tr>';
    mobileList.innerHTML = '<div class="lead-card">Không có dữ liệu</div>';
    return;
  }

  currentLeads.forEach(lead => {
    // Desktop Row
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${lead.reference}</td>
      <td><strong>${escapeHTML(lead.student_name)}</strong><br><small>${escapeHTML(lead.grade) || 'Chưa rõ'}</small></td>
      <td>${escapeHTML(lead.parent_name)}</td>
      <td><a href="tel:${lead.phone_raw}">${lead.phone_raw}</a></td>
      <td>
        <div class="tag-list">
          ${(lead.activities || []).map(a => `<span class="tag">${activityName(a)}</span>`).join('')}
        </div>
      </td>
      <td>
        <select class="status-select" data-id="${lead.id}" data-original="${lead.status}">
          <option value="new" ${lead.status === 'new' ? 'selected' : ''}>Mới</option>
          <option value="contacted" ${lead.status === 'contacted' ? 'selected' : ''}>Đã liên hệ</option>
          <option value="consulting" ${lead.status === 'consulting' ? 'selected' : ''}>Đang tư vấn</option>
          <option value="qualified" ${lead.status === 'qualified' ? 'selected' : ''}>Tiềm năng</option>
          <option value="enrolled" ${lead.status === 'enrolled' ? 'selected' : ''}>Đã đăng ký</option>
          <option value="paid" ${lead.status === 'paid' ? 'selected' : ''}>Đã đóng học phí</option>
          <option value="not_interested" ${lead.status === 'not_interested' ? 'selected' : ''}>Không quan tâm</option>
          <option value="unreachable" ${lead.status === 'unreachable' ? 'selected' : ''}>Không liên lạc được</option>
        </select>
        ${lead.sheet_sync_status === 'failed' ? '<span title="Lỗi đồng bộ Google Sheet" class="text-red">Sheet lỗi</span>' : ''}
        ${lead.email_status === 'failed' ? '<span title="Email gửi lỗi" class="text-red">Email lỗi</span>' : ''}
        ${lead.email_status === 'skipped' ? '<span title="Lead cũ được tạo trước khi bật email" class="text-muted">Email cũ chưa gửi</span>' : ''}
      </td>
      <td>${new Date(lead.created_at).toLocaleDateString('vi-VN')}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-outline btn-sm btn-delete" data-id="${lead.id}">Xóa</button>
          ${lead.sheet_sync_status === 'failed' ? `<button class="btn btn-outline btn-sm btn-retry-sheet" data-id="${lead.id}">Gửi lại Sheet</button>` : ''}
          ${['failed', 'skipped'].includes(lead.email_status) ? `<button class="btn btn-outline btn-sm btn-retry-email" data-id="${lead.id}">Gửi lại email</button>` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);

    // Mobile Card
    const card = document.createElement('div');
    card.className = 'lead-card';
    card.innerHTML = `
      <div class="lead-card-header">
        <div>
          <div class="lead-card-title">${escapeHTML(lead.student_name)} - <small>${escapeHTML(lead.grade) || 'Chưa rõ'}</small></div>
          <div class="lead-card-meta">${lead.reference} - ${new Date(lead.created_at).toLocaleDateString('vi-VN')}</div>
        </div>
        <span class="status-badge ${lead.status}">${statusName(lead.status)}</span>
      </div>
      <div class="lead-card-meta">
        Phụ huynh: ${escapeHTML(lead.parent_name)}<br>
        SĐT: <a href="tel:${lead.phone_raw}">${lead.phone_raw}</a>
      </div>
      <div class="tag-list" style="margin-top: 0.5rem">
        ${(lead.activities || []).map(a => `<span class="tag">${activityName(a)}</span>`).join('')}
      </div>
      ${lead.sheet_sync_status === 'failed' || ['failed', 'skipped'].includes(lead.email_status) ? `
        <div class="integration-errors">
          ${lead.sheet_sync_status === 'failed' ? '<span class="text-red">Google Sheet chưa đồng bộ</span>' : ''}
          ${lead.email_status === 'failed' ? '<span class="text-red">Email gửi lỗi</span>' : ''}
          ${lead.email_status === 'skipped' ? '<span class="text-muted">Email cũ chưa gửi</span>' : ''}
        </div>
      ` : ''}
      <div class="lead-card-actions">
        <select class="status-select" data-id="${lead.id}" data-original="${lead.status}" style="padding: 0.25rem; font-size: 0.75rem;">
          <option value="new" ${lead.status === 'new' ? 'selected' : ''}>Mới</option>
          <option value="contacted" ${lead.status === 'contacted' ? 'selected' : ''}>Đã liên hệ</option>
          <option value="consulting" ${lead.status === 'consulting' ? 'selected' : ''}>Đang tư vấn</option>
          <option value="qualified" ${lead.status === 'qualified' ? 'selected' : ''}>Tiềm năng</option>
          <option value="enrolled" ${lead.status === 'enrolled' ? 'selected' : ''}>Đã đăng ký</option>
          <option value="paid" ${lead.status === 'paid' ? 'selected' : ''}>Đã đóng học phí</option>
          <option value="not_interested" ${lead.status === 'not_interested' ? 'selected' : ''}>Không quan tâm</option>
          <option value="unreachable" ${lead.status === 'unreachable' ? 'selected' : ''}>Không liên lạc được</option>
        </select>
        <button class="btn btn-outline btn-sm btn-delete" data-id="${lead.id}">Xóa</button>
        ${lead.sheet_sync_status === 'failed' ? `<button class="btn btn-outline btn-sm btn-retry-sheet" data-id="${lead.id}">Gửi lại Sheet</button>` : ''}
        ${['failed', 'skipped'].includes(lead.email_status) ? `<button class="btn btn-outline btn-sm btn-retry-email" data-id="${lead.id}">Gửi lại email</button>` : ''}
      </div>
    `;
    mobileList.appendChild(card);
  });

  // Attach event listeners for dynamic elements
  document.querySelectorAll('.status-select').forEach(sel => {
    sel.addEventListener('change', (e) => {
      if (confirm('Bạn có chắc chắn muốn thay đổi trạng thái của lead này?')) {
        updateLeadStatus(e.target.dataset.id, e.target.value);
        e.target.dataset.original = e.target.value; // Update original if confirmed
      } else {
        e.target.value = e.target.dataset.original; // Revert if canceled
      }
    });
  });
  document.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', (e) => deleteLead(e.target.dataset.id));
  });
  document.querySelectorAll('.btn-retry-sheet').forEach(btn => {
    btn.addEventListener('click', (e) => retrySheet(e.target.dataset.id));
  });
  document.querySelectorAll('.btn-retry-email').forEach(btn => {
    btn.addEventListener('click', (e) => retryEmail(e.target.dataset.id));
  });
}

async function updateLeadStatus(id, newStatus) {
  try {
    await fetchAPI('/', {
      method: 'PATCH',
      body: JSON.stringify({ id, patch: { status: newStatus } })
    });
    // Optimistic update not fully implemented, reload for simplicity and accurate summary
    loadLeads(currentPage);
  } catch (err) {
    alert('Lỗi khi cập nhật: ' + err.message);
    loadLeads(currentPage); // revert
  }
}

async function deleteLead(id) {
  if (!confirm('Bạn có chắc chắn muốn xóa mềm lead này?')) return;
  try {
    await fetchAPI('/', {
      method: 'DELETE',
      body: JSON.stringify({ id })
    });
    loadLeads(currentPage);
  } catch (err) {
    alert('Lỗi khi xóa: ' + err.message);
  }
}

async function retrySheet(id) {
  try {
    await fetchAPI('/', {
      method: 'POST',
      body: JSON.stringify({ id, action: 'retry-sheet' })
    });
    alert('Đã gửi yêu cầu đồng bộ lại Google Sheet');
    loadLeads(currentPage);
  } catch (err) {
    alert('Lỗi retry: ' + err.message);
  }
}

async function retryEmail(id) {
  try {
    await fetchAPI('/', {
      method: 'POST',
      body: JSON.stringify({ id, action: 'retry-email' })
    });
    alert('Email thông báo lead đã được gửi lại');
    loadLeads(currentPage);
  } catch (err) {
    alert('Chưa gửi được email: ' + err.message);
    loadLeads(currentPage);
  }
}

async function retryUnsentEmails() {
  if (!confirm('Gửi lại email cho toàn bộ lead đang ở trạng thái chưa gửi?')) return;
  const originalText = btnRetryEmails.textContent;
  btnRetryEmails.disabled = true;
  btnRetryEmails.textContent = 'Đang xếp hàng...';
  try {
    const result = await fetchAPI('/', {
      method: 'POST',
      body: JSON.stringify({ action: 'retry-unsent-emails' })
    });
    alert(result.scheduled
      ? `Đã xếp hàng gửi bù ${result.scheduled} email. Trạng thái sẽ được cập nhật sau ít phút.`
      : 'Không có email nào cần gửi bù.');
    loadLeads(currentPage);
  } catch (err) {
    alert('Chưa thể xếp hàng gửi bù: ' + err.message);
  } finally {
    btnRetryEmails.disabled = false;
    btnRetryEmails.textContent = originalText;
  }
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g,
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

function activityName(act) {
  const map = {
    'football': 'Bóng đá',
    'basketball': 'Bóng rổ',
    'dance': 'Nhảy hiện đại',
    'vovinam': 'Vovinam',
    'taekwondo': 'Taekwondo',
    'karate': 'Karate',
    'robotics': 'Robotics STEM',
    'drums': 'Trống hội',
    'zither': 'Đàn tranh'
  };
  return map[act] || act;
}

function statusName(status) {
  const map = {
    'new': 'Mới',
    'contacted': 'Đã liên hệ',
    'consulting': 'Đang tư vấn',
    'qualified': 'Tiềm năng',
    'enrolled': 'Đã đăng ký',
    'paid': 'Đã đóng học phí',
    'not_interested': 'Không quan tâm',
    'unreachable': 'Không liên lạc được'
  };
  return map[status] || status;
}


// ── Excel Export ──────────────────────────────────────────────────────────────
let excelLibraryPromise;

function loadExcelLibrary() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (!excelLibraryPromise) {
    excelLibraryPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
      script.async = true;
      script.onload = () => resolve(window.XLSX);
      script.onerror = () => reject(new Error('Không tải được thư viện xuất Excel'));
      document.head.appendChild(script);
    });
  }
  return excelLibraryPromise;
}

async function exportExcel() {
  if (!session) return;
  const originalText = btnExport.innerHTML;
  btnExport.disabled = true;
  btnExport.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Đang xuất...`;

  try {
    // Fetch ALL pages matching current filters (no pagination limit)
    let allLeads = [];
    let page = 1;
    const pageSize = 25;

    while (true) {
      const query = new URLSearchParams({
        page: page.toString(),
        status: filterStatus.value,
        activity: filterActivity.value,
        q: filterSearch.value
      });
      if (filterFrom.value) query.set('from', filterFrom.value);
      if (filterTo.value) query.set('to', filterTo.value);

      const data = await fetchAPI(`?${query.toString()}`);
      allLeads = allLeads.concat(data.leads || []);
      if (allLeads.length >= data.count || (data.leads || []).length < pageSize) break;
      page++;
    }

    if (allLeads.length === 0) {
      alert('Không có dữ liệu để xuất với bộ lọc hiện tại.');
      return;
    }

    // XLSX is intentionally loaded only when exporting so it cannot slow down
    // the admin dashboard's initial render.
    await loadExcelLibrary();

    // Build worksheet data
    const headers = [
      'Mã tham chiếu', 'Ngày đăng ký', 'Giờ đăng ký',
      'Tên phụ huynh', 'Số điện thoại',
      'Tên học sinh', 'Lớp',
      'Bộ môn quan tâm', 'Khung giờ',
      'Trạng thái', 'Người phụ trách',
      'Ngôn ngữ', 'Lỗi Sheet', 'Ngày đồng bộ Sheet'
    ];

    const rows = allLeads.map(lead => {
      const dt = new Date(lead.created_at);
      return [
        lead.reference,
        dt.toLocaleDateString('vi-VN'),
        dt.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        lead.parent_name,
        lead.phone_raw,
        lead.student_name,
        lead.grade,
        (lead.activities || []).map(a => activityName(a)).join(', '),
        (lead.time_slots || []).join(', '),
        statusName(lead.status),
        lead.assigned_to || '',
        lead.locale === 'en' ? 'Tiếng Anh' : 'Tiếng Việt',
        lead.sheet_sync_status,
        lead.sheet_synced_at ? new Date(lead.sheet_synced_at).toLocaleString('vi-VN') : ''
      ];
    });

    const wsData = [headers, ...rows];
    const ws = window.XLSX.utils.aoa_to_sheet(wsData);

    // Column widths
    ws['!cols'] = [
      {wch:18},{wch:14},{wch:10},{wch:24},{wch:14},
      {wch:24},{wch:8},{wch:30},{wch:16},
      {wch:16},{wch:18},{wch:12},{wch:12},{wch:20}
    ];

    const wb = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(wb, ws, 'Leads SNA');

    // Filename: SNA_Leads_YYYY-MM-DD.xlsx
    const today = new Date().toISOString().slice(0, 10);
    const fromSuffix = filterFrom.value ? `_tu-${filterFrom.value}` : '';
    const toSuffix = filterTo.value ? `_den-${filterTo.value}` : '';
    const fileName = `SNA_Leads_${today}${fromSuffix}${toSuffix}.xlsx`;

    window.XLSX.writeFile(wb, fileName);
    console.log(`Exported ${allLeads.length} leads → ${fileName}`);
  } catch (err) {
    console.error('Export error:', err);
    alert('Lỗi khi xuất file: ' + err.message);
  } finally {
    btnExport.disabled = false;
    btnExport.innerHTML = originalText;
  }
}

// Start
init();
