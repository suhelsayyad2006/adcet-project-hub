/**
 * ADCETProject Hub - Head of Department (HOD) Dashboard Engine
 * Departmental Scope Authentication & Read-Only Outcomes Analytics
 * 
 * Secure departmental access:
 * Requires Department Selection and exactly 8-character HOD password.
 * Scoped strictly to the authenticated department's data.
 * No options to delete projects or delete marks.
 */

const HOD_CREDENTIALS = {
  'Computer Science and Engineering': 'CSE@2026',
  'Mechanical Engineering': 'MEC@2026',
  'Electrical Engineering': 'ELE@2026',
  'Civil Engineering': 'CIV@2026',
  'Aeronautical Engineering': 'AER@2026',
  'Food Technology': 'FDT@2026',
  'Artificial Intelligence and Data Science': 'AID@2026',
  'Computer Science and Engineering (IOTCSBT)': 'IOT@2026',
  'Robotics and Artificial Intelligence': 'ROB@2026',
  'Electronics and Telecommunication Engineering': 'ETC@2026'
};

const AUTH_SESSION_KEY_HOD = 'edu_hod_authenticated';
const AUTH_DEPT_KEY_HOD = 'edu_hod_department';

// Attainment state
let currentAttainmentTab = 'all';
let cachedOverallAttainment = null;

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  checkHodAuthStatus();
});

// Dynamic Real-Time Synchronization across tabs / marks submissions
window.addEventListener('storage', (e) => {
  if (!e.key || e.key === STORAGE_KEY || e.key === DB_VERSION_KEY) {
    if (sessionStorage.getItem(AUTH_SESSION_KEY_HOD) === 'true') {
      applyFiltersAndRenderTable();
    }
  }
});

window.addEventListener('focus', () => {
  if (sessionStorage.getItem(AUTH_SESSION_KEY_HOD) === 'true') {
    applyFiltersAndRenderTable();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && sessionStorage.getItem(AUTH_SESSION_KEY_HOD) === 'true') {
    applyFiltersAndRenderTable();
  }
});

// ==========================================
// 1. HOD AUTHENTICATION GATE
// ==========================================
function checkHodAuthStatus() {
  const isAuth = sessionStorage.getItem(AUTH_SESSION_KEY_HOD) === 'true';
  const currentDept = sessionStorage.getItem(AUTH_DEPT_KEY_HOD) || '';

  const loginGate = document.getElementById('login-gate');
  const dashboardContent = document.getElementById('dashboard-main-content');
  const hodHeaderControls = document.getElementById('hod-header-controls');
  const headerDeptName = document.getElementById('header-dept-name');
  const navDeptIndicator = document.getElementById('nav-dept-indicator');
  const hodFilterDeptLabel = document.getElementById('hod-filter-dept-label');

  if (isAuth && currentDept) {
    if (loginGate) loginGate.classList.add('hidden');
    if (dashboardContent) dashboardContent.classList.remove('hidden');
    if (hodHeaderControls) hodHeaderControls.classList.remove('hidden');

    if (headerDeptName) headerDeptName.textContent = currentDept;
    if (navDeptIndicator) navDeptIndicator.textContent = currentDept;
    if (hodFilterDeptLabel) hodFilterDeptLabel.textContent = currentDept;

    applyFiltersAndRenderTable();
  } else {
    if (loginGate) loginGate.classList.remove('hidden');
    if (dashboardContent) dashboardContent.classList.add('hidden');
    if (hodHeaderControls) hodHeaderControls.classList.add('hidden');

    const deptSelect = document.getElementById('hod-dept-select');
    if (deptSelect && currentDept) {
      deptSelect.value = currentDept;
    }
    const pwdInput = document.getElementById('hod-password-input');
    if (pwdInput) {
      pwdInput.value = '';
      setTimeout(() => pwdInput.focus(), 150);
    }
  }
}

function handleHodLoginSubmit(e) {
  if (e) e.preventDefault();

  const deptSelect = document.getElementById('hod-dept-select');
  const pwdInput = document.getElementById('hod-password-input');
  const errorMsg = document.getElementById('login-error-msg');
  const errorText = document.getElementById('login-error-text');

  const selectedDept = deptSelect ? deptSelect.value.trim() : '';
  const enteredPassword = pwdInput ? pwdInput.value.trim() : '';

  if (!selectedDept) {
    if (errorMsg) {
      if (errorText) errorText.textContent = 'Please select your Engineering Department.';
      errorMsg.classList.remove('hidden');
    }
    if (deptSelect) deptSelect.focus();
    return false;
  }

  const expectedPassword = HOD_CREDENTIALS[selectedDept];

  if (expectedPassword && enteredPassword === expectedPassword) {
    sessionStorage.setItem(AUTH_SESSION_KEY_HOD, 'true');
    sessionStorage.setItem(AUTH_DEPT_KEY_HOD, selectedDept);

    if (errorMsg) errorMsg.classList.add('hidden');
    if (pwdInput) pwdInput.value = '';

    showToast(`Authenticated as HOD: ${selectedDept}`, 'success');
    checkHodAuthStatus();
  } else {
    if (errorMsg) {
      if (errorText) errorText.textContent = `Invalid 8-character password for ${selectedDept}. Please verify and try again.`;
      errorMsg.classList.remove('hidden');
    }
    if (pwdInput) {
      pwdInput.classList.add('border-rose-500', 'ring-2', 'ring-rose-300');
      pwdInput.focus();
      setTimeout(() => {
        pwdInput.classList.remove('border-rose-500', 'ring-2', 'ring-rose-300');
      }, 1500);
    }
  }
  return false;
}

function handleHodLogout() {
  const currentDept = sessionStorage.getItem(AUTH_DEPT_KEY_HOD) || 'Department';
  if (confirm(`Are you sure you want to log out of the ${currentDept} HOD session?`)) {
    sessionStorage.removeItem(AUTH_SESSION_KEY_HOD);
    sessionStorage.removeItem(AUTH_DEPT_KEY_HOD);
    showToast('HOD session ended securely.', 'info');
    checkHodAuthStatus();
  }
}

function togglePasswordVisibility() {
  const pwdInput = document.getElementById('hod-password-input');
  const icon = document.getElementById('pwd-toggle-icon');
  if (!pwdInput) return;

  if (pwdInput.type === 'password') {
    pwdInput.type = 'text';
    if (icon) icon.className = 'fa-regular fa-eye-slash text-slate-400';
  } else {
    pwdInput.type = 'password';
    if (icon) icon.className = 'fa-regular fa-eye text-slate-400';
  }
}

// ==========================================
// 2. DEPARTMENT-SCOPED STATS & METRICS
// ==========================================
function updateDepartmentBadgeCounts(departmentProjects) {
  const totalProjects = departmentProjects.length;
  let totalStudents = 0;
  let complexCount = 0;
  const uniqueSDGs = new Set();

  departmentProjects.forEach(p => {
    totalStudents += (p.memberCount || 1);
    if (p.isComplexProblem === 'Yes') complexCount++;
    (p.mappedSDGs || []).forEach(sdg => uniqueSDGs.add(sdg));
  });

  const statProjects = document.getElementById('stat-total-projects');
  const statStudents = document.getElementById('stat-total-students');
  const statComplex = document.getElementById('stat-complex-problems');
  const statSdgs = document.getElementById('stat-sdgs-mapped');

  if (statProjects) statProjects.textContent = totalProjects;
  if (statStudents) statStudents.textContent = totalStudents;
  if (statComplex) statComplex.textContent = `${complexCount} / ${totalProjects}`;
  if (statSdgs) statSdgs.textContent = `${uniqueSDGs.size} / 17`;
}

// ==========================================
// 3. APPLY FILTERS & POPULATE TABLES
// ==========================================
function applyFiltersAndRenderTable() {
  const currentDept = sessionStorage.getItem(AUTH_DEPT_KEY_HOD);
  if (!currentDept) return;

  const allProjects = getStoredProjects();
  
  // Strict Scope: Only this department's projects
  const deptProjects = allProjects.filter(p => p.department === currentDept);
  updateDepartmentBadgeCounts(deptProjects);

  const searchQuery = (document.getElementById('dashboard-search')?.value || '').toLowerCase().trim();
  const filterYear = document.getElementById('filter-academic-year')?.value || '';
  const filterSem = document.getElementById('filter-semester')?.value || '';

  const filtered = deptProjects.filter(p => {
    if (filterYear && p.academicYear !== filterYear) return false;
    if (filterSem && p.semester !== filterSem) return false;

    if (searchQuery) {
      const matchId = (p.id || '').toLowerCase().includes(searchQuery);
      const matchTitle = (p.projectTitle || '').toLowerCase().includes(searchQuery);
      const matchGuide = (p.guideName || '').toLowerCase().includes(searchQuery);
      const matchLeaderName = (p.leader?.name || '').toLowerCase().includes(searchQuery);
      const matchLeaderUrn = (p.leader?.urn || '').toLowerCase().includes(searchQuery);

      const matchMembers = (p.teamMembers || []).some(m => 
        (m.name || '').toLowerCase().includes(searchQuery) || 
        (m.urn || '').toLowerCase().includes(searchQuery)
      );

      if (!matchId && !matchTitle && !matchGuide && !matchLeaderName && !matchLeaderUrn && !matchMembers) {
        return false;
      }
    }
    return true;
  });

  renderProjectsTableRows(filtered, deptProjects.length);

  // Compute and Render Dynamic Outcome Attainments for this Department
  const overallAttainment = calculateOverallOutcomeAttainments(filtered, currentDept);
  cachedOverallAttainment = overallAttainment;
  renderAttainmentDashboard(overallAttainment);

  // Compute and Render Project Formulation & Classification Analytics for this Department
  renderFormulationAnalytics(filtered, currentDept);
}

