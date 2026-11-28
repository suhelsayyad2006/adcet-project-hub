/**
 * ADCETProject Hub - Admin Dashboard Engine
 * Handles Administrative Password Authentication (Default: Adcet@123),
 * project repository searching, filtering, full rubric inspection, and CSV exports.
 */

const DEFAULT_ADMIN_PASSWORD = 'Adcet@123';
const AUTH_SESSION_KEY = 'edu_admin_authenticated';

// Track current delete target
let currentDeleteTargetId = null;
let currentDeleteMarksTargetId = null;

// Attainment state
let currentAttainmentTab = 'all';
let cachedOverallAttainment = null;

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  checkAuthStatus();
});

// Dynamic Real-Time Synchronization:
// As soon as marks are entered, updated, or deleted (in marks entry page, across tabs, or locally),
// automatically re-calculate all attainment metrics and repopulate tables immediately.
window.addEventListener('storage', (e) => {
  if (!e.key || e.key === STORAGE_KEY || e.key === DB_VERSION_KEY) {
    if (sessionStorage.getItem(AUTH_SESSION_KEY) === 'true') {
      applyFiltersAndRenderTable();
    }
  }
});

window.addEventListener('focus', () => {
  if (sessionStorage.getItem(AUTH_SESSION_KEY) === 'true') {
    applyFiltersAndRenderTable();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && sessionStorage.getItem(AUTH_SESSION_KEY) === 'true') {
    applyFiltersAndRenderTable();
  }
});

// ==========================================
// 1. ADMIN AUTHENTICATION GATE
// ==========================================
function checkAuthStatus() {
  const isAuth = sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
  const loginGate = document.getElementById('login-gate');
  const dashboardContent = document.getElementById('dashboard-main-content');
  const adminHeaderControls = document.getElementById('admin-header-controls');

  if (isAuth) {
    if (loginGate) loginGate.classList.add('hidden');
    if (dashboardContent) dashboardContent.classList.remove('hidden');
    if (adminHeaderControls) adminHeaderControls.classList.remove('hidden');
    updateBadgeCounts();
    applyFiltersAndRenderTable();
  } else {
    if (loginGate) loginGate.classList.remove('hidden');
    if (dashboardContent) dashboardContent.classList.add('hidden');
    if (adminHeaderControls) adminHeaderControls.classList.add('hidden');
    
    // Auto-focus password input
    const pwdInput = document.getElementById('admin-password-input');
    if (pwdInput) {
      setTimeout(() => pwdInput.focus(), 150);
    }
  }
}