function renderProjectsTableRows(projects, totalDeptCount = 0) {
  const tableBody = document.getElementById('projects-table-body');
  const countIndicator = document.getElementById('showing-records-count');

  if (countIndicator) {
    countIndicator.textContent = `Showing ${projects.length} of ${totalDeptCount || projects.length} department projects`;
  }

  if (!tableBody) return;

  if (projects.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="8" class="p-8 text-center text-slate-400">
          <i class="fa-solid fa-folder-open text-2xl mb-2 text-slate-300 block"></i>
          <p class="font-bold text-slate-600">No project records found.</p>
          <p class="text-xs text-slate-400 mt-1">No projects matched the selected academic cadence or search query.</p>
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = projects.map(p => {
    // Mapped Outcomes preview badges
    const allOutcomes = [...(p.mappedPOs || []), ...(p.mappedPSOs || [])];
    const previewOutcomes = allOutcomes.slice(0, 5);
    const remainingCount = allOutcomes.length - previewOutcomes.length;

    const outcomesPreview = previewOutcomes.map(code => {
      const isPso = code.startsWith('PSO');
      return `
        <span class="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded ${
          isPso ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-sky-100 text-sky-800 border border-sky-200'
        }">
          ${code}
        </span>
      `;
    }).join(' ');

    const remainingBadge = remainingCount > 0 
      ? `<span class="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">+${remainingCount}</span>` 
      : '';

    // Team members summary
    const totalMembers = p.memberCount || ((p.teamMembers ? p.teamMembers.length : 0) + 1);
    const membersListTooltip = [
      `Leader: ${p.leader?.name || '-'} (${p.leader?.urn || '-'})`,
      ...(p.teamMembers || []).map((m, idx) => `M${idx + 2}: ${m.name} (${m.urn})`)
    ].join('\n');

    // Evaluation Status
    let marksStatusHtml = '';
    let directAttainmentSummary = '';
    if (p.evaluationMarks && p.evaluationMarks.students && Object.keys(p.evaluationMarks.students).length > 0) {
      const studentMarksList = Object.values(p.evaluationMarks.students);
      const avgMarks = Math.round(studentMarksList.reduce((acc, s) => acc + (s.totalMarks || 0), 0) / studentMarksList.length);
      marksStatusHtml = `
        <div class="flex flex-col items-center gap-1">
          <span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
            <i class="fa-solid fa-circle-check text-emerald-500 text-[10px]"></i> Evaluated
          </span>
          <span class="text-[11px] font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">Avg: ${avgMarks}/100</span>
        </div>
      `;

      // Project-level direct attainment metric
      const singleAtt = calculateProjectAllOutcomesAttainment(p);
      const allSingle = [...Object.values(singleAtt.poAttainments), ...Object.values(singleAtt.psoAttainments)];
      if (allSingle.length > 0) {
        const avgScore3 = (allSingle.reduce((acc, a) => acc + a.scoreOut3, 0) / allSingle.length).toFixed(2);
        directAttainmentSummary = `
          <div class="text-[10px] text-slate-500 font-mono mt-1 text-center">
            Attainment: <strong class="text-indigo-900">${avgScore3} / 3.00</strong>
          </div>
        `;
      }
    } else {
      marksStatusHtml = `
        <span class="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
          <i class="fa-regular fa-clock text-amber-500 text-[10px]"></i> Not Filled
        </span>
      `;
    }

    return `
      <tr class="hover:bg-slate-50/80 transition border-b border-slate-100 text-xs">
        <td class="py-3 px-3 font-mono font-bold text-indigo-900 whitespace-nowrap">
          ${escapeHtml(p.id)}
        </td>

        <td class="py-3 px-3 max-w-xs">
          <div class="font-bold text-slate-900 text-xs line-clamp-2" title="${escapeHtml(p.projectTitle || '')}">
            ${escapeHtml(p.projectTitle || 'Untitled Project')}
          </div>
          <div class="text-[11px] text-slate-500 font-medium mt-1">
            <span class="px-1.5 py-0.5 rounded bg-slate-100 font-semibold border border-slate-200">${escapeHtml(p.academicYear || '-')}</span>
            <span class="ml-1 text-slate-400">(${escapeHtml(p.semester || '')} Sem)</span>
          </div>
        </td>

        <td class="py-3 px-3 whitespace-nowrap">
          <div class="font-bold text-slate-800 text-xs">${escapeHtml(p.guideName || 'Unassigned')}</div>
          <div class="text-[10px] text-slate-400 font-mono">${escapeHtml(p.guideEmail || '')}</div>
        </td>

        <td class="py-3 px-3 whitespace-nowrap">
          <span class="cursor-help inline-flex items-center gap-1.5 text-xs text-slate-700 font-medium bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg border border-slate-200 transition" title="${escapeHtml(membersListTooltip)}">
            <i class="fa-solid fa-users text-sky-600 text-[11px]"></i>
            <span>${totalMembers} Students</span>
          </span>
          <div class="text-[10px] text-slate-500 mt-1 truncate max-w-[130px]">
            Leader: ${escapeHtml(p.leader?.name || '-')}
          </div>
        </td>

        <td class="py-3 px-3">
          <div class="flex items-center gap-1 flex-wrap">
            ${p.isComplexProblem === 'Yes' ? '<span class="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200" title="Complex Engineering Problem Solved"><i class="fa-solid fa-brain text-[9px]"></i> Complex Problem</span>' : ''}
            ${(p.projectTypes || []).map(t => `<span class="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-purple-50 text-purple-700 border border-purple-200">${escapeHtml(t)}</span>`).join('')}
            ${(p.mappedSDGs && p.mappedSDGs.length > 0) ? `<span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200" title="${p.mappedSDGs.join(', ')}">${p.mappedSDGs.length} SDGs</span>` : ''}
          </div>
        </td>

        <td class="py-3 px-3 text-center">
          <div class="flex items-center justify-center gap-1 flex-wrap">
            ${outcomesPreview}
            ${remainingBadge}
          </div>
          ${directAttainmentSummary}
        </td>

        <td class="py-3 px-3 text-center">
          ${marksStatusHtml}
        </td>

        <!-- READ-ONLY ACTION: View Dossier only, NO Delete Options -->
        <td class="py-3 px-3 text-center whitespace-nowrap">
          <button onclick="openViewModal('${escapeHtml(p.id)}')" title="View complete details & rubrics" class="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 hover:text-indigo-800 text-xs font-bold rounded-lg border border-indigo-200 transition inline-flex items-center gap-1.5 shadow-2xs">
            <i class="fa-solid fa-eye text-xs"></i>
            <span>View Details</span>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function resetFilters() {
  const searchInput = document.getElementById('dashboard-search');
  const yearSelect = document.getElementById('filter-academic-year');
  const semSelect = document.getElementById('filter-semester');

  if (searchInput) searchInput.value = '';
  if (yearSelect) yearSelect.value = '';
  if (semSelect) semSelect.value = '';

  applyFiltersAndRenderTable();
}

// ==========================================
// 4. ATTAINMENT DASHBOARD & MATRIX RENDERING
// ==========================================
function setAttainmentTab(tabKey) {
  currentAttainmentTab = tabKey;
  
  const tabAll = document.getElementById('tab-att-all');
  const tabPo = document.getElementById('tab-att-po');
  const tabPso = document.getElementById('tab-att-pso');

  const activeClasses = ['border-indigo-600', 'text-indigo-700', 'font-bold'];
  const inactiveClasses = ['border-transparent', 'text-slate-500', 'hover:text-slate-800', 'font-semibold'];

  [tabAll, tabPo, tabPso].forEach(btn => {
    if (btn) {
      btn.classList.remove(...activeClasses);
      btn.classList.add(...inactiveClasses);
    }
  });

  const activeBtn = tabKey === 'po' ? tabPo : (tabKey === 'pso' ? tabPso : tabAll);
  if (activeBtn) {
    activeBtn.classList.remove(...inactiveClasses);
    activeBtn.classList.add(...activeClasses);
  }

  renderAttainmentTableRows();
}

// Backward compatibility alias
function switchAttainmentTab(tabKey) {
  setAttainmentTab(tabKey);
}

function renderAttainmentDashboard(attainmentData) {
  if (!attainmentData) return;

  const currentDept = sessionStorage.getItem(AUTH_DEPT_KEY_HOD) || attainmentData.department;

  const matrixDept = document.getElementById('matrix-dept-name');
  if (matrixDept) matrixDept.textContent = currentDept;

  const deptBadge = document.getElementById('attainment-scope-badge');
  if (deptBadge) deptBadge.textContent = `${currentDept} Scope`;

  // Quick header summary cards
  const statAvgPoDirect = document.getElementById('stat-avg-po-direct');
  const statPoTargetStatus = document.getElementById('stat-po-target-status');
  const statAvgPsoDirect = document.getElementById('stat-avg-pso-direct');
  const statPsoTargetStatus = document.getElementById('stat-pso-target-status');

  const avgPo = attainmentData.summary?.avgPoPercentage ?? 0;
  const avgPso = attainmentData.summary?.avgPsoPercentage ?? 0;
  const score3Po = attainmentData.summary?.overallAvgScoreOut3 ?? 0;
  const score3Pso = attainmentData.summary?.psoAvgScoreOut3 ?? 0;
  const overallLvl = attainmentData.summary?.overallAttainmentLevel ?? 0;

  if (statAvgPoDirect) statAvgPoDirect.textContent = `${avgPo}%`;
  if (statPoTargetStatus) {
    statPoTargetStatus.textContent = `Attainment: ${score3Po.toFixed(2)} / 3.00 (${attainmentData.summary?.overallAttainmentLevelLabel || 'Pending'})`;
  }

  if (statAvgPsoDirect) statAvgPsoDirect.textContent = `${avgPso}%`;
  if (statPsoTargetStatus) {
    statPsoTargetStatus.textContent = `Attainment: ${score3Pso.toFixed(2)} / 3.00 (Level ${overallLvl})`;
  }

  renderAttainmentTableRows();
}

function renderAttainmentTableRows() {
  const tbody = document.getElementById('attainment-table-body');
  if (!tbody || !cachedOverallAttainment) return;

  const outcomesMap = cachedOverallAttainment.outcomes || {};
  let list = Object.values(outcomesMap);

  if (currentAttainmentTab === 'po') {
    list = list.filter(o => o.definition.type === 'PO');
  } else if (currentAttainmentTab === 'pso') {
    list = list.filter(o => o.definition.type === 'PSO');
  }

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="p-8 text-center text-slate-400">
          <i class="fa-solid fa-chart-pie text-2xl mb-2 text-slate-300 block"></i>
          <p class="font-bold text-slate-600">No Program Outcomes mapped.</p>
          <p class="text-xs text-slate-400 mt-1">No project records found in this department for the selected outcome category.</p>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list.map(item => {
    const isPso = item.definition.type === 'PSO';
    const code = item.definition.code;
    const title = item.definition.title;
    const desc = item.definition.desc;

    const badgeClass = isPso 
      ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
      : 'bg-indigo-100 text-indigo-900 border-indigo-300';

    if (item.status === 'not_mapped') {
      return `
        <tr class="hover:bg-slate-50 transition border-b border-slate-100 opacity-60">
          <td class="py-3 px-3">
            <span class="inline-block px-2 py-0.5 rounded-md font-black text-xs border ${badgeClass}">${code}</span>
          </td>
          <td class="py-3 px-3">
            <div class="font-bold text-slate-800">${escapeHtml(title)}</div>
            <div class="text-[11px] text-slate-400 line-clamp-1">${escapeHtml(desc)}</div>
          </td>
          <td class="py-3 px-2 text-center text-slate-400 font-mono">0 / 0</td>
          <td class="py-3 px-2 text-center text-slate-400 font-mono">&ge; 80% Marks</td>
          <td class="py-3 px-2 text-center text-slate-400 font-mono">-</td>
          <td class="py-3 px-3 text-slate-400 italic text-[11px]">Not mapped in department projects</td>
          <td class="py-3 px-2 text-center text-slate-400 font-mono">-</td>
          <td class="py-3 px-2 text-center">
            <span class="text-slate-300 text-[11px]">-</span>
          </td>
        </tr>
      `;
    }

    if (item.status === 'not_evaluated' || !item.evaluatedProjectsCount) {
      return `
        <tr class="hover:bg-slate-50 transition border-b border-slate-100">
          <td class="py-3 px-3">
            <span class="inline-block px-2 py-0.5 rounded-md font-black text-xs border ${badgeClass}">${code}</span>
          </td>
          <td class="py-3 px-3">
            <div class="font-bold text-slate-800">${escapeHtml(title)}</div>
            <div class="text-[11px] text-slate-500 line-clamp-1" title="${escapeHtml(desc)}">${escapeHtml(desc)}</div>
          </td>
          <td class="py-3 px-2 text-center font-mono">
            <span class="font-bold text-slate-800">${item.mappedProjectsCount || 0}</span>
            <span class="text-slate-400">/</span>
            <span class="text-amber-600 font-bold">0</span>
          </td>
          <td class="py-3 px-2 text-center">
            <span class="text-[11px] font-semibold text-slate-700">&ge; 80% Marks</span>
            <div class="text-[10px] text-slate-400">Target: Level 3</div>
          </td>
          <td class="py-3 px-2 text-center text-slate-400 font-mono">Pending</td>
          <td class="py-3 px-3">
            <span class="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
              Awaiting Marks
            </span>
          </td>
          <td class="py-3 px-2 text-center">
            <span class="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">Pending</span>
          </td>
          <td class="py-3 px-2 text-center">
            <button onclick="openPoBreakdownModal('${code}')" class="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 transition">
              Details
            </button>
          </td>
        </tr>
      `;
    }

    // Evaluated state
    let barColor = 'bg-emerald-500';
    let levelBadge = '';
    if (item.overallLevel === 3) {
      barColor = 'bg-emerald-500';
      levelBadge = `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs"><i class="fa-solid fa-circle-check text-emerald-600 text-[10px]"></i> Level 3 (High)</span>`;
    } else if (item.overallLevel === 2) {
      barColor = 'bg-sky-500';
      levelBadge = `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-300 shadow-2xs"><i class="fa-solid fa-circle-check text-sky-600 text-[10px]"></i> Level 2 (Medium)</span>`;
    } else if (item.overallLevel === 1) {
      barColor = 'bg-amber-500';
      levelBadge = `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 shadow-2xs"><i class="fa-solid fa-circle-exclamation text-amber-600 text-[10px]"></i> Level 1 (Low)</span>`;
    } else {
      barColor = 'bg-rose-500';
      levelBadge = `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 shadow-2xs">Level 0 (Unattained)</span>`;
    }

    return `
      <tr class="hover:bg-slate-50/80 transition border-b border-slate-100">
        <td class="py-3 px-3">
          <span class="inline-block px-2 py-0.5 rounded-md font-black text-xs border ${badgeClass}">${code}</span>
        </td>
        <td class="py-3 px-3">
          <div class="font-bold text-slate-900">${escapeHtml(title)}</div>
          <div class="text-[11px] text-slate-500 line-clamp-1" title="${escapeHtml(desc)}">${escapeHtml(desc)}</div>
        </td>
        <td class="py-3 px-2 text-center font-mono">
          <span class="font-bold text-slate-800">${item.mappedProjectsCount}</span>
          <span class="text-slate-400">/</span>
          <span class="font-bold text-emerald-700">${item.evaluatedProjectsCount}</span>
        </td>
        <td class="py-3 px-2 text-center">
          <span class="inline-block font-mono font-bold text-xs px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-800">
            &ge; 80% Marks
          </span>
          <div class="text-[10px] text-indigo-700 font-semibold mt-0.5">Target: Level 3 (80%)</div>
        </td>
        <td class="py-3 px-2 text-center">
          <span class="inline-block font-mono font-bold text-xs px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-900">
            ${item.overallBenchmarkRate}%
          </span>
          <div class="text-[10px] text-slate-500 font-medium mt-0.5">${item.totalAboveTarget} / ${item.totalStudents} Students</div>
        </td>
        <td class="py-3 px-3">
          <div class="flex items-center gap-2">
            <div class="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
              <div class="${barColor} h-2 rounded-full transition-all duration-500" style="width: ${Math.min(item.overallPercentage, 100)}%"></div>
            </div>
            <span class="font-bold font-mono text-xs text-slate-900 w-12 text-right shrink-0">${item.overallPercentage}%</span>
          </div>
        </td>
        <td class="py-3 px-2 text-center">
          <div class="flex items-center justify-center gap-1.5 flex-wrap">
            <span class="font-mono font-black text-xs text-slate-900">${item.overallScoreOut3.toFixed(2)}</span>
            ${levelBadge}
          </div>
        </td>
        <td class="py-3 px-2 text-center">
          <button onclick="openPoBreakdownModal('${code}')" class="px-2.5 py-1 rounded-lg border border-indigo-200 hover:bg-indigo-50 text-indigo-700 font-bold text-[11px] transition shadow-2xs inline-flex items-center gap-1">
            <i class="fa-solid fa-list-check text-[10px]"></i> Breakdown
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// ==========================================
// 5. PO BREAKDOWN MODAL
// ==========================================
function openPoBreakdownModal(outcomeCode) {
  if (!cachedOverallAttainment || !cachedOverallAttainment.outcomes) return;
  const out = cachedOverallAttainment.outcomes[outcomeCode];
  if (!out) return;

  const modal = document.getElementById('po-breakdown-modal');
  const badgeEl = document.getElementById('breakdown-modal-badge');
  const titleEl = document.getElementById('breakdown-modal-title');
  const metaEl = document.getElementById('breakdown-modal-meta');
  const descEl = document.getElementById('breakdown-modal-desc-box');
  const statsEl = document.getElementById('breakdown-modal-stats');
  const tbody = document.getElementById('breakdown-modal-table-body');

  const isPso = out.definition.type === 'PSO';
  if (badgeEl) {
    badgeEl.textContent = out.definition.code;
    badgeEl.className = isPso 
      ? 'px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-black text-xs' 
      : 'px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-black text-xs';
  }

  if (titleEl) titleEl.textContent = out.definition.title;
  if (metaEl) metaEl.textContent = `${isPso ? 'Program Specific Outcome (PSO)' : 'Universal Program Outcome (PO)'} • Avg Score: ${out.overallPercentage}% | Attainment: ${out.overallScoreOut3.toFixed(2)} / 3.00 (Level ${out.overallLevel})`;
  if (descEl) descEl.textContent = out.definition.desc;
  if (statsEl) statsEl.textContent = `${out.evaluatedProjectsCount} of ${out.mappedProjectsCount} Mapped Projects Evaluated`;

  if (tbody) {
    if (!out.contributingProjects || out.contributingProjects.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-slate-400 italic">No department projects mapped to this outcome.</td></tr>`;
    } else {
      tbody.innerHTML = out.contributingProjects.map(cp => {
        if (cp.status !== 'evaluated') {
          return `
            <tr class="hover:bg-slate-50 border-b border-slate-100">
              <td class="p-3">
                <div class="font-bold text-slate-900">${escapeHtml(cp.projectId)}</div>
                <div class="text-[11px] text-slate-500 line-clamp-1">${escapeHtml(cp.projectTitle)}</div>
              </td>
              <td class="p-3 font-medium text-slate-700">${escapeHtml(cp.guideName)}</td>
              <td class="p-3 text-center font-mono text-slate-500">${cp.criteriaCount || '-'}</td>
              <td class="p-3 text-center font-mono text-slate-400">-</td>
              <td class="p-3 text-center text-amber-600 font-semibold text-[11px]">Marks Pending</td>
              <td class="p-3 text-center text-slate-400 font-mono">-</td>
              <td class="p-3 text-center">
                <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">Pending Marks</span>
              </td>
            </tr>
          `;
        }

        const lvlClass = cp.level === 3 
          ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
          : (cp.level === 2 ? 'bg-sky-100 text-sky-800 border-sky-300' : 'bg-amber-100 text-amber-800 border-amber-300');

        return `
          <tr class="hover:bg-slate-50 border-b border-slate-100">
            <td class="p-3">
              <div class="font-bold text-slate-900">${escapeHtml(cp.projectId)}</div>
              <div class="text-[11px] text-slate-600 line-clamp-1" title="${escapeHtml(cp.projectTitle)}">${escapeHtml(cp.projectTitle)}</div>
            </td>
            <td class="p-3 font-medium text-slate-700">${escapeHtml(cp.guideName)}</td>
            <td class="p-3 text-center font-mono font-bold text-slate-800">${cp.criteriaCount}</td>
            <td class="p-3 text-center font-mono text-slate-700 text-xs">${cp.totalStudentsEvaluated || 4} Students</td>
            <td class="p-3 text-center font-mono font-bold text-slate-800">
              <span class="px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs">${cp.benchmarkRate}%</span>
              <div class="text-[10px] text-slate-500 font-medium mt-0.5">${cp.studentsAboveTarget || 0} / ${cp.totalStudentsEvaluated || 4} Met Target</div>
            </td>
            <td class="p-3 text-center">
              <span class="font-mono font-black text-xs text-slate-900">${cp.percentage}%</span>
            </td>
            <td class="p-3 text-center">
              <div class="flex items-center justify-center gap-1.5 flex-wrap">
                <span class="font-mono font-black text-xs text-slate-900">${cp.scoreOut3.toFixed(2)}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${lvlClass}">${cp.levelLabel}</span>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }
  }

  if (modal) modal.classList.remove('hidden');
}

function closePoBreakdownModal() {
  const modal = document.getElementById('po-breakdown-modal');
  if (modal) modal.classList.add('hidden');
}

// ==========================================
// 6. FORMULATION & CLASSIFICATION ANALYTICS
// ==========================================
function renderFormulationAnalytics(projects, department) {
  const deptTag = document.getElementById('formulation-dept-tag');
  const complexBadge = document.getElementById('formulation-complex-badge');
  const sdgAddressedCount = document.getElementById('sdg-addressed-count');
  const sdgContainer = document.getElementById('sdg-distribution-container');
  const typesTotalBadge = document.getElementById('types-total-badge');
  const typesContainer = document.getElementById('types-distribution-container');
  const factorsTotalBadge = document.getElementById('factors-total-badge');
  const factorsContainer = document.getElementById('factors-distribution-container');

  if (deptTag) deptTag.textContent = department || 'Department';

  const totalProjects = projects.length;
  const complexProjects = projects.filter(p => p.isComplexProblem === 'Yes');
  const complexCount = complexProjects.length;
  const complexPct = totalProjects > 0 ? Math.round((complexCount / totalProjects) * 100) : 0;

  if (complexBadge) {
    complexBadge.textContent = `Complex Problems: ${complexCount} / ${totalProjects} (${complexPct}%)`;
    if (complexPct >= 60) {
      complexBadge.className = 'px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-bold border border-emerald-200';
    } else if (complexPct > 0) {
      complexBadge.className = 'px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 text-[11px] font-bold border border-indigo-200';
    } else {
      complexBadge.className = 'px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold border border-slate-200';
    }
  }

  // 1. UN Sustainable Development Goals (SDG 1 - 17)
  const sdgDefs = (typeof SDG_DEFINITIONS !== 'undefined' && Array.isArray(SDG_DEFINITIONS))
    ? SDG_DEFINITIONS
    : [
        { id: 'SDG 1', num: 1, title: 'No Poverty', color: '#E5243B', icon: 'fa-hand-holding-dollar' },
        { id: 'SDG 2', num: 2, title: 'Zero Hunger', color: '#DDA63A', icon: 'fa-wheat-awn' },
        { id: 'SDG 3', num: 3, title: 'Good Health and Well-being', color: '#4C9F38', icon: 'fa-heart-pulse' },
        { id: 'SDG 4', num: 4, title: 'Quality Education', color: '#C5192D', icon: 'fa-graduation-cap' },
        { id: 'SDG 5', num: 5, title: 'Gender Equality', color: '#FF3A21', icon: 'fa-venus-mars' },
        { id: 'SDG 6', num: 6, title: 'Clean Water and Sanitation', color: '#26BDE2', icon: 'fa-droplet' },
        { id: 'SDG 7', num: 7, title: 'Affordable and Clean Energy', color: '#FCC30B', icon: 'fa-bolt' },
        { id: 'SDG 8', num: 8, title: 'Decent Work and Economic Growth', color: '#A21942', icon: 'fa-chart-line' },
        { id: 'SDG 9', num: 9, title: 'Industry, Innovation, and Infrastructure', color: '#FD6925', icon: 'fa-industry' },
        { id: 'SDG 10', num: 10, title: 'Reduced Inequalities', color: '#DD1367', icon: 'fa-scale-balanced' },
        { id: 'SDG 11', num: 11, title: 'Sustainable Cities and Communities', color: '#FD9D24', icon: 'fa-city' },
        { id: 'SDG 12', num: 12, title: 'Responsible Consumption and Production', color: '#BF8B2E', icon: 'fa-recycle' },
        { id: 'SDG 13', num: 13, title: 'Climate Action', color: '#3F7E44', icon: 'fa-cloud-sun-rain' },
        { id: 'SDG 14', num: 14, title: 'Life Below Water', color: '#0A97D9', icon: 'fa-fish-fins' },
        { id: 'SDG 15', num: 15, title: 'Life on Land', color: '#56C02B', icon: 'fa-tree' },
        { id: 'SDG 16', num: 16, title: 'Peace, Justice, and Strong Institutions', color: '#00689D', icon: 'fa-dove' },
        { id: 'SDG 17', num: 17, title: 'Partnerships for the Goals', color: '#19486A', icon: 'fa-handshake' }
      ];

  if (sdgContainer) {
    if (totalProjects === 0) {
      sdgContainer.innerHTML = `
        <div class="col-span-full text-center py-8 text-xs text-slate-400">
          <i class="fa-solid fa-earth-americas text-xl mb-1 text-slate-300"></i>
          <p>No project data available in this department.</p>
        </div>
      `;
      if (sdgAddressedCount) sdgAddressedCount.textContent = '0 / 17 Goals Mapped';
    } else {
      let mappedGoalsCount = 0;
      const sdgStats = sdgDefs.map(sdg => {
        const matchingProjects = projects.filter(p => {
          return (p.mappedSDGs || []).some(item => {
            if (!item) return false;
            const str = String(item).toLowerCase().trim();
            return str === sdg.id.toLowerCase() || 
                   str === `sdg ${sdg.num}` || 
                   str === `sdg${sdg.num}` || 
                   str === String(sdg.num) ||
                   str.includes(`sdg ${sdg.num}`) ||
                   str.includes(sdg.title.toLowerCase());
          });
        });
        const count = matchingProjects.length;
        if (count > 0) mappedGoalsCount++;
        const pct = totalProjects > 0 ? Math.round((count / totalProjects) * 100) : 0;
        return { ...sdg, count, pct };
      });

      if (sdgAddressedCount) {
        sdgAddressedCount.textContent = `${mappedGoalsCount} / 17 Goals Mapped`;
      }

      sdgContainer.innerHTML = sdgStats.map(sdg => {
        const hasProjects = sdg.count > 0;
        return `
          <div class="p-2 rounded-lg border transition ${hasProjects ? 'border-slate-200 bg-white' : 'border-slate-100 bg-slate-50/60 opacity-60'}">
            <div class="flex items-center gap-2 mb-1">
              <span class="w-5 h-5 rounded flex items-center justify-center font-bold text-white text-[10px] shrink-0 shadow-2xs" style="background-color: ${sdg.color}">
                ${sdg.num}
              </span>
              <div class="flex-1 min-w-0 flex items-center justify-between gap-1">
                <span class="truncate text-[11px] font-medium text-slate-800" title="${sdg.id}: ${sdg.title}">
                  ${sdg.id}: ${sdg.title}
                </span>
                <span class="text-[11px] font-bold ${hasProjects ? 'text-indigo-900' : 'text-slate-400'} shrink-0 ml-1">
                  ${sdg.count} <span class="text-slate-400 font-normal">(${sdg.pct}%)</span>
                </span>
              </div>
            </div>
            <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div class="h-1.5 rounded-full transition-all duration-300" style="width: ${sdg.pct}%; background-color: ${sdg.color}"></div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 2. Type of Projects Analysis (Application, Product, Research, Review)
  if (typesContainer) {
    if (totalProjects === 0) {
      typesContainer.innerHTML = `
        <div class="text-center py-8 text-xs text-slate-400">
          <i class="fa-solid fa-cubes text-xl mb-1 text-slate-300"></i>
          <p>No project data available.</p>
        </div>
      `;
      if (typesTotalBadge) typesTotalBadge.textContent = '0 Projects';
    } else {
      const typeMeta = {
        'Application': { icon: 'fa-laptop-code', color: '#10b981', border: 'border-emerald-200', bg: 'bg-emerald-50', text: 'text-emerald-800' },
        'Product': { icon: 'fa-microchip', color: '#6366f1', border: 'border-indigo-200', bg: 'bg-indigo-50', text: 'text-indigo-800' },
        'Research': { icon: 'fa-flask', color: '#0284c7', border: 'border-sky-200', bg: 'bg-sky-50', text: 'text-sky-800' },
        'Review': { icon: 'fa-book-open-reader', color: '#d97706', border: 'border-amber-200', bg: 'bg-amber-50', text: 'text-amber-800' }
      };

      const typeList = (typeof PROJECT_TYPES !== 'undefined' ? PROJECT_TYPES : ['Application', 'Product', 'Research', 'Review']);
      let activeTypesCount = 0;

      const typeStats = typeList.map(t => {
        const count = projects.filter(p => (p.projectTypes || []).some(item => item.toLowerCase() === t.toLowerCase())).length;
        if (count > 0) activeTypesCount++;
        const pct = totalProjects > 0 ? Math.round((count / totalProjects) * 100) : 0;
        const meta = typeMeta[t] || { icon: 'fa-folder', color: '#64748b', border: 'border-slate-200', bg: 'bg-slate-50', text: 'text-slate-800' };
        return { name: t, count, pct, meta };
      });

      if (typesTotalBadge) {
        typesTotalBadge.textContent = `${activeTypesCount} / ${typeList.length} Types Active`;
      }

      typesContainer.innerHTML = typeStats.map(stat => `
        <div class="p-3 rounded-xl border transition ${stat.count > 0 ? 'border-slate-200 bg-white' : 'border-slate-100 bg-slate-50/50 opacity-60'}">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg ${stat.meta.bg} ${stat.meta.text} flex items-center justify-center text-xs shadow-2xs">
                <i class="fa-solid ${stat.meta.icon}"></i>
              </span>
              <span class="font-bold text-xs text-slate-800">${stat.name}</span>
            </div>
            <div class="text-right">
              <span class="font-extrabold text-sm text-slate-900">${stat.count}</span>
              <span class="text-xs text-slate-400 font-medium ml-1">(${stat.pct}%)</span>
            </div>
          </div>
          <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div class="h-2 rounded-full transition-all duration-300" style="width: ${stat.pct}%; background-color: ${stat.meta.color}"></div>
          </div>
        </div>
      `).join('');
    }
  }

  // 3. Factors Considered in Project Formulation
  if (factorsContainer) {
    if (totalProjects === 0) {
      factorsContainer.innerHTML = `
        <div class="text-center py-8 text-xs text-slate-400">
          <i class="fa-solid fa-scale-balanced text-xl mb-1 text-slate-300"></i>
          <p>No project data available.</p>
        </div>
      `;
      if (factorsTotalBadge) factorsTotalBadge.textContent = '0 Parameters';
    } else {
      const factorMeta = {
        'Environment': { icon: 'fa-leaf', color: '#16a34a', bg: 'bg-emerald-50', text: 'text-emerald-800' },
        'Sustainability': { icon: 'fa-recycle', color: '#0d9488', bg: 'bg-teal-50', text: 'text-teal-800' },
        'Safety': { icon: 'fa-shield-halved', color: '#e11d48', bg: 'bg-rose-50', text: 'text-rose-800' },
        'Ethics': { icon: 'fa-scale-balanced', color: '#7c3aed', bg: 'bg-violet-50', text: 'text-violet-800' },
        'Cost': { icon: 'fa-coins', color: '#d97706', bg: 'bg-amber-50', text: 'text-amber-800' }
      };

      const factorList = (typeof FORMULATION_FACTORS !== 'undefined' && Array.isArray(FORMULATION_FACTORS)) 
        ? FORMULATION_FACTORS 
        : ['Environment', 'Sustainability', 'Safety', 'Ethics', 'Cost'];
      let activeFactorsCount = 0;

      const factorStats = factorList.map(f => {
        const count = projects.filter(p => (p.factorsConsidered || []).some(item => item.toLowerCase() === f.toLowerCase())).length;
        if (count > 0) activeFactorsCount++;
        const pct = totalProjects > 0 ? Math.round((count / totalProjects) * 100) : 0;
        const meta = factorMeta[f] || { icon: 'fa-circle-check', color: '#64748b', bg: 'bg-slate-50', text: 'text-slate-800' };
        return { name: f, count, pct, meta };
      });

      if (factorsTotalBadge) {
        factorsTotalBadge.textContent = `${activeFactorsCount} / ${factorList.length} Factors Active`;
      }

      factorsContainer.innerHTML = factorStats.map(stat => `
        <div class="p-3 rounded-xl border transition ${stat.count > 0 ? 'border-slate-200 bg-white' : 'border-slate-100 bg-slate-50/50 opacity-60'}">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg ${stat.meta.bg} ${stat.meta.text} flex items-center justify-center text-xs shadow-2xs">
                <i class="fa-solid ${stat.meta.icon}"></i>
              </span>
              <span class="font-bold text-xs text-slate-800">${stat.name}</span>
            </div>
            <div class="text-right">
              <span class="font-extrabold text-sm text-slate-900">${stat.count}</span>
              <span class="text-xs text-slate-400 font-medium ml-1">(${stat.pct}%)</span>
            </div>
          </div>
          <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div class="h-2 rounded-full transition-all duration-300" style="width: ${stat.pct}%; background-color: ${stat.meta.color}"></div>
          </div>
        </div>
      `).join('');
    }
  }
}

// ==========================================
// 7. VIEW MODAL (DETAILS & FULL RUBRICS - READ ONLY)
// ==========================================
function openViewModal(projectId) {
  const currentDept = sessionStorage.getItem(AUTH_DEPT_KEY_HOD);
  const projects = getStoredProjects();
  const project = projects.find(p => p.id === projectId && (!currentDept || p.department === currentDept));
  if (!project) return;

  document.getElementById('modal-project-id').textContent = project.id;
  document.getElementById('modal-project-dept').textContent = `${project.department} • AY ${project.academicYear} (${project.semester} Semester)`;

  let teamTableHtml = `
    <div class="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
      <table class="w-full text-left text-xs">
        <thead class="bg-slate-100 font-bold text-slate-700 border-b border-slate-200">
          <tr>
            <th class="p-2.5">Role</th>
            <th class="p-2.5">Student Name</th>
            <th class="p-2.5">URN Number</th>
            <th class="p-2.5">Email</th>
            <th class="p-2.5">Mobile</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr class="bg-indigo-50/50 font-medium">
            <td class="p-2.5"><span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold">Group Leader</span></td>
            <td class="p-2.5 font-bold text-indigo-950">${escapeHtml(project.leader?.name || '-')}</td>
            <td class="p-2.5 font-mono text-indigo-900">${escapeHtml(project.leader?.urn || '-')}</td>
            <td class="p-2.5 text-slate-600">${escapeHtml(project.leader?.email || '-')}</td>
            <td class="p-2.5 text-slate-600">${escapeHtml(project.leader?.mobile || '-')}</td>
          </tr>
  `;

  if (project.teamMembers && project.teamMembers.length > 0) {
    project.teamMembers.forEach((member, idx) => {
      teamTableHtml += `
        <tr>
          <td class="p-2.5 text-slate-500 font-semibold">Member #${idx + 2}</td>
          <td class="p-2.5 font-semibold text-slate-900">${escapeHtml(member.name)}</td>
          <td class="p-2.5 font-mono text-slate-700">${escapeHtml(member.urn)}</td>
          <td class="p-2.5 text-slate-600">${escapeHtml(member.email)}</td>
          <td class="p-2.5 text-slate-600">${escapeHtml(member.mobile)}</td>
        </tr>
      `;
    });
  }

  teamTableHtml += `
        </tbody>
      </table>
    </div>
  `;

  const poTags = (project.mappedPOs || []).map(code => {
    const def = PO_DEFINITIONS.find(d => d.code === code);
    return `
      <div class="border border-sky-200 bg-sky-50/40 rounded-lg p-2.5 text-xs">
        <div class="flex items-center gap-2 mb-1">
          <span class="font-bold text-sky-900 bg-sky-100 px-2 py-0.5 rounded">${code}</span>
          <span class="font-bold text-slate-800">${def ? def.title : ''}</span>
        </div>
        <p class="text-[11px] text-slate-600 leading-relaxed text-justify">${def ? def.desc : ''}</p>
      </div>
    `;
  }).join('');

  const deptPSOs = getPSODefinitionsForDepartment(project.department) || [];
  const psoTags = (project.mappedPSOs || []).map(code => {
    const def = deptPSOs.find(d => d.code === code);
    return `
      <div class="border border-emerald-200 bg-emerald-50/40 rounded-lg p-2.5 text-xs">
        <div class="flex items-center gap-2 mb-1">
          <span class="font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded">${code}</span>
          <span class="font-bold text-emerald-950">${def ? def.title : ''}</span>
        </div>
        <p class="text-[11px] text-slate-700 leading-relaxed text-justify">${def ? def.desc : ''}</p>
      </div>
    `;
  }).join('');

  let rubricsViewHtml = '';
  if (project.rubrics) {
    const paramNames = {
      synopsis: 'Synopsis Presentation (10 Marks)',
      progress1: 'Progress Presentation - I (10 Marks)',
      progress2: 'Progress Presentation - II (15 Marks)',
      progress3: 'Progress Presentation - III (15 Marks)',
      report: 'Project Work Report (25 Marks)'
    };

    rubricsViewHtml = Object.entries(project.rubrics).map(([paramKey, criteriaList]) => {
      const pName = paramNames[paramKey] || paramKey.toUpperCase();
      const criteriaRows = (criteriaList || []).map((crit, cIdx) => {
        const outcomes = Array.isArray(crit.mappedOutcomes) && crit.mappedOutcomes.length > 0
          ? crit.mappedOutcomes
          : (crit.mappedOutcome ? String(crit.mappedOutcome).split(/[\s,+/]+/).filter(Boolean) : []);

        return `
          <div class="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span class="font-bold text-xs text-slate-800">#${cIdx + 1} ${escapeHtml(crit.title)}</span>
              <div class="flex items-center gap-1 flex-wrap">
                <span class="text-[11px] text-slate-500 font-semibold">Mapped:</span>
                ${outcomes.map(out => {
                  const isPso = out.startsWith('PSO');
                  return `<span class="font-bold text-xs px-2 py-0.5 rounded border ${isPso ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-sky-100 text-sky-900 border border-sky-300'}">${escapeHtml(out)}</span>`;
                }).join('')}
              </div>
            </div>
            ${crit.scale ? `
              <div class="grid grid-cols-1 sm:grid-cols-5 gap-1.5 pt-2 text-[10px]">
                <div class="bg-rose-50/50 p-1.5 rounded border border-rose-100"><strong class="text-rose-800 block">1 pt:</strong> ${escapeHtml(crit.scale[1] || '-')}</div>
                <div class="bg-amber-50/50 p-1.5 rounded border border-amber-100"><strong class="text-amber-800 block">2 pts:</strong> ${escapeHtml(crit.scale[2] || '-')}</div>
                <div class="bg-sky-50/50 p-1.5 rounded border border-sky-100"><strong class="text-sky-800 block">3 pts:</strong> ${escapeHtml(crit.scale[3] || '-')}</div>
                <div class="bg-indigo-50/50 p-1.5 rounded border border-indigo-100"><strong class="text-indigo-800 block">4 pts:</strong> ${escapeHtml(crit.scale[4] || '-')}</div>
                <div class="bg-emerald-50/50 p-1.5 rounded border border-emerald-100"><strong class="text-emerald-800 block">5 pts:</strong> ${escapeHtml(crit.scale[5] || '-')}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      return `
        <div class="border border-slate-200 rounded-xl p-3.5 bg-slate-50/60 space-y-2">
          <div class="flex items-center justify-between">
            <h6 class="font-bold text-xs text-slate-900">${pName}</h6>
            <span class="text-[11px] font-semibold text-slate-500">${(criteriaList || []).length} Criteria</span>
          </div>
          ${criteriaRows || '<p class="text-xs text-slate-400 italic">No criteria specified.</p>'}
        </div>
      `;
    }).join('');
  }

  // Generate In-Semester Evaluation Marksheet View (READ-ONLY: NO DELETE BUTTON)
  let marksViewHtml = '';
  if (project.evaluationMarks && project.evaluationMarks.students && Object.keys(project.evaluationMarks.students).length > 0) {
    const studentRows = Object.values(project.evaluationMarks.students).map(s => {
      const syn = s.parameterMarks?.synopsis ?? '-';
      const p1 = s.parameterMarks?.progress1 ?? '-';
      const p2 = s.parameterMarks?.progress2 ?? '-';
      const p3 = s.parameterMarks?.progress3 ?? '-';
      const rep = s.parameterMarks?.report ?? '-';
      const viva = s.vivaVoce ?? '-';
      const tot = s.totalMarks ?? '-';

      return `
        <tr class="hover:bg-slate-50 border-b border-slate-100">
          <td class="p-2.5 font-bold text-slate-800">
            ${escapeHtml(s.name)}
            <div class="text-[10px] font-mono text-slate-500">${escapeHtml(s.urn)} ${s.isLeader ? '<span class="text-amber-600 font-bold ml-1">(Leader)</span>' : ''}</div>
          </td>
          <td class="p-2.5 text-center font-mono font-semibold">${syn}</td>
          <td class="p-2.5 text-center font-mono font-semibold">${p1}</td>
          <td class="p-2.5 text-center font-mono font-semibold">${p2}</td>
          <td class="p-2.5 text-center font-mono font-semibold">${p3}</td>
          <td class="p-2.5 text-center font-mono font-semibold">${rep}</td>
          <td class="p-2.5 text-center font-mono font-bold text-indigo-900 bg-indigo-50/50">${viva}</td>
          <td class="p-2.5 text-center font-mono font-black text-slate-900 bg-slate-100/60">${tot} / 100</td>
        </tr>
      `;
    }).join('');

    const evaluatedDate = project.evaluationMarks.evaluatedAt 
      ? new Date(project.evaluationMarks.evaluatedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      : '';

    marksViewHtml = `
      <div class="border border-emerald-200 bg-emerald-50/30 rounded-xl p-4 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-emerald-200 pb-2 gap-2">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-award text-emerald-600 text-sm"></i>
            <h5 class="font-extrabold text-xs text-emerald-950 uppercase tracking-wider">In-Semester Evaluation Marksheet</h5>
          </div>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
            Marks Filled ${evaluatedDate ? `• ${evaluatedDate}` : ''}
          </span>
        </div>
        <div class="overflow-x-auto border border-emerald-200/80 rounded-lg bg-white shadow-2xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="bg-slate-50 text-[11px] font-bold text-slate-600 border-b border-slate-200">
              <tr>
                <th class="p-2">Student Name & URN</th>
                <th class="p-2 text-center" title="Synopsis Presentation (10 Marks)">Synopsis (10)</th>
                <th class="p-2 text-center" title="Progress Presentation I (10 Marks)">Prog I (10)</th>
                <th class="p-2 text-center" title="Progress Presentation II (15 Marks)">Prog II (15)</th>
                <th class="p-2 text-center" title="Progress Presentation III (15 Marks)">Prog III (15)</th>
                <th class="p-2 text-center" title="Project Work Report (25 Marks)">Report (25)</th>
                <th class="p-2 text-center bg-indigo-50 text-indigo-900" title="Viva Voce Examination (25 Marks)">Viva (25)</th>
                <th class="p-2 text-center font-black">Total (100)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${studentRows}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    marksViewHtml = `
      <div class="border border-amber-200 bg-amber-50/50 rounded-xl p-4 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm shrink-0">
            <i class="fa-solid fa-clock"></i>
          </div>
          <div>
            <h5 class="font-bold text-xs text-amber-950">Evaluation Marks Status: Not Yet Filled</h5>
            <p class="text-[11px] text-amber-800/80 mt-0.5">The faculty project guide has not yet submitted student marks for this project group.</p>
          </div>
        </div>
        <span class="text-xs font-bold px-3 py-1 rounded-lg bg-white border border-amber-300 text-amber-800 shadow-2xs shrink-0">
          Marks Pending
        </span>
      </div>
    `;
  }

  // Generate Project-Level Outcome Direct Attainment Matrix
  let projectAttainmentHtml = '';
  const singleAttainment = calculateProjectAllOutcomesAttainment(project);

  if (project.evaluationMarks && project.evaluationMarks.students && Object.keys(project.evaluationMarks.students).length > 0) {
    const allSingleOutcomes = [
      ...Object.values(singleAttainment.poAttainments),
      ...Object.values(singleAttainment.psoAttainments)
    ];

    const attRows = allSingleOutcomes.map(att => {
      const code = att.outcomeCode;
      const title = att.poDefinition ? att.poDefinition.title : (att.psoDefinition ? att.psoDefinition.title : '');
      const isPso = code.startsWith('PSO');

      let barCol = att.level === 3 ? 'bg-emerald-500' : (att.level === 2 ? 'bg-sky-500' : 'bg-amber-500');
      let lvlBadge = att.level === 3 
        ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-[10px]">Level 3 (High)</span>'
        : (att.level === 2 
          ? '<span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-300 font-bold text-[10px]">Level 2 (Medium)</span>'
          : '<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 font-bold text-[10px]">Level 1 (Low)</span>');

      return `
        <tr class="hover:bg-slate-50 border-b border-slate-100">
          <td class="p-2.5">
            <span class="font-black font-mono text-xs px-2 py-0.5 rounded ${isPso ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-indigo-100 text-indigo-900 border border-indigo-300'}">${code}</span>
          </td>
          <td class="p-2.5">
            <span class="font-bold text-xs text-slate-800">${escapeHtml(title)}</span>
          </td>
          <td class="p-2.5 text-center font-mono font-bold">${att.criteriaCount}</td>
          <td class="p-2.5 text-center font-mono font-bold">${att.totalAssessments}</td>
          <td class="p-2.5 text-center font-mono font-semibold">${att.benchmarkRate}%</td>
          <td class="p-2.5">
            <div class="flex items-center gap-2">
              <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div class="${barCol} h-2 rounded-full" style="width: ${Math.min(att.percentage, 100)}%"></div>
              </div>
              <span class="font-mono font-black text-xs text-slate-900 w-10 text-right">${att.percentage}%</span>
            </div>
          </td>
          <td class="p-2.5 text-center">
            <div class="flex items-center justify-center gap-1.5">
              <span class="font-mono font-black text-xs text-slate-900">${att.scoreOut3.toFixed(2)}</span>
              ${lvlBadge}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    projectAttainmentHtml = `
      <div class="border border-indigo-200 bg-indigo-50/20 rounded-xl p-4 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-200/80 pb-2 gap-2">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-chart-line text-indigo-600 text-sm"></i>
            <h5 class="font-extrabold text-xs text-indigo-950 uppercase tracking-wider">Project-Level PO & PSO Direct Attainment Matrix</h5>
          </div>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-300">
            ${singleAttainment.mappedCount} Outcomes Mapped & Evaluated
          </span>
        </div>
        <div class="overflow-x-auto border border-indigo-200/80 rounded-lg bg-white shadow-2xs">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="bg-slate-50 text-[11px] font-bold text-slate-600 border-b border-slate-200">
              <tr>
                <th class="p-2">Outcome</th>
                <th class="p-2">Competency Statement</th>
                <th class="p-2 text-center" title="Rubric Criteria Mapped">Criteria</th>
                <th class="p-2 text-center" title="Total Student Evaluations">Assessments</th>
                <th class="p-2 text-center" title="Actual percentage of assessed students scoring ≥ 80% on mapped criteria">Target Compliance (% Students ≥ 80%)</th>
                <th class="p-2 min-w-[140px]">Average Percentage Score</th>
                <th class="p-2 text-center">Attainment (0-3)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${attRows}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    projectAttainmentHtml = `
      <div class="border border-slate-200 bg-slate-50 rounded-xl p-4 flex items-center justify-between gap-3 text-xs text-slate-500">
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-circle-info text-slate-400"></i>
          <span>Direct outcome attainment will calculate automatically once marks are submitted for this project.</span>
        </div>
        <span class="font-bold text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700">Pending Marks</span>
      </div>
    `;
  }

  // Generate Research Paper Publication & Project Exhibition / Hackathon View
  const pubData = project.paperPublication || project.evaluationMarks?.paperPublication;
  const exhData = project.projectExhibition || project.evaluationMarks?.projectExhibition;
  const isPubYes = pubData && pubData.hasPublication === 'Yes';
  const isExhYes = exhData && exhData.hasExhibition === 'Yes';

  const disseminationHtml = `
    <div class="border border-slate-200 bg-white rounded-xl p-4 space-y-3.5 shadow-2xs">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-2.5 gap-2">
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs">
            <i class="fa-solid fa-graduation-cap"></i>
          </span>
          <h5 class="font-extrabold text-xs text-slate-900 uppercase tracking-wider">Research Publications & Project Exhibition / Hackathons</h5>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          ${isPubYes ? `
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-900 border border-indigo-300 shadow-2xs flex items-center gap-1">
              <i class="fa-solid fa-newspaper text-indigo-600"></i> Paper: ${escapeHtml(pubData.publicationType || 'Journal')} (${escapeHtml(pubData.status || 'Accepted')})
            </span>
          ` : `
            <span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500">
              No Paper Published
            </span>
          `}
          ${isExhYes ? `
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs flex items-center gap-1">
              <i class="fa-solid fa-trophy text-amber-600"></i> Contest / Hackathon Active
            </span>
          ` : `
            <span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500">
              No Exhibition
            </span>
          `}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <!-- Column 1: Paper Publication Details -->
        <div class="p-3.5 rounded-xl border ${isPubYes ? 'border-indigo-200 bg-indigo-50/20' : 'border-slate-200 bg-slate-50/60'} flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <i class="fa-solid fa-newspaper text-indigo-600"></i> Paper Publication Details
              </span>
              ${isPubYes ? `
                <span class="text-[10px] font-bold px-2 py-0.5 rounded ${pubData.status === 'Published' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-indigo-100 text-indigo-800 border border-indigo-200'}">
                  ${escapeHtml(pubData.publicationType || 'Journal')} • ${escapeHtml(pubData.status || 'Accepted')}
                </span>
              ` : '<span class="text-[10px] font-semibold text-slate-400">None</span>'}
            </div>

            ${isPubYes ? `
              <div class="space-y-2 text-xs">
                <div>
                  <span class="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Paper Title</span>
                  <div class="font-bold text-slate-900 leading-snug">${escapeHtml(pubData.paperTitle || '-')}</div>
                </div>
                <div>
                  <span class="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">${escapeHtml(pubData.publicationType || 'Venue')} Name</span>
                  <div class="text-slate-700 font-semibold">${escapeHtml(pubData.journalConferenceName || '-')}</div>
                </div>
                ${pubData.doi ? `
                  <div class="pt-1.5 border-t border-indigo-100">
                    <span class="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">DOI / Publication URL</span>
                    <a href="${pubData.doi.startsWith('http') ? escapeHtml(pubData.doi) : `https://doi.org/${escapeHtml(pubData.doi)}`}" target="_blank" rel="noopener noreferrer" class="font-mono text-[11px] text-indigo-600 hover:text-indigo-800 underline break-all flex items-center gap-1 mt-0.5">
                      <i class="fa-solid fa-link text-[10px]"></i>
                      <span>${escapeHtml(pubData.doi)}</span>
                      <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                    </a>
                  </div>
                ` : ''}
              </div>
            ` : `
              <p class="text-xs text-slate-500 italic py-2">No paper publication has been registered for this project.</p>
            `}
          </div>
        </div>

        <!-- Column 2: Project Exhibition / Hackathon Details -->
        <div class="p-3.5 rounded-xl border ${isExhYes ? 'border-amber-200 bg-amber-50/20' : 'border-slate-200 bg-slate-50/60'} flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <i class="fa-solid fa-trophy text-amber-500"></i> Project Exhibition / Hackathons
              </span>
              ${isExhYes ? `
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300">
                  Participated
                </span>
              ` : '<span class="text-[10px] font-semibold text-slate-400">None</span>'}
            </div>

            ${isExhYes ? `
              <div class="space-y-2 text-xs">
                <div>
                  <span class="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Contest / Event / Hackathon Name</span>
                  <div class="font-bold text-slate-900 leading-snug">${escapeHtml(exhData.contestDetails || '-')}</div>
                </div>
                <div>
                  <span class="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Achievements / Awards / Position</span>
                  <div class="text-slate-800 font-semibold ${exhData.achievements ? 'bg-amber-100/70 text-amber-950 p-2 rounded-lg border border-amber-200' : ''}">${escapeHtml(exhData.achievements || 'Participation recorded')}</div>
                </div>
              </div>
            ` : `
              <p class="text-xs text-slate-500 italic py-2">No project exhibition or hackathon participation registered.</p>
            `}
          </div>
        </div>

      </div>
    </div>
  `;

  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
      <div>
        <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Project Title / Theme</span>
        <h4 class="text-base font-extrabold text-slate-900">${escapeHtml(project.projectTitle || 'Untitled')}</h4>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200/80 text-xs">
        <div>
          <span class="text-slate-500 font-medium">Faculty Guide:</span>
          <span class="font-bold text-slate-800 ml-1">${escapeHtml(project.guideName)}</span>
        </div>
        <div>
          <span class="text-slate-500 font-medium">Guide Contact:</span>
          <span class="font-mono text-slate-700 ml-1">${escapeHtml(project.guideEmail)}</span>
        </div>
      </div>
    </div>

    <!-- Complex Engineering Problem & Formulation Attributes -->
    <div class="border border-indigo-200 bg-indigo-50/20 rounded-xl p-4 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-indigo-200 pb-2 gap-2">
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-shapes text-indigo-600 text-sm"></i>
          <h5 class="font-extrabold text-xs text-indigo-950 uppercase tracking-wider">Complex Engineering Problem & Formulation Attributes</h5>
        </div>
        <span class="text-xs font-bold px-3 py-1 rounded-full ${project.isComplexProblem === 'Yes' ? 'bg-indigo-100 text-indigo-800 border border-indigo-300' : 'bg-slate-100 text-slate-600 border border-slate-200'}">
          Complex Problem Solved: ${project.isComplexProblem || 'No'}
        </span>
      </div>

      ${project.isComplexProblem === 'Yes' ? `
        <!-- Problem Definition -->
        <div class="bg-white p-3.5 rounded-xl border border-indigo-100">
          <span class="text-[11px] font-bold text-indigo-900 uppercase tracking-wider block mb-1">
            <i class="fa-solid fa-quote-left text-indigo-400 mr-1"></i> Problem Definition
          </span>
          <p class="text-xs text-slate-700 leading-relaxed text-justify font-medium">
            ${escapeHtml(project.problemDefinition || 'No problem definition provided.')}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          
          <!-- Mapped SDGs -->
          <div class="bg-white p-3 rounded-xl border border-slate-200">
            <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <i class="fa-solid fa-earth-americas text-emerald-600"></i> UN SDG Mapping (${(project.mappedSDGs || []).length})
            </span>
            <div class="flex flex-wrap gap-1.5">
              ${(project.mappedSDGs || []).map(sdgId => {
                const def = (typeof SDG_DEFINITIONS !== 'undefined') ? SDG_DEFINITIONS.find(s => s.id === sdgId) : null;
                const col = def ? def.color : '#4F46E5';
                const title = def ? def.title : '';
                return `
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold text-white shadow-2xs" style="background-color: ${col}" title="${escapeHtml(title)}">
                    ${escapeHtml(sdgId)}: ${escapeHtml(title)}
                  </span>
                `;
              }).join('') || '<span class="text-xs text-slate-400 italic">None mapped</span>'}
            </div>
          </div>

          <!-- Factors Considered -->
          <div class="bg-white p-3 rounded-xl border border-slate-200">
            <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <i class="fa-solid fa-scale-balanced text-sky-600"></i> Factors Considered (${(project.factorsConsidered || []).length})
            </span>
            <div class="flex flex-wrap gap-1.5">
              ${(project.factorsConsidered || []).map(fac => `
                <span class="px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 text-xs font-semibold">
                  ${escapeHtml(fac)}
                </span>
              `).join('') || '<span class="text-xs text-slate-400 italic">None specified</span>'}
            </div>
          </div>

          <!-- Type of Project -->
          <div class="bg-white p-3 rounded-xl border border-slate-200">
            <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
              <i class="fa-solid fa-cubes text-purple-600"></i> Type of Project (${(project.projectTypes || []).length})
            </span>
            <div class="flex flex-wrap gap-1.5">
              ${(project.projectTypes || []).map(t => `
                <span class="px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200 text-xs font-semibold">
                  ${escapeHtml(t)}
                </span>
              `).join('') || '<span class="text-xs text-slate-400 italic">None specified</span>'}
            </div>
          </div>

        </div>
      ` : `
        <p class="text-xs text-slate-500 italic">This project is not classified as a Complex Engineering Problem.</p>
      `}
    </div>

    <div>
      <div class="flex items-center justify-between mb-2">
        <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <i class="fa-solid fa-users text-sky-600"></i> Student Team Members (${project.memberCount} Total)
        </h5>
      </div>
      ${teamTableHtml}
    </div>

    <!-- In-Semester Evaluation Marks Section -->
    <div>
      <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
        <i class="fa-solid fa-square-poll-vertical text-indigo-600"></i> Student Evaluation Status & Marksheet
      </h5>
      ${marksViewHtml}
    </div>

    <!-- Research Paper Publication & Project Exhibition / Hackathons Section -->
    <div>
      <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
        <i class="fa-solid fa-graduation-cap text-indigo-600"></i> Research Publications & Project Exhibition / Hackathons
      </h5>
      ${disseminationHtml}
    </div>

    <!-- Project-Level Outcome Direct Attainment Matrix -->
    <div>
      <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
        <i class="fa-solid fa-chart-pie text-indigo-600"></i> Project-Level Outcome Direct Attainment
      </h5>
      ${projectAttainmentHtml}
    </div>

    <div>
      <div class="flex items-center justify-between mb-2">
        <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <i class="fa-solid fa-calculator text-sky-600"></i> Rubric Matrix
        </h5>
        <span class="text-[11px] font-bold text-indigo-800 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
          100% PO/PSO Coverage Verified
        </span>
      </div>
      <div class="space-y-3">
        ${rubricsViewHtml}

        <div class="border-2 border-dashed border-indigo-200 bg-indigo-50/40 rounded-xl p-3 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-indigo-200 text-indigo-800 font-bold flex items-center justify-center text-xs">6</span>
            <div>
              <h6 class="font-bold text-xs text-indigo-950">Viva Voce Examination (25 Marks)</h6>
              <p class="text-[11px] text-indigo-700">Comprehensive oral defense before examiners. Direct Assessment (No rubric required).</p>
            </div>
          </div>
          <span class="text-xs font-bold bg-white text-indigo-900 border border-indigo-200 px-2 py-0.5 rounded">25 Marks</span>
        </div>
      </div>
    </div>

    <div>
      <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
        <i class="fa-solid fa-list-check text-sky-600"></i> Mapped Program Outcomes (${(project.mappedPOs || []).length} Mapped)
      </h5>
      <div class="grid grid-cols-1 gap-2.5">
        ${poTags || '<p class="text-xs text-slate-400 italic">No POs mapped.</p>'}
      </div>
    </div>

    <div>
      <div class="flex items-center justify-between mb-2">
        <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <i class="fa-solid fa-bullseye text-emerald-600"></i> Department Specific Outcomes (${(project.mappedPSOs || []).length} Mapped)
        </h5>
        <span class="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">${escapeHtml(project.department)}</span>
      </div>
      <div class="grid grid-cols-1 gap-2.5">
        ${psoTags || '<p class="text-xs text-slate-400 italic">No PSOs mapped.</p>'}
      </div>
    </div>
  `;

  document.getElementById('view-modal').classList.remove('hidden');
}

function closeViewModal() {
  document.getElementById('view-modal').classList.add('hidden');
}

function preparePrintContent(htmlContent) {
  let printContainer = document.getElementById('print-container');
  if (!printContainer) {
    printContainer = document.createElement('div');
    printContainer.id = 'print-container';
    document.body.prepend(printContainer);
  }
  printContainer.innerHTML = htmlContent;
}

function printSingleRecord() {
  const modalContent = document.getElementById('modal-content');
  const projId = document.getElementById('modal-project-id')?.textContent || 'Project';
  const projDept = document.getElementById('modal-project-dept')?.textContent || '';

  if (!modalContent) return;

  const printHtml = `
    <div class="p-8 max-w-4xl mx-auto space-y-6 text-slate-900">
      <div class="border-b-2 border-slate-900 pb-4 mb-6">
        <div class="text-xs font-bold uppercase tracking-widest text-slate-500">Department HOD Academic Dossier</div>
        <h1 class="text-2xl font-black text-slate-900 mt-1">${escapeHtml(projId)}</h1>
        <p class="text-sm text-slate-600 font-semibold">${escapeHtml(projDept)}</p>
      </div>
      <div>
        ${modalContent.innerHTML}
      </div>
      <div class="border-t border-slate-200 pt-4 mt-8 text-center text-xs text-slate-400">
        Generated from ADCETProject Hub HOD Portal • ${new Date().toLocaleDateString('en-GB')}
      </div>
    </div>
  `;

  preparePrintContent(printHtml);
  window.print();
}

// ==========================================
// 8. CSV EXPORT FUNCTIONALITY (DEPARTMENT-SCOPED)
// ==========================================
function exportToCSV() {
  const currentDept = sessionStorage.getItem(AUTH_DEPT_KEY_HOD);
  const allProjects = getStoredProjects();
  const projects = allProjects.filter(p => !currentDept || p.department === currentDept);

  if (projects.length === 0) {
    showToast(`No project records available to export for ${currentDept || 'department'}.`, 'warning');
    return;
  }

  const headers = [
    'Project Group ID',
    'Academic Year',
    'Semester',
    'Department',
    'Project Title',
    'Complex Engineering Problem Solved',
    'Problem Definition',
    'Mapped SDGs',
    'Factors Considered in Formulation',
    'Type of Project',
    'Project Guide Name',
    'Guide Email',
    'Total Members',
    'Leader Name',
    'Leader URN',
    'Leader Email',
    'Leader Mobile',
    'Team Members Details',
    'Evaluation Status',
    'Average Total Marks (100)',
    'Paper Publication (Yes/No)',
    'Paper Publication Type',
    'Paper Title',
    'Journal / Conference Name',
    'Paper Status',
    'DOI Details',
    'Project Exhibition / Hackathon (Yes/No)',
    'Contest Details',
    'Exhibition Achievements',
    'Mapped POs',
    'Mapped PSOs',
    'Rubrics Criteria Count',
    'Rubrics Summary',
    'Submission Date'
  ];

  const rows = projects.map(p => {
    let teamStr = '';
    if (p.teamMembers && p.teamMembers.length > 0) {
      teamStr = p.teamMembers.map((m, idx) => `M${idx + 2}: ${m.name} (${m.urn})`).join('; ');
    }

    let isEvaluated = 'Not Filled';
    let avgMarks = 'N/A';
    if (p.evaluationMarks && p.evaluationMarks.students && Object.keys(p.evaluationMarks.students).length > 0) {
      isEvaluated = 'Evaluated';
      const sList = Object.values(p.evaluationMarks.students);
      avgMarks = (sList.reduce((acc, s) => acc + (s.totalMarks || 0), 0) / sList.length).toFixed(1);
    }

    const pub = p.paperPublication || p.evaluationMarks?.paperPublication || {};
    const exh = p.projectExhibition || p.evaluationMarks?.projectExhibition || {};

    let criteriaCount = 0;
    let rubricSummary = '';
    if (p.rubrics) {
      const summaryParts = [];
      for (const [param, critList] of Object.entries(p.rubrics)) {
        criteriaCount += (critList || []).length;
        summaryParts.push(`${param}: ${(critList || []).length}`);
      }
      rubricSummary = summaryParts.join('; ');
    }

    return [
      `"${p.id || ''}"`,
      `"${p.academicYear || ''}"`,
      `"${p.semester || ''}"`,
      `"${(p.department || '').replace(/"/g, '""')}"`,
      `"${(p.projectTitle || '').replace(/"/g, '""')}"`,
      `"${p.isComplexProblem || 'No'}"`,
      `"${(p.problemDefinition || '').replace(/"/g, '""')}"`,
      `"${(p.mappedSDGs || []).join('; ')}"`,
      `"${(p.factorsConsidered || []).join('; ')}"`,
      `"${(p.projectTypes || []).join('; ')}"`,
      `"${(p.guideName || '').replace(/"/g, '""')}"`,
      `"${p.guideEmail || ''}"`,
      p.memberCount || 1,
      `"${(p.leader?.name || '').replace(/"/g, '""')}"`,
      `"${p.leader?.urn || ''}"`,
      `"${p.leader?.email || ''}"`,
      `"${p.leader?.mobile || ''}"`,
      `"${teamStr.replace(/"/g, '""')}"`,
      `"${isEvaluated}"`,
      `"${avgMarks}"`,
      `"${pub.hasPublication || 'No'}"`,
      `"${(pub.publicationType || '').replace(/"/g, '""')}"`,
      `"${(pub.paperTitle || '').replace(/"/g, '""')}"`,
      `"${(pub.journalConferenceName || '').replace(/"/g, '""')}"`,
      `"${(pub.status || '').replace(/"/g, '""')}"`,
      `"${(pub.doi || '').replace(/"/g, '""')}"`,
      `"${exh.hasExhibition || 'No'}"`,
      `"${(exh.contestDetails || '').replace(/"/g, '""')}"`,
      `"${(exh.achievements || '').replace(/"/g, '""')}"`,
      `"${(p.mappedPOs || []).join(', ')}"`,
      `"${(p.mappedPSOs || []).join(', ')}"`,
      criteriaCount,
      `"${rubricSummary}"`,
      `"${p.submittedAt ? new Date(p.submittedAt).toLocaleDateString('en-GB') : ''}"`
    ].join(',');
  });

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  const safeDept = (currentDept || 'Department').replace(/[^a-zA-Z0-9]/g, '_');
  link.setAttribute('download', `HOD_${safeDept}_Projects_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast(`${currentDept || 'Department'} projects exported to CSV successfully!`, 'success');
}