function handleLoginSubmit(e) {
  if (e) e.preventDefault();

  const pwdInput = document.getElementById('admin-password-input');
  const errorMsg = document.getElementById('login-error-msg');
  const password = pwdInput ? pwdInput.value : '';

  if (password === DEFAULT_ADMIN_PASSWORD) {
    sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
    if (errorMsg) errorMsg.classList.add('hidden');
    if (pwdInput) pwdInput.value = '';
    
    showToast('Admin authentication successful. Welcome!', 'success');
    checkAuthStatus();
  } else {
    if (errorMsg) {
      errorMsg.textContent = 'Invalid administrative password. Please enter the correct password.';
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

function handleLogout() {
  if (confirm('Are you sure you want to lock the admin session and log out?')) {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    showToast('Admin session locked.', 'info');
    checkAuthStatus();
  }
}

function togglePasswordVisibility() {
  const pwdInput = document.getElementById('admin-password-input');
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
// 2. DASHBOARD METRICS & REPOSITORY TABLE
// ==========================================
function updateBadgeCounts() {
  const projects = getStoredProjects();
  const totalProjects = projects.length;
  let totalStudents = 0;
  const uniqueDepts = new Set();
  let totalPOsMapped = 0;
  let complexCount = 0;
  const uniqueSDGs = new Set();

  projects.forEach(p => {
    totalStudents += (p.memberCount || 1);
    if (p.department) uniqueDepts.add(p.department);
    const poCount = (p.mappedPOs ? p.mappedPOs.length : 0) + (p.mappedPSOs ? p.mappedPSOs.length : 0);
    totalPOsMapped += poCount;
    if (p.isComplexProblem === 'Yes') complexCount++;
    (p.mappedSDGs || []).forEach(sdg => uniqueSDGs.add(sdg));
  });

  const avgPO = totalProjects > 0 ? (totalPOsMapped / totalProjects).toFixed(1) : '0.0';

  const statProjects = document.getElementById('stat-total-projects');
  const statStudents = document.getElementById('stat-total-students');
  const statDepts = document.getElementById('stat-departments-active');
  const statAvgPO = document.getElementById('stat-avg-po');
  const statComplex = document.getElementById('stat-complex-problems');
  const statSdgs = document.getElementById('stat-sdgs-mapped');

  if (statProjects) statProjects.textContent = totalProjects;
  if (statStudents) statStudents.textContent = totalStudents;
  if (statDepts) statDepts.textContent = uniqueDepts.size;
  if (statAvgPO) statAvgPO.textContent = avgPO;
  if (statComplex) statComplex.textContent = `${complexCount} / ${totalProjects}`;
  if (statSdgs) statSdgs.textContent = `${uniqueSDGs.size} / 17`;
}

function applyFiltersAndRenderTable() {
  const projects = getStoredProjects();
  updateBadgeCounts();

  const searchQuery = (document.getElementById('dashboard-search')?.value || '').toLowerCase().trim();
  const filterYear = document.getElementById('filter-academic-year')?.value || '';
  const filterSem = document.getElementById('filter-semester')?.value || '';
  const filterDept = document.getElementById('filter-department')?.value || '';

  const filtered = projects.filter(p => {
    if (filterYear && p.academicYear !== filterYear) return false;
    if (filterSem && p.semester !== filterSem) return false;
    if (filterDept && p.department !== filterDept) return false;

    if (searchQuery) {
      const matchId = p.id.toLowerCase().includes(searchQuery);
      const matchTitle = (p.projectTitle || '').toLowerCase().includes(searchQuery);
      const matchGuide = (p.guideName || '').toLowerCase().includes(searchQuery);
      const matchLeaderName = (p.leader?.name || '').toLowerCase().includes(searchQuery);
      const matchLeaderUrn = (p.leader?.urn || '').toLowerCase().includes(searchQuery);
      const matchDept = (p.department || '').toLowerCase().includes(searchQuery);

      const matchMembers = (p.teamMembers || []).some(m => 
        (m.name || '').toLowerCase().includes(searchQuery) || 
        (m.urn || '').toLowerCase().includes(searchQuery)
      );

      if (!matchId && !matchTitle && !matchGuide && !matchLeaderName && !matchLeaderUrn && !matchDept && !matchMembers) {
        return false;
      }
    }
    return true;
  });

  renderTable(filtered);

  // Compute and Render Dynamic Outcome Attainments
  const selectedDept = filterDept || (filtered[0] ? filtered[0].department : 'Computer Science and Engineering');
  const overallAttainment = calculateOverallOutcomeAttainments(filtered, selectedDept);
  cachedOverallAttainment = overallAttainment;
  renderAttainmentDashboard(overallAttainment);

  // Compute and Render Project Formulation & Classification Analytics
  renderFormulationAnalytics(filtered, selectedDept);
}

function renderTable(projects) {
  const tableBody = document.getElementById('projects-table-body');
  const emptyState = document.getElementById('table-empty-state');
  const recordCountBadge = document.getElementById('table-record-count');

  if (recordCountBadge) recordCountBadge.textContent = `${projects.length} record${projects.length !== 1 ? 's' : ''}`;

  if (!tableBody) return;

  if (projects.length === 0) {
    tableBody.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  tableBody.innerHTML = projects.map(p => {
    // Mapped Outcomes badges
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
      `Leader: ${p.leader?.name || 'N/A'} (${p.leader?.urn || 'N/A'})`,
      ...(p.teamMembers || []).map((m, idx) => `M${idx + 2}: ${m.name} (${m.urn})`)
    ].join('\n');

    // Evaluation Marks Status
    let marksStatusHtml = '';
    if (p.evaluationMarks && p.evaluationMarks.students && Object.keys(p.evaluationMarks.students).length > 0) {
      const studentEntries = Object.values(p.evaluationMarks.students);
      const avg = Math.round((studentEntries.reduce((acc, curr) => acc + (curr.totalMarks || 0), 0) / studentEntries.length) * 10) / 10;
      marksStatusHtml = `
        <div>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
            <i class="fa-solid fa-circle-check text-emerald-600"></i> Marks Filled
          </span>
          <div class="text-[11px] text-emerald-800 font-bold mt-1 font-mono">Avg: ${avg}/100</div>
        </div>
      `;
    } else {
      marksStatusHtml = `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-300 shadow-2xs">
          <i class="fa-solid fa-clock text-amber-600"></i> Marks Not Yet Filled
        </span>
      `;
    }

    return `
      <tr class="hover:bg-slate-50/80 transition-colors duration-150 border-b border-slate-100">
        <td class="py-3.5 px-4">
          <div class="font-mono font-bold text-slate-900 text-xs">${escapeHtml(p.id)}</div>
          <div class="text-[11px] text-slate-500 mt-0.5">Guide: <span class="font-medium text-slate-700">${escapeHtml(p.guideName || 'Unassigned')}</span></div>
        </td>

        <td class="py-3.5 px-4">
          <div class="font-semibold text-slate-900 text-xs">${escapeHtml(p.department)}</div>
          <div class="text-[11px] text-slate-500 mt-0.5">AY ${escapeHtml(p.academicYear)} • ${escapeHtml(p.semester)} Sem</div>
        </td>

        <td class="py-3.5 px-4 max-w-xs">
          <div class="font-bold text-slate-900 text-xs line-clamp-2" title="${escapeHtml(p.projectTitle || '')}">
            ${escapeHtml(p.projectTitle || 'Untitled Project')}
          </div>
          <div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
            ${p.isComplexProblem === 'Yes' ? '<span class="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200" title="Complex Engineering Problem Solved"><i class="fa-solid fa-brain text-[9px]"></i> Complex Problem</span>' : ''}
            ${(p.projectTypes || []).map(t => `<span class="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-purple-50 text-purple-700 border border-purple-200">${escapeHtml(t)}</span>`).join('')}
            ${(p.mappedSDGs && p.mappedSDGs.length > 0) ? `<span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200" title="${p.mappedSDGs.join(', ')}">${p.mappedSDGs.length} SDGs</span>` : ''}
          </div>
        </td>

        <td class="py-3.5 px-4">
          <span class="cursor-help inline-flex items-center gap-1.5 text-xs text-slate-700 font-medium bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg border border-slate-200 transition" title="${escapeHtml(membersListTooltip)}">
            <i class="fa-solid fa-users text-sky-600 text-[11px]"></i>
            <span>${totalMembers} Students</span>
          </span>
        </td>

        <td class="py-3.5 px-4">
          ${marksStatusHtml}
        </td>

        <td class="py-3.5 px-4">
          <div class="flex items-center gap-1 flex-wrap">
            ${outcomesPreview}
            ${remainingBadge}
          </div>
        </td>

        <td class="py-3.5 px-4 text-right">
          <div class="flex items-center justify-end gap-1.5 flex-wrap sm:flex-nowrap">
            <button onclick="openViewModal('${escapeHtml(p.id)}')" title="View complete details & rubrics" class="px-2.5 py-1.5 bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 text-xs font-semibold rounded-lg border border-slate-200 transition flex items-center gap-1">
              <i class="fa-solid fa-eye text-xs"></i>
              <span class="hidden sm:inline">View</span>
            </button>
            ${(p.evaluationMarks && p.evaluationMarks.students && Object.keys(p.evaluationMarks.students).length > 0) ? `
              <button onclick="promptDeleteMarks('${escapeHtml(p.id)}')" title="Delete entered marks only (keep project)" class="px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold rounded-lg border border-amber-300 transition flex items-center gap-1 shadow-2xs">
                <i class="fa-solid fa-eraser text-xs text-amber-600"></i>
                <span class="hidden sm:inline">Delete Marks</span>
              </button>
            ` : ''}
            <button onclick="promptDelete('${escapeHtml(p.id)}')" title="Delete entry permanently" class="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 text-xs font-semibold rounded-lg border border-rose-200 transition flex items-center gap-1">
              <i class="fa-regular fa-trash-can text-xs"></i>
              <span class="hidden sm:inline">Delete</span>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function resetFilters() {
  const searchInput = document.getElementById('dashboard-search');
  const yearSelect = document.getElementById('filter-academic-year');
  const semSelect = document.getElementById('filter-semester');
  const deptSelect = document.getElementById('filter-department');

  if (searchInput) searchInput.value = '';
  if (yearSelect) yearSelect.value = '';
  if (semSelect) semSelect.value = '';
  if (deptSelect) deptSelect.value = '';

  applyFiltersAndRenderTable();
}

// ==========================================
// 3. VIEW MODAL (DETAILS & FULL RUBRICS)
// ==========================================
function openViewModal(projectId) {
  const projects = getStoredProjects();
  const project = projects.find(p => p.id === projectId);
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

  // Generate In-Semester Evaluation Marksheet View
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
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
              Marks Filled ${evaluatedDate ? `• ${evaluatedDate}` : ''}
            </span>
            <button onclick="promptDeleteMarks('${escapeHtml(project.id)}')" class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-[11px] font-bold transition flex items-center gap-1 shadow-2xs">
              <i class="fa-solid fa-eraser text-[10px] text-amber-700"></i> Delete Marks
            </button>
          </div>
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
  const projId = document.getElementById('modal-project-id')?.textContent || 'Project Record';
  const projDept = document.getElementById('modal-project-dept')?.textContent || '';
  if (!modalContent) return;

  const singleRecordHtml = `
    <div class="p-6 bg-white space-y-6">
      <div class="border-b-2 border-slate-800 pb-3 mb-4">
        <span class="text-[10px] font-bold uppercase tracking-widest text-sky-800">
          INSTITUTIONAL CAPSTONE PROJECT DOSSIER
        </span>
        <h2 class="text-xl font-black text-slate-900 mt-0.5">${escapeHtml(projId)}</h2>
        <p class="text-xs text-slate-600">${escapeHtml(projDept)}</p>
      </div>
      ${modalContent.innerHTML}
    </div>
  `;

  preparePrintContent(singleRecordHtml);
  window.print();
  setTimeout(() => {
    const printContainer = document.getElementById('print-container');
    if (printContainer) printContainer.innerHTML = '';
  }, 1200);
}

// ==========================================
// 4. DELETE ENTRY WORKFLOW
// ==========================================
function promptDelete(projectId) {
  currentDeleteTargetId = projectId;
  document.getElementById('delete-target-id').textContent = projectId;
  document.getElementById('delete-modal').classList.remove('hidden');
}

function closeDeleteModal() {
  currentDeleteTargetId = null;
  document.getElementById('delete-modal').classList.add('hidden');
}

function executeDelete() {
  if (!currentDeleteTargetId) return;

  let projects = getStoredProjects();
  const targetId = currentDeleteTargetId;
  projects = projects.filter(p => p.id !== targetId);
  saveProjects(projects);

  closeDeleteModal();
  applyFiltersAndRenderTable();
  showToast(`Project record "${targetId}" was permanently removed.`, 'info');
}

// ==========================================
// 4B. DELETE MARKS ONLY WORKFLOW
// ==========================================
function promptDeleteMarks(projectId) {
  currentDeleteMarksTargetId = projectId;
  const targetIdEl = document.getElementById('delete-marks-target-id');
  if (targetIdEl) targetIdEl.textContent = projectId;
  const modal = document.getElementById('delete-marks-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeDeleteMarksModal() {
  currentDeleteMarksTargetId = null;
  const modal = document.getElementById('delete-marks-modal');
  if (modal) modal.classList.add('hidden');
}

function executeDeleteMarks() {
  if (!currentDeleteMarksTargetId) return;

  const targetId = currentDeleteMarksTargetId;
  const projects = getStoredProjects();
  const project = projects.find(p => p.id === targetId);

  if (project) {
    project.evaluationMarks = null;
    saveProjects(projects);
    showToast(`Evaluation marks for project "${targetId}" have been cleared. Status reverted to Not Filled.`, 'info');
  }

  closeDeleteMarksModal();
  closeViewModal();
  applyFiltersAndRenderTable();
}

// ==========================================
// 4C. DYNAMIC OBE ATTAINMENT DASHBOARD ENGINE
// ==========================================
function switchAttainmentTab(tabKey) {
  currentAttainmentTab = tabKey;
  
  const tabAll = document.getElementById('att-tab-all');
  const tabPo = document.getElementById('att-tab-po');
  const tabPso = document.getElementById('att-tab-pso');

  const activeClasses = ['font-bold', 'text-indigo-900', 'bg-white', 'shadow-2xs'];
  const inactiveClasses = ['font-semibold', 'text-slate-600', 'hover:text-slate-900'];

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

function renderAttainmentDashboard(attainmentData) {
  if (!attainmentData) return;

  const deptTag = document.getElementById('attainment-dept-tag');
  if (deptTag) deptTag.textContent = attainmentData.department || 'All Departments';

  const statEvalCount = document.getElementById('stat-att-evaluated-count');
  const statEvalPct = document.getElementById('stat-att-evaluated-pct');
  const statAvgPo = document.getElementById('stat-att-avg-po');
  const statScore3Po = document.getElementById('stat-att-score3-po');
  const statAvgPso = document.getElementById('stat-att-avg-pso');
  const statScore3Pso = document.getElementById('stat-att-score3-pso');
  const statLevel = document.getElementById('stat-att-level');
  const statLevelLabel = document.getElementById('stat-att-level-label');

  const total = attainmentData.totalProjectsCount;
  const evaluated = attainmentData.evaluatedProjectsCount;
  const evalPct = total > 0 ? Math.round((evaluated / total) * 100) : 0;

  if (statEvalCount) statEvalCount.textContent = `${evaluated} / ${total}`;
  if (statEvalPct) statEvalPct.textContent = `${evalPct}% of filtered projects`;

  if (statAvgPo) statAvgPo.textContent = `${attainmentData.summary.avgPoPercentage}%`;
  if (statScore3Po) statScore3Po.textContent = `Attainment: ${attainmentData.summary.overallAvgScoreOut3.toFixed(2)} / 3.00 (PO 1–11)`;

  if (statAvgPso) statAvgPso.textContent = `${attainmentData.summary.avgPsoPercentage}%`;
  const psoScore3 = attainmentData.summary.psoAvgScoreOut3 || 0;
  if (statScore3Pso) statScore3Pso.textContent = `Attainment: ${psoScore3.toFixed(2)} / 3.00 (PSO 1–2)`;

  if (statLevel) statLevel.textContent = `Level ${attainmentData.summary.overallAttainmentLevel}`;
  if (statLevelLabel) statLevelLabel.textContent = attainmentData.summary.overallAttainmentLevelLabel;

  renderAttainmentTableRows();
}

function renderAttainmentTableRows() {
  const tbody = document.getElementById('attainment-matrix-tbody');
  const emptyState = document.getElementById('attainment-empty-state');
  if (!tbody || !cachedOverallAttainment) return;

  const outcomesMap = cachedOverallAttainment.outcomes || {};
  let list = Object.values(outcomesMap);

  if (currentAttainmentTab === 'po') {
    list = list.filter(o => o.definition.type === 'PO');
  } else if (currentAttainmentTab === 'pso') {
    list = list.filter(o => o.definition.type === 'PSO');
  }

  if (cachedOverallAttainment.evaluatedProjectsCount === 0) {
    tbody.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  tbody.innerHTML = list.map(item => {
    const isPso = item.definition.type === 'PSO';
    const code = item.definition.code;
    const title = item.definition.title;
    const desc = item.definition.desc;

    let badgeClass = isPso 
      ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
      : 'bg-indigo-100 text-indigo-900 border-indigo-300';

    if (item.status === 'not_mapped') {
      return `
        <tr class="hover:bg-slate-50 transition border-b border-slate-100 opacity-60">
          <td class="py-3 px-3">
            <span class="inline-block px-2 py-0.5 rounded-md font-black text-xs border ${badgeClass}">${code}</span>
          </td>
          <td class="py-3 px-4">
            <div class="font-bold text-slate-800">${escapeHtml(title)}</div>
            <div class="text-[11px] text-slate-400 line-clamp-1">${escapeHtml(desc)}</div>
          </td>
          <td class="py-3 px-2 text-center text-slate-400 font-mono">0 / 0</td>
          <td class="py-3 px-3 text-center text-slate-400 font-mono">&ge; 80% Marks</td>
          <td class="py-3 px-3 text-center text-slate-400 font-mono">-</td>
          <td class="py-3 px-4 text-slate-400 italic text-[11px]">Not mapped in filtered projects</td>
          <td class="py-3 px-3 text-center text-slate-400 font-mono">-</td>
          <td class="py-3 px-3 text-right">
            <span class="text-slate-300 text-[11px]">-</span>
          </td>
        </tr>
      `;
    }

    if (item.status === 'pending_marks') {
      return `
        <tr class="hover:bg-slate-50 transition border-b border-slate-100">
          <td class="py-3 px-3">
            <span class="inline-block px-2 py-0.5 rounded-md font-black text-xs border ${badgeClass}">${code}</span>
          </td>
          <td class="py-3 px-4">
            <div class="font-bold text-slate-800">${escapeHtml(title)}</div>
            <div class="text-[11px] text-slate-500 line-clamp-1">${escapeHtml(desc)}</div>
          </td>
          <td class="py-3 px-2 text-center font-mono">
            <span class="font-bold text-slate-700">${item.mappedProjectsCount}</span>
            <span class="text-slate-400">/</span>
            <span class="font-bold text-amber-600">0</span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="text-[11px] font-semibold text-slate-700">&ge; 80% Marks</span>
            <div class="text-[10px] text-slate-400">Target: Level 3</div>
          </td>
          <td class="py-3 px-3 text-center text-slate-400 font-mono">Pending</td>
          <td class="py-3 px-4">
            <span class="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
              Awaiting Marks
            </span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">Pending</span>
          </td>
          <td class="py-3 px-3 text-right">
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
        <td class="py-3.5 px-3">
          <span class="inline-block px-2 py-0.5 rounded-md font-black text-xs border ${badgeClass}">${code}</span>
        </td>
        <td class="py-3.5 px-4">
          <div class="font-bold text-slate-900">${escapeHtml(title)}</div>
          <div class="text-[11px] text-slate-500 line-clamp-1" title="${escapeHtml(desc)}">${escapeHtml(desc)}</div>
        </td>
        <td class="py-3.5 px-2 text-center font-mono">
          <span class="font-bold text-slate-800">${item.mappedProjectsCount}</span>
          <span class="text-slate-400">/</span>
          <span class="font-bold text-emerald-700">${item.evaluatedProjectsCount}</span>
        </td>
        <td class="py-3.5 px-3 text-center">
          <span class="inline-block font-mono font-bold text-xs px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-800">
            &ge; 80% Marks
          </span>
          <div class="text-[10px] text-indigo-700 font-semibold mt-0.5">Target: Level 3 (80%)</div>
        </td>
        <td class="py-3.5 px-3 text-center">
          <span class="inline-block font-mono font-bold text-xs px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-900">
            ${item.overallBenchmarkRate}%
          </span>
          <div class="text-[10px] text-slate-500 font-medium mt-0.5">${item.totalAboveTarget} / ${item.totalStudents} Students</div>
        </td>
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-2">
            <div class="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
              <div class="${barColor} h-2 rounded-full transition-all duration-500" style="width: ${Math.min(item.overallPercentage, 100)}%"></div>
            </div>
            <span class="font-bold font-mono text-xs text-slate-900 w-12 text-right shrink-0">${item.overallPercentage}%</span>
          </div>
        </td>
        <td class="py-3.5 px-3 text-center">
          <div class="flex items-center justify-center gap-1.5 flex-wrap">
            <span class="font-mono font-black text-xs text-slate-900">${item.overallScoreOut3.toFixed(2)}</span>
            ${levelBadge}
          </div>
        </td>
        <td class="py-3.5 px-3 text-right">
          <button onclick="openPoBreakdownModal('${code}')" class="px-2.5 py-1 rounded-lg border border-indigo-200 hover:bg-indigo-50 text-indigo-700 font-bold text-[11px] transition shadow-2xs inline-flex items-center gap-1">
            <i class="fa-solid fa-list-check text-[10px]"></i> Breakdown
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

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
      tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-slate-400 italic">No projects mapped to this outcome.</td></tr>`;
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

        let lvlClass = cp.level === 3 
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
// 4.5 PROJECT FORMULATION & CLASSIFICATION ANALYTICS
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

  if (deptTag) {
    deptTag.textContent = (!department || department === 'all') 
      ? 'All Engineering Departments' 
      : department;
  }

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
    : ((typeof window !== 'undefined' && window.SDG_DEFINITIONS) ? window.SDG_DEFINITIONS : [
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
      ]);

  if (sdgContainer) {
    if (totalProjects === 0) {
      sdgContainer.innerHTML = `
        <div class="text-center py-8 text-xs text-slate-400">
          <i class="fa-solid fa-earth-americas text-xl mb-1 text-slate-300"></i>
          <p>No project data available for current filter.</p>
        </div>
      `;
      if (sdgAddressedCount) sdgAddressedCount.textContent = '0 Goals Mapped';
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

  // 3. Factors Considered in Project Formulation (Environment, Sustainability, Safety, Ethics, Cost)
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
        : ((typeof window !== 'undefined' && window.FORMULATION_FACTORS) ? window.FORMULATION_FACTORS : ['Environment', 'Sustainability', 'Safety', 'Ethics', 'Cost']);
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
// 5. CSV EXPORT FUNCTIONALITY
// ==========================================
function exportToCSV() {
  const projects = getStoredProjects();
  if (projects.length === 0) {
    showToast('No records available to export.', 'warning');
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
    'Mapped POs',
    'Mapped PSOs',
    'Rubrics Criteria Count',
    'Rubrics Summary',
    'Submission Date'
  ];

  const rows = projects.map(p => {
    const membersStr = (p.teamMembers || []).map(m => `${m.name} (URN: ${m.urn}, M: ${m.mobile}, E: ${m.email})`).join('; ');
    const posStr = (p.mappedPOs || []).join(', ');
    const psosStr = (p.mappedPSOs || []).join(', ');

    let evalStatus = 'Marks Not Yet Filled';
    let avgScore = 'N/A';
    if (p.evaluationMarks && p.evaluationMarks.students && Object.keys(p.evaluationMarks.students).length > 0) {
      evalStatus = 'Marks Filled';
      const studentEntries = Object.values(p.evaluationMarks.students);
      avgScore = Math.round((studentEntries.reduce((acc, curr) => acc + (curr.totalMarks || 0), 0) / studentEntries.length) * 10) / 10;
    }

    let criteriaTotal = 0;
    const rubricsSummaryList = [];
    if (p.rubrics) {
      Object.entries(p.rubrics).forEach(([param, list]) => {
        if (Array.isArray(list)) {
          criteriaTotal += list.length;
          list.forEach(c => {
            rubricsSummaryList.push(`[${param.toUpperCase()}] ${c.title} -> ${c.mappedOutcome}`);
          });
        }
      });
    }

    const isComplexStr = p.isComplexProblem || 'No';
    const problemDefStr = (p.problemDefinition || '').replace(/"/g, '""');
    const sdgsStr = (p.mappedSDGs || []).join('; ');
    const factorsStr = (p.factorsConsidered || []).join('; ');
    const typesStr = (p.projectTypes || []).join('; ');

    return [
      `"${p.id || ''}"`,
      `"${p.academicYear || ''}"`,
      `"${p.semester || ''}"`,
      `"${p.department || ''}"`,
      `"${(p.projectTitle || '').replace(/"/g, '""')}"`,
      `"${isComplexStr}"`,
      `"${problemDefStr}"`,
      `"${sdgsStr}"`,
      `"${factorsStr}"`,
      `"${typesStr}"`,
      `"${(p.guideName || '').replace(/"/g, '""')}"`,
      `"${p.guideEmail || ''}"`,
      p.memberCount || 1,
      `"${(p.leader?.name || '').replace(/"/g, '""')}"`,
      `"${p.leader?.urn || ''}"`,
      `"${p.leader?.email || ''}"`,
      `"${p.leader?.mobile || ''}"`,
      `"${membersStr.replace(/"/g, '""')}"`,
      `"${evalStatus}"`,
      `"${avgScore}"`,
      `"${posStr}"`,
      `"${psosStr}"`,
      criteriaTotal,
      `"${rubricsSummaryList.join('; ').replace(/"/g, '""')}"`,
      `"${p.submittedAt || ''}"`
    ].join(',');
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `ADCETProjectHub_Submissions_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('CSV export downloaded successfully!', 'success');
}

function loadInitialSampleData(force = false) {
  if (force) {
    if (confirm('Load pre-configured demo projects into the database? This will refresh sample records.')) {
      saveProjects(INITIAL_SAMPLE_PROJECTS);
      applyFiltersAndRenderTable();
      showToast('Sample dataset refreshed successfully!', 'success');
    }
  }
}
