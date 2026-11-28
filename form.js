/**
 * ADCETProject Hub - Project Guide Entry Form Engine
 * Handles dynamic team member generation, universal POs & branch-specific PSOs,
 * rubric matrix builder with 5-point performance indicators, and strict OBE compliance validation.
 */

// Track Rubrics State
let rubricCriteriaSeq = 100;

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  initPOGrid();
  initSDGGrid();
  renderDepartmentPSOs('');
  renderDynamicTeamFields(4);
  initEmptyRubrics();
});

// ==========================================
// PO & PSO CHECKBOX BUILDERS
// ==========================================
function initSDGGrid() {
  const container = document.getElementById('sdg-checkbox-grid');
  if (!container || typeof SDG_DEFINITIONS === 'undefined') return;

  container.innerHTML = SDG_DEFINITIONS.map(sdg => `
    <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 hover:shadow-2xs cursor-pointer transition select-none">
      <input type="checkbox" name="sdg_item" value="${sdg.id}" onchange="updateSDGBadge()" class="w-4 h-4 mt-0.5 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500">
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold text-white shadow-2xs" style="background-color: ${sdg.color}">
            ${sdg.id}
          </span>
          <span class="text-xs font-bold text-slate-800 leading-tight">${escapeHtml(sdg.title)}</span>
        </div>
      </div>
    </label>
  `).join('');
}

function toggleComplexProblemSection(isYes) {
  const container = document.getElementById('complex-problem-details-container');
  const problemDefEl = document.getElementById('complex-problem-definition');
  if (!container) return;

  if (isYes) {
    container.classList.remove('hidden');
    if (problemDefEl) {
      problemDefEl.setAttribute('required', 'required');
    }
  } else {
    container.classList.add('hidden');
    if (problemDefEl) {
      problemDefEl.removeAttribute('required');
      problemDefEl.value = '';
    }
    // Uncheck SDG checkboxes
    document.querySelectorAll('input[name="sdg_item"]').forEach(cb => cb.checked = false);
    // Uncheck factors
    document.querySelectorAll('input[name="factor_item"]').forEach(cb => cb.checked = false);
    // Uncheck project types
    document.querySelectorAll('input[name="project_type_item"]').forEach(cb => cb.checked = false);

    updateSDGBadge();
    updateFactorsBadge();
    updateProjectTypesBadge();
  }
}

function updateSDGBadge() {
  const count = document.querySelectorAll('input[name="sdg_item"]:checked').length;
  const badge = document.getElementById('sdg-selected-badge');
  if (badge) {
    badge.textContent = `${count} of 17 Selected`;
    badge.className = count > 0 
      ? 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300' 
      : 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-300';
  }
}

function updateFactorsBadge() {
  const count = document.querySelectorAll('input[name="factor_item"]:checked').length;
  const badge = document.getElementById('factors-selected-badge');
  if (badge) {
    badge.textContent = `${count} of 5 Selected`;
    badge.className = count > 0 
      ? 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-300' 
      : 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-300';
  }
}

function updateProjectTypesBadge() {
  const count = document.querySelectorAll('input[name="project_type_item"]:checked').length;
  const badge = document.getElementById('types-selected-badge');
  if (badge) {
    badge.textContent = `${count} of 4 Selected`;
    badge.className = count > 0 
      ? 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 border border-violet-300' 
      : 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-300';
  }
}
function initPOGrid() {
  const container = document.getElementById('po-grid');
  if (!container) return;

  container.innerHTML = PO_DEFINITIONS.map(po => `
    <label class="checkbox-card relative border border-slate-200 rounded-xl p-3.5 flex items-start gap-3 cursor-pointer select-none bg-white hover:border-sky-300 hover:shadow-sm transition">
      <input type="checkbox" name="po_item" value="${po.code}" onchange="handleOutcomeChange()" class="w-4 h-4 mt-1 rounded text-sky-600 border-slate-300 focus:ring-sky-500 cursor-pointer">
      <div class="flex-1">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="font-bold text-slate-900 text-xs px-2 py-0.5 rounded bg-sky-100 text-sky-800">${po.code}</span>
          <span class="font-bold text-slate-800 text-xs">${po.title}</span>
        </div>
        <p class="text-[11px] text-slate-600 mt-1.5 leading-relaxed text-justify">${po.desc}</p>
      </div>
    </label>
  `).join('');
}

function handleDepartmentChange(selectedDept) {
  renderDepartmentPSOs(selectedDept);
  handleOutcomeChange();
}

function renderDepartmentPSOs(department) {
  const container = document.getElementById('pso-grid');
  const deptIndicator = document.getElementById('pso-dept-indicator');
  const psoBadge = document.getElementById('pso-selected-badge');
  if (!container) return;

  if (!department) {
    if (deptIndicator) {
      deptIndicator.textContent = 'Select Department in Section 1';
      deptIndicator.className = 'text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-300';
    }
    if (psoBadge) psoBadge.textContent = '0 of 2 Selected';

    container.innerHTML = `
      <div class="sm:col-span-2 border-2 border-dashed border-amber-200 bg-amber-50/50 rounded-xl p-5 text-center">
        <i class="fa-solid fa-arrow-up text-amber-500 text-lg mb-1 block"></i>
        <h5 class="font-bold text-amber-900 text-xs">Department Not Yet Selected</h5>
        <p class="text-[11px] text-amber-700 mt-1 max-w-md mx-auto">
          Please select your <strong>Department</strong> in Section 1 above. The exact <strong>Program Specific Outcomes (PSO 1 & PSO 2)</strong> tailored to that department will be automatically loaded here.
        </p>
      </div>
    `;
    return;
  }

  const psos = getPSODefinitionsForDepartment(department);

  if (deptIndicator) {
    deptIndicator.textContent = department;
    deptIndicator.className = 'text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300';
  }

  if (!psos || psos.length === 0) {
    container.innerHTML = `
      <div class="sm:col-span-2 border border-slate-200 rounded-xl p-4 text-center text-xs text-slate-500">
        No specific PSO definitions found for ${escapeHtml(department)}.
      </div>
    `;
    return;
  }

  container.innerHTML = psos.map(pso => `
    <label class="checkbox-card relative border-2 border-emerald-100 bg-emerald-50/20 rounded-xl p-4 flex items-start gap-3.5 cursor-pointer select-none hover:border-emerald-300 hover:bg-emerald-50/50 transition">
      <input type="checkbox" name="pso_item" value="${pso.code}" onchange="handleOutcomeChange()" class="w-4 h-4 mt-1 rounded text-emerald-600 border-emerald-300 focus:ring-emerald-500 cursor-pointer">
      <div class="flex-1">
        <div class="flex items-center gap-2 mb-1 flex-wrap">
          <span class="font-bold text-xs px-2.5 py-0.5 rounded bg-emerald-600 text-white shadow-xs">${pso.code}</span>
          <span class="font-bold text-emerald-950 text-xs">${pso.title}</span>
        </div>
        <p class="text-[11px] text-slate-700 mt-1.5 leading-relaxed text-justify">${pso.desc}</p>
      </div>
    </label>
  `).join('');
}

function handleOutcomeChange() {
  const selectedPOs = document.querySelectorAll('input[name="po_item"]:checked').length;
  const selectedPSOs = document.querySelectorAll('input[name="pso_item"]:checked').length;

  const poBadge = document.getElementById('po-selected-badge');
  const psoBadge = document.getElementById('pso-selected-badge');
  const totalBadge = document.getElementById('total-outcomes-badge');

  if (poBadge) poBadge.textContent = `${selectedPOs} of 11 Selected`;
  if (psoBadge) psoBadge.textContent = `${selectedPSOs} of 2 Selected`;
  if (totalBadge) totalBadge.textContent = `${selectedPOs + selectedPSOs} Outcomes Mapped`;

  refreshAllRubricDropdownOptions();
  updateRubricCoverageTracker();
}

function toggleAllCheckboxes(check) {
  document.querySelectorAll('input[name="po_item"]').forEach(cb => cb.checked = check);
  document.querySelectorAll('input[name="pso_item"]').forEach(cb => cb.checked = check);
  handleOutcomeChange();
}

// ==========================================
// DYNAMIC TEAM MEMBERS CREATION (COUNT-BASED)
// ==========================================
function renderDynamicTeamFields(count) {
  const container = document.getElementById('dynamic-members-container');
  const summaryPill = document.getElementById('members-pill-summary');
  if (!container) return;

  const additionalCount = count - 1;

  if (summaryPill) {
    summaryPill.textContent = count === 1 
      ? 'Configured for 1 Student (Individual)' 
      : `Configured for ${count} Students (1 Leader + ${additionalCount} Member${additionalCount > 1 ? 's' : ''})`;
  }

  if (additionalCount <= 0) {
    container.innerHTML = `
      <div class="border border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50/50 text-xs text-slate-500">
        <i class="fa-solid fa-user-check text-sky-600 text-base mb-1 block"></i>
        <strong>Solo / Individual Project Work:</strong> Only Group Leader credentials above are required.
      </div>
    `;
    return;
  }

  let html = '';
  for (let i = 1; i <= additionalCount; i++) {
    const memberNum = i + 1;
    html += `
      <div class="border border-slate-200 bg-white rounded-xl p-4 shadow-2xs hover:border-sky-300 transition relative">
        <div class="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs">#${memberNum}</span>
            <h5 class="font-bold text-slate-800 text-xs">Team Member Details</h5>
          </div>
          <span class="text-[11px] font-semibold text-slate-400">Student #${memberNum}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">
              Student Full Name <span class="text-rose-500">*</span>
            </label>
            <input type="text" name="member_name_${i}" required placeholder="e.g., Rajesh S. Patil" class="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-sky-500 outline-none">
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">
              URN Number <span class="text-rose-500">*</span>
            </label>
            <input type="text" name="member_urn_${i}" required placeholder="e.g., 2023CS01${50 + i}" class="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-sky-500 outline-none uppercase">
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">
              Email Address <span class="text-rose-500">*</span>
            </label>
            <input type="email" name="member_email_${i}" required placeholder="e.g., member${i}@adcet.in" class="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-sky-500 outline-none">
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">
              Mobile Number <span class="text-rose-500">*</span>
            </label>
            <input type="tel" name="member_mobile_${i}" required pattern="[0-9]{10}" placeholder="e.g., 987654321${i}" class="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-sky-500 outline-none">
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

// =========================================================================
// RUBRIC MATRIX ENGINE (SECTION 5)
// =========================================================================

function initEmptyRubrics() {
  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    const container = document.getElementById(`criteria-container-${paramId}`);
    if (container) {
      container.innerHTML = `
        <div class="text-center py-6 text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl" id="empty-notice-${paramId}">
          <i class="fa-regular fa-folder-open mb-1 text-sm"></i>
          <p>No criteria added yet for this parameter. Click <strong>"+ Add Criterion"</strong> to define evaluation criteria.</p>
        </div>
      `;
    }
  });
  updateRubricCoverageTracker();
}

function getCurrentlySelectedOutcomes() {
  const pos = Array.from(document.querySelectorAll('input[name="po_item"]:checked')).map(cb => cb.value);
  const psos = Array.from(document.querySelectorAll('input[name="pso_item"]:checked')).map(cb => cb.value);
  return { pos, psos, all: [...pos, ...psos] };
}

function generateOutcomePillCheckboxes(criteriaId, selectedOutcomes = []) {
  const { all: availableOutcomes, pos, psos } = getCurrentlySelectedOutcomes();
  const currentDept = document.getElementById('department')?.value || 'Computer Science and Engineering';
  const deptPSOs = getPSODefinitionsForDepartment(currentDept) || [];

  // If no POs/PSOs are checked in Section 5 yet, fallback to all POs and dept PSOs
  const outcomeList = availableOutcomes.length > 0
    ? availableOutcomes
    : [...PO_DEFINITIONS.map(p => p.code), ...deptPSOs.map(p => p.code)];

  if (outcomeList.length === 0) {
    return '<span class="text-xs text-slate-400 italic">Select POs/PSOs in Section 5 first.</span>';
  }

  // Ensure selectedOutcomes is an array of strings
  const selectedArr = Array.isArray(selectedOutcomes) 
    ? selectedOutcomes 
    : (typeof selectedOutcomes === 'string' ? selectedOutcomes.split(/[,\s+/]+/).filter(Boolean) : []);

  return outcomeList.map(code => {
    const isPso = code.startsWith('PSO');
    const isChecked = selectedArr.includes(code);
    const pillClass = isChecked
      ? (isPso ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs' : 'bg-indigo-600 text-white border-indigo-600 shadow-2xs')
      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400';

    return `
      <label id="pill-label-${criteriaId}-${code}" class="outcome-pill-label inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer select-none transition ${pillClass}">
        <input type="checkbox" 
               data-role="outcome-cb" 
               data-criteria-id="${criteriaId}" 
               value="${code}" 
               ${isChecked ? 'checked' : ''} 
               onchange="onCriterionOutcomeChange('${criteriaId}')" 
               class="sr-only">
        <i id="pill-check-${criteriaId}-${code}" class="fa-solid fa-check text-[10px] ${isChecked ? 'inline' : 'hidden'}"></i>
        <span>${code}</span>
      </label>
    `;
  }).join('');
}

function onCriterionOutcomeChange(criteriaId) {
  const card = document.getElementById(criteriaId);
  if (!card) return;

  const checkboxes = card.querySelectorAll('input[data-role="outcome-cb"]');
  checkboxes.forEach(cb => {
    const code = cb.value;
    const isPso = code.startsWith('PSO');
    const label = document.getElementById(`pill-label-${criteriaId}-${code}`);
    const checkIcon = document.getElementById(`pill-check-${criteriaId}-${code}`);

    if (cb.checked) {
      if (label) {
        label.className = `outcome-pill-label inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer select-none transition ${isPso ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs' : 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'}`;
      }
      if (checkIcon) checkIcon.classList.remove('hidden');
    } else {
      if (label) {
        label.className = 'outcome-pill-label inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer select-none transition bg-white text-slate-700 border-slate-300 hover:border-slate-400';
      }
      if (checkIcon) checkIcon.classList.add('hidden');
    }
  });

  updateCriterionOutcomeCounter(criteriaId);
  updateRubricCoverageTracker();
}

function updateCriterionOutcomeCounter(criteriaId) {
  const card = document.getElementById(criteriaId);
  if (!card) return;
  const checked = Array.from(card.querySelectorAll('input[data-role="outcome-cb"]:checked')).map(cb => cb.value);
  const counter = document.getElementById(`outcome-counter-${criteriaId}`);
  if (counter) {
    if (checked.length > 0) {
      counter.textContent = `${checked.length} Mapped: ${checked.join(', ')}`;
      counter.className = 'text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200';
    } else {
      counter.textContent = 'Select ≥ 1 Outcome';
      counter.className = 'text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-600 border border-rose-200';
    }
  }
}

function refreshAllRubricDropdownOptions() {
  document.querySelectorAll('.rubric-criteria-card').forEach(card => {
    const criteriaId = card.id;
    const pillContainer = card.querySelector(`#outcome-pill-container-${criteriaId}`);
    if (!pillContainer) return;
    
    // Get currently checked outcomes
    const currentChecked = Array.from(pillContainer.querySelectorAll('input[data-role="outcome-cb"]:checked')).map(cb => cb.value);
    pillContainer.innerHTML = generateOutcomePillCheckboxes(criteriaId, currentChecked);
    updateCriterionOutcomeCounter(criteriaId);
  });
  updateRubricCoverageTracker();
}

function addRubricCriteria(paramId, prefill = null) {
  const container = document.getElementById(`criteria-container-${paramId}`);
  if (!container) return;

  const emptyNotice = document.getElementById(`empty-notice-${paramId}`);
  if (emptyNotice) emptyNotice.remove();

  const criteriaId = prefill?.id || `crit_${paramId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const title = prefill?.title || '';
  
  // Support both mappedOutcomes (array) and mappedOutcome (string)
  let selectedOutcomes = [];
  if (Array.isArray(prefill?.mappedOutcomes)) {
    selectedOutcomes = prefill.mappedOutcomes;
  } else if (prefill?.mappedOutcome) {
    selectedOutcomes = prefill.mappedOutcome.split(/[,\s+/]+/).filter(Boolean);
  }

  // Performance Indicators (5-Point Scale) - All 5 levels must be blank initially unless explicitly provided
  const scale = {
    1: (prefill?.scale && prefill.scale[1] != null) ? String(prefill.scale[1]) : '',
    2: (prefill?.scale && prefill.scale[2] != null) ? String(prefill.scale[2]) : '',
    3: (prefill?.scale && prefill.scale[3] != null) ? String(prefill.scale[3]) : '',
    4: (prefill?.scale && prefill.scale[4] != null) ? String(prefill.scale[4]) : '',
    5: (prefill?.scale && prefill.scale[5] != null) ? String(prefill.scale[5]) : ''
  };

  const card = document.createElement('div');
  card.id = criteriaId;
  card.className = 'rubric-criteria-card border border-slate-200 hover:border-indigo-300 rounded-xl p-4 bg-slate-50/50 hover:bg-slate-50 transition space-y-3';
  card.dataset.param = paramId;

  card.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div class="flex-1">
        <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
          Criterion Title / Evaluation Aspect <span class="text-rose-500">*</span>
        </label>
        <input type="text" class="rubric-title-input w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none" 
               placeholder="e.g., Problem Formulation, Literature Survey, or Algorithm Architecture" 
               value="${escapeHtml(title)}"
               oninput="updateRubricCoverageTracker()">
      </div>

      <div class="sm:w-80">
        <div class="flex items-center justify-between mb-1">
          <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Mapped Outcomes <span class="text-rose-500">*</span>
          </label>
          <span id="outcome-counter-${criteriaId}" class="text-[10px] font-bold px-2 py-0.5 rounded ${selectedOutcomes.length > 0 ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-rose-50 text-rose-600 border border-rose-200'}">
            ${selectedOutcomes.length > 0 ? `${selectedOutcomes.length} Mapped: ${selectedOutcomes.join(', ')}` : 'Select ≥ 1 Outcome'}
          </span>
        </div>
        <div class="flex flex-wrap gap-1.5 p-2 bg-white border border-slate-300 rounded-xl max-h-28 overflow-y-auto" id="outcome-pill-container-${criteriaId}">
          ${generateOutcomePillCheckboxes(criteriaId, selectedOutcomes)}
        </div>
        <p class="text-[10px] text-slate-400 mt-1">One criterion can map to multiple POs and PSOs (e.g. PO1 + PO2 + PSO1).</p>
      </div>

      <div class="self-end sm:self-auto pt-2 sm:pt-6">
        <button type="button" onclick="removeRubricCriteria('${paramId}', '${criteriaId}')" title="Delete Criterion" class="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition">
          <i class="fa-regular fa-trash-can text-sm"></i>
        </button>
      </div>
    </div>

    <div class="pt-2 border-t border-slate-200">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
            <i class="fa-solid fa-stairs text-indigo-600"></i> Performance Indicators (5-Point Scale):
          </span>
          <span class="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
            All 5 Levels Mandatory <span class="text-rose-600 font-bold">*</span>
          </span>
          <span id="scale-indicator-status-${criteriaId}" class="text-[10px] font-semibold"></span>
        </div>
        <button type="button" onclick="toggleScaleDetails('${criteriaId}')" class="text-[11px] text-indigo-700 hover:text-indigo-900 font-semibold flex items-center gap-1 self-start sm:self-auto">
          <span id="scale-toggle-text-${criteriaId}">Hide Scale Descriptors</span>
          <i id="scale-toggle-icon-${criteriaId}" class="fa-solid fa-chevron-up text-[10px]"></i>
        </button>
      </div>

      <!-- 5-Point Scale Performance Grid (OPEN by default so faculty immediately sees the mandatory fields) -->
      <div id="scale-grid-${criteriaId}" class="grid grid-cols-1 sm:grid-cols-5 gap-2.5 mt-2 pt-2 border-t border-slate-200/60 text-xs">
        <div class="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs space-y-1" id="scale-box-${criteriaId}-1">
          <div class="font-bold text-rose-700 text-[10px] uppercase flex items-center justify-between">
            <span class="flex items-center gap-1">Level 1 <span class="text-rose-600 font-bold text-xs" title="Mandatory">*</span></span>
            <span class="px-1.5 py-0.5 rounded bg-rose-50 text-rose-800 font-mono font-bold text-[9px]">1 pt</span>
          </div>
          <div class="text-[10px] text-slate-400 font-medium">Unsatisfactory / Baseline</div>
          <textarea required class="scale-desc-1 w-full text-[11px] p-2 border border-slate-300 rounded text-slate-800 resize-none h-20 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder:text-slate-400" 
                    placeholder="Enter Level 1 performance standard (Mandatory)..." 
                    oninput="validateScaleInputs('${criteriaId}')">${escapeHtml(scale[1])}</textarea>
        </div>

        <div class="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs space-y-1" id="scale-box-${criteriaId}-2">
          <div class="font-bold text-amber-700 text-[10px] uppercase flex items-center justify-between">
            <span class="flex items-center gap-1">Level 2 <span class="text-rose-600 font-bold text-xs" title="Mandatory">*</span></span>
            <span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 font-mono font-bold text-[9px]">2 pts</span>
          </div>
          <div class="text-[10px] text-slate-400 font-medium">Marginal / Developing</div>
          <textarea required class="scale-desc-2 w-full text-[11px] p-2 border border-slate-300 rounded text-slate-800 resize-none h-20 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder:text-slate-400" 
                    placeholder="Enter Level 2 performance standard (Mandatory)..." 
                    oninput="validateScaleInputs('${criteriaId}')">${escapeHtml(scale[2])}</textarea>
        </div>

        <div class="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs space-y-1" id="scale-box-${criteriaId}-3">
          <div class="font-bold text-sky-700 text-[10px] uppercase flex items-center justify-between">
            <span class="flex items-center gap-1">Level 3 <span class="text-rose-600 font-bold text-xs" title="Mandatory">*</span></span>
            <span class="px-1.5 py-0.5 rounded bg-sky-50 text-sky-800 font-mono font-bold text-[9px]">3 pts</span>
          </div>
          <div class="text-[10px] text-slate-400 font-medium">Satisfactory / Standard</div>
          <textarea required class="scale-desc-3 w-full text-[11px] p-2 border border-slate-300 rounded text-slate-800 resize-none h-20 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder:text-slate-400" 
                    placeholder="Enter Level 3 performance standard (Mandatory)..." 
                    oninput="validateScaleInputs('${criteriaId}')">${escapeHtml(scale[3])}</textarea>
        </div>

        <div class="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs space-y-1" id="scale-box-${criteriaId}-4">
          <div class="font-bold text-indigo-700 text-[10px] uppercase flex items-center justify-between">
            <span class="flex items-center gap-1">Level 4 <span class="text-rose-600 font-bold text-xs" title="Mandatory">*</span></span>
            <span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-800 font-mono font-bold text-[9px]">4 pts</span>
          </div>
          <div class="text-[10px] text-slate-400 font-medium">Proficient / Good</div>
          <textarea required class="scale-desc-4 w-full text-[11px] p-2 border border-slate-300 rounded text-slate-800 resize-none h-20 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder:text-slate-400" 
                    placeholder="Enter Level 4 performance standard (Mandatory)..." 
                    oninput="validateScaleInputs('${criteriaId}')">${escapeHtml(scale[4])}</textarea>
        </div>

        <div class="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs space-y-1" id="scale-box-${criteriaId}-5">
          <div class="font-bold text-emerald-700 text-[10px] uppercase flex items-center justify-between">
            <span class="flex items-center gap-1">Level 5 <span class="text-rose-600 font-bold text-xs" title="Mandatory">*</span></span>
            <span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 font-mono font-bold text-[9px]">5 pts</span>
          </div>
          <div class="text-[10px] text-slate-400 font-medium">Exemplary / Outstanding</div>
          <textarea required class="scale-desc-5 w-full text-[11px] p-2 border border-slate-300 rounded text-slate-800 resize-none h-20 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition placeholder:text-slate-400" 
                    placeholder="Enter Level 5 performance standard (Mandatory)..." 
                    oninput="validateScaleInputs('${criteriaId}')">${escapeHtml(scale[5])}</textarea>
        </div>
      </div>
    </div>
  `;

  container.appendChild(card);
  validateScaleInputs(criteriaId);
  updateCriterionOutcomeCounter(criteriaId);
  updateRubricCoverageTracker();
}

function validateScaleInputs(criteriaId) {
  const card = document.getElementById(criteriaId);
  if (!card) return;

  const statusEl = document.getElementById(`scale-indicator-status-${criteriaId}`);
  let filledCount = 0;

  for (let lvl = 1; lvl <= 5; lvl++) {
    const textarea = card.querySelector(`.scale-desc-${lvl}`);
    const box = document.getElementById(`scale-box-${criteriaId}-${lvl}`);
    if (textarea && textarea.value.trim().length > 0) {
      filledCount++;
      textarea.classList.remove('border-rose-500', 'ring-2', 'ring-rose-400', 'bg-rose-50/30');
      if (box) box.classList.remove('border-rose-400', 'bg-rose-50/20');
    }
  }

  if (statusEl) {
    if (filledCount === 5) {
      statusEl.innerHTML = `<span class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300"><i class="fa-solid fa-check text-[9px]"></i> 5/5 Levels Defined</span>`;
    } else {
      statusEl.innerHTML = `<span class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-300"><i class="fa-solid fa-triangle-exclamation text-[9px]"></i> ${filledCount}/5 Levels (${5 - filledCount} Missing)</span>`;
    }
  }

  updateRubricCoverageTracker();
}

function removeRubricCriteria(paramId, criteriaId) {
  const el = document.getElementById(criteriaId);
  if (el) el.remove();

  const container = document.getElementById(`criteria-container-${paramId}`);
  if (container && container.querySelectorAll('.rubric-criteria-card').length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl" id="empty-notice-${paramId}">
        <i class="fa-regular fa-folder-open mb-1 text-sm"></i>
        <p>No criteria added yet for this parameter. Click <strong>"+ Add Criterion"</strong> to define evaluation criteria.</p>
      </div>
    `;
  }

  updateRubricCoverageTracker();
}

function clearAllRubrics() {
  if (confirm('Are you sure you want to clear all rubric criteria across the 5 evaluation parameters?')) {
    initEmptyRubrics();
    showToast('All evaluation rubrics cleared.', 'info');
  }
}

function toggleScaleDetails(criteriaId) {
  const grid = document.getElementById(`scale-grid-${criteriaId}`);
  const toggleText = document.getElementById(`scale-toggle-text-${criteriaId}`);
  const toggleIcon = document.getElementById(`scale-toggle-icon-${criteriaId}`);
  if (!grid) return;

  if (grid.classList.contains('hidden')) {
    grid.classList.remove('hidden');
    toggleText.textContent = 'Hide Scale Descriptors';
    toggleIcon.className = 'fa-solid fa-chevron-up text-[10px]';
  } else {
    grid.classList.add('hidden');
    toggleText.textContent = 'Show Scale Descriptors';
    toggleIcon.className = 'fa-solid fa-chevron-down text-[10px]';
  }
}

function updateRubricCoverageTracker() {
  const { all: selectedOutcomes } = getCurrentlySelectedOutcomes();
  const coveredSet = new Set();

  document.querySelectorAll('.rubric-criteria-card').forEach(card => {
    card.querySelectorAll('input[data-role="outcome-cb"]:checked').forEach(cb => {
      if (cb.value) coveredSet.add(cb.value);
    });
  });

  const missing = selectedOutcomes.filter(code => !coveredSet.has(code));

  const paramTitles = {
    synopsis: 'Synopsis Presentation (10M)',
    progress1: 'Progress Presentation - I (10M)',
    progress2: 'Progress Presentation - II (15M)',
    progress3: 'Progress Presentation - III (15M)',
    report: 'Project Work Report (25M)'
  };

  const emptyParams = [];
  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    const container = document.getElementById(`criteria-container-${paramId}`);
    const badge = document.getElementById(`param-count-badge-${paramId}`);
    const card = document.getElementById(`param-card-${paramId}`);
    const count = container ? container.querySelectorAll('.rubric-criteria-card').length : 0;

    if (badge) {
      if (count === 0) {
        badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 pulse-subtle';
        badge.textContent = '0 Criteria (Min. 1 Required)';
        emptyParams.push(paramTitles[paramId]);
      } else {
        badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
        badge.textContent = `${count} Criterion${count > 1 ? 's' : ''} (Valid)`;
        if (card) {
          card.classList.remove('border-rose-500', 'ring-2', 'ring-rose-400');
        }
      }
    }
  });

  const indicator = document.getElementById('rubric-coverage-indicator');
  const summaryBadge = document.getElementById('rubric-coverage-summary');
  const badgesContainer = document.getElementById('rubric-coverage-badges');
  const alertBox = document.getElementById('rubric-validation-alert');

  if (badgesContainer) {
    if (selectedOutcomes.length === 0) {
      badgesContainer.innerHTML = `<span class="text-xs text-slate-400 italic">No POs or PSOs selected in Section 4 yet.</span>`;
    } else {
      badgesContainer.innerHTML = selectedOutcomes.map(code => {
        const isCovered = coveredSet.has(code);
        if (isCovered) {
          return `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 shadow-xs">
              <i class="fa-solid fa-check text-emerald-600 text-[10px]"></i>
              ${code} (Covered)
            </span>
          `;
        } else {
          return `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-900 border border-rose-300 shadow-xs pulse-subtle">
              <i class="fa-solid fa-triangle-exclamation text-rose-600 text-[10px]"></i>
              ${code} (MISSING)
            </span>
          `;
        }
      }).join('');
    }
  }

  let criteriaWithMissingScales = 0;
  document.querySelectorAll('.rubric-criteria-card').forEach(card => {
    let cardMissing = false;
    for (let lvl = 1; lvl <= 5; lvl++) {
      const val = card.querySelector(`.scale-desc-${lvl}`)?.value.trim();
      if (!val) {
        cardMissing = true;
        break;
      }
    }
    if (cardMissing) criteriaWithMissingScales++;
  });

  if (summaryBadge && indicator && alertBox) {
    if (selectedOutcomes.length === 0) {
      indicator.className = 'w-2.5 h-2.5 rounded-full bg-slate-400';
      summaryBadge.textContent = 'Awaiting PO/PSO Selection';
      summaryBadge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-300';
      alertBox.className = 'mt-3 text-xs p-3 rounded-xl border flex items-start gap-2.5 bg-slate-50 border-slate-200 text-slate-600';
      alertBox.innerHTML = `
        <i class="fa-solid fa-circle-info text-sky-600 mt-0.5 text-sm"></i>
        <div>Please select Program Outcomes (PO 1–11) and Program Specific Outcomes (PSO 1–2) in Section 4 above to enable rubric mapping.</div>
      `;
    } else if (missing.length === 0 && emptyParams.length === 0 && criteriaWithMissingScales === 0) {
      indicator.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500';
      summaryBadge.textContent = `All 5 Parameters Valid, 100% PO/PSO Coverage & All 5 Indicators Defined`;
      summaryBadge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300';
      alertBox.className = 'mt-3 text-xs p-3 rounded-xl border flex items-start gap-2.5 bg-emerald-50 border-emerald-300 text-emerald-900';
      alertBox.innerHTML = `
        <i class="fa-solid fa-circle-check text-emerald-600 mt-0.5 text-sm"></i>
        <div><strong>OBE Compliance & Mandatory Fields Verified:</strong> All 5 parameters contain criteria, every selected PO/PSO is mapped, and all 5 performance indicator levels are filled. Ready for submission!</div>
      `;
    } else {
      indicator.className = 'w-2.5 h-2.5 rounded-full bg-rose-500';
      const issues = [];
      if (emptyParams.length > 0) issues.push(`${emptyParams.length} Parameter(s) missing criteria`);
      if (missing.length > 0) issues.push(`${missing.length} PO/PSO unmapped`);
      if (criteriaWithMissingScales > 0) issues.push(`${criteriaWithMissingScales} Criteria missing performance levels`);
      summaryBadge.textContent = `Action Required: ${issues.join(', ')}`;
      summaryBadge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-900 border border-rose-300';

      alertBox.className = 'mt-3 text-xs p-3 rounded-xl border flex items-start gap-2.5 bg-rose-50 border-rose-300 text-rose-900';
      let alertHtml = `<i class="fa-solid fa-triangle-exclamation text-rose-600 mt-0.5 text-sm"></i><div class="space-y-1">`;
      alertHtml += `<div><strong>Submission Blocked until Mandatory Requirements Met:</strong></div>`;
      if (emptyParams.length > 0) {
        alertHtml += `<div>• <strong>Missing Criteria:</strong> Each of the 5 parameters must contain a minimum of 1 criterion. Missing in: <span class="font-bold underline">${emptyParams.join(', ')}</span>.</div>`;
      }
      if (missing.length > 0) {
        alertHtml += `<div>• <strong>Unmapped Outcomes:</strong> All POs & PSOs marked in Section 4 must be evaluated in the rubrics. Unmapped: <span class="font-bold underline">${missing.join(', ')}</span>.</div>`;
      }
      if (criteriaWithMissingScales > 0) {
        alertHtml += `<div>• <strong>Mandatory Performance Indicators:</strong> All 5 performance levels (Level 1 to 5) must be filled for every criterion. Currently <span class="font-bold underline">${criteriaWithMissingScales} criterion/criteria</span> have blank level descriptors.</div>`;
      }
      alertHtml += `</div>`;
      alertBox.innerHTML = alertHtml;
    }
  }
}

function validateRubricsCoverage() {
  const { all: selectedOutcomes } = getCurrentlySelectedOutcomes();

  if (selectedOutcomes.length === 0) {
    return {
      valid: false,
      message: 'Please select at least one Program Outcome (PO) or Program Specific Outcome (PSO) in Section 4.'
    };
  }

  const emptyParams = [];
  const paramTitles = {
    synopsis: 'Synopsis Presentation (10M)',
    progress1: 'Progress Presentation - I (10M)',
    progress2: 'Progress Presentation - II (15M)',
    progress3: 'Progress Presentation - III (15M)',
    report: 'Project Work Report (25M)'
  };

  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    const container = document.getElementById(`criteria-container-${paramId}`);
    const count = container ? container.querySelectorAll('.rubric-criteria-card').length : 0;
    if (count === 0) {
      emptyParams.push(paramTitles[paramId]);
      const card = document.getElementById(`param-card-${paramId}`);
      if (card) {
        card.classList.add('border-rose-500', 'ring-2', 'ring-rose-400');
      }
    }
  });

  if (emptyParams.length > 0) {
    return {
      valid: false,
      message: `Minimum Criteria Violation: Each evaluation parameter must contain at least 1 criterion. The following parameter(s) have 0 criteria:\n• ${emptyParams.join('\n• ')}`
    };
  }

  const coveredSet = new Set();
  let hasIncompleteFields = false;
  let missingScaleCriterion = null;

  document.querySelectorAll('.rubric-criteria-card').forEach(card => {
    const titleInput = card.querySelector('.rubric-title-input');
    const checkedOutcomes = Array.from(card.querySelectorAll('input[data-role="outcome-cb"]:checked')).map(cb => cb.value);

    if (!titleInput || !titleInput.value.trim() || checkedOutcomes.length === 0) {
      hasIncompleteFields = true;
    }
    checkedOutcomes.forEach(code => coveredSet.add(code));

    // Validate that all 5 Performance Indicator levels are filled (Mandatory for faculty)
    const title = titleInput?.value.trim() || 'Untitled Criterion';
    const paramId = card.dataset.param;
    for (let lvl = 1; lvl <= 5; lvl++) {
      const textarea = card.querySelector(`.scale-desc-${lvl}`);
      if (!textarea || !textarea.value.trim()) {
        if (!missingScaleCriterion) {
          missingScaleCriterion = { card, title, lvl, paramId, textarea };
        }
        if (textarea) {
          textarea.classList.add('border-rose-500', 'ring-2', 'ring-rose-400', 'bg-rose-50/30');
        }
        const box = document.getElementById(`scale-box-${card.id}-${lvl}`);
        if (box) {
          box.classList.add('border-rose-400', 'bg-rose-50/20');
        }
      }
    }
  });

  if (hasIncompleteFields) {
    return {
      valid: false,
      message: 'Please provide a title and select at least one mapped outcome for every criterion in the Rubric Matrix.'
    };
  }

  if (missingScaleCriterion) {
    // Ensure scale grid is expanded
    const grid = document.getElementById(`scale-grid-${missingScaleCriterion.card.id}`);
    if (grid && grid.classList.contains('hidden')) {
      grid.classList.remove('hidden');
      const toggleText = document.getElementById(`scale-toggle-text-${missingScaleCriterion.card.id}`);
      const toggleIcon = document.getElementById(`scale-toggle-icon-${missingScaleCriterion.card.id}`);
      if (toggleText) toggleText.textContent = 'Hide Scale Descriptors';
      if (toggleIcon) toggleIcon.className = 'fa-solid fa-chevron-up text-[10px]';
    }
    missingScaleCriterion.textarea?.focus();
    missingScaleCriterion.textarea?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const pName = paramTitles[missingScaleCriterion.paramId] || missingScaleCriterion.paramId;
    return {
      valid: false,
      message: `Performance Indicators Mandatory:\n\nAll 5 levels (Level 1 to Level 5) must be filled by faculty for every criterion.\n\nMissing descriptor at Level ${missingScaleCriterion.lvl} for criterion: "${missingScaleCriterion.title}" in ${pName}.`
    };
  }

  const missing = selectedOutcomes.filter(code => !coveredSet.has(code));
  if (missing.length > 0) {
    return {
      valid: false,
      message: `Outcome Coverage Violation: All selected Program Outcomes and Program Specific Outcomes must be mapped in the rubrics across Synopsis, Progress I-III, and Report.\n\nMissing Mappings (${missing.length}):\n• ${missing.join(', ')}\n\nPlease add or update criteria to evaluate these outcomes.`
    };
  }

  return { valid: true };
}

// ==========================================
// FORM SUBMISSION & STORAGE
// ==========================================
function handleProjectFormSubmit(e) {
  e.preventDefault();

  const academicYear = document.getElementById('academic-year').value;
  const semester = document.getElementById('semester').value;
  const department = document.getElementById('department').value;
  const groupId = document.getElementById('project-group-id').value.trim();
  const projectTitle = document.getElementById('project-title').value.trim();
  const guideName = document.getElementById('guide-name').value.trim();
  const guideEmail = document.getElementById('guide-email').value.trim();
  const memberCount = parseInt(document.getElementById('member-count').value, 10);

  // Complex Engineering Problem Attributes
  const complexProblemRadio = document.querySelector('input[name="is_complex_problem"]:checked');
  if (!complexProblemRadio) {
    alert('Please indicate whether this project solves a Complex Engineering Problem (Yes / No).');
    const complexSection = document.getElementById('complex-problem-details-container');
    if (complexSection && complexSection.parentElement) {
      complexSection.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return false;
  }
  const isComplexProblem = complexProblemRadio.value;
  let problemDefinition = '';
  let mappedSDGs = [];
  let factorsConsidered = [];
  let projectTypes = [];

  if (isComplexProblem === 'Yes') {
    problemDefinition = (document.getElementById('complex-problem-definition')?.value || '').trim();
    if (!problemDefinition) {
      alert('Please enter the Problem Definition describing the complex engineering problem.');
      document.getElementById('complex-problem-definition')?.focus();
      return false;
    }

    mappedSDGs = Array.from(document.querySelectorAll('input[name="sdg_item"]:checked')).map(cb => cb.value);
    if (mappedSDGs.length === 0) {
      alert('Please select at least one UN Sustainable Development Goal (SDG) mapped to this project.');
      document.getElementById('sdg-checkbox-grid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }

    factorsConsidered = Array.from(document.querySelectorAll('input[name="factor_item"]:checked')).map(cb => cb.value);
    if (factorsConsidered.length === 0) {
      alert('Please select at least one Factor Considered in Project Formulation (Environment, Sustainability, Safety, Ethics, Cost).');
      return false;
    }

    projectTypes = Array.from(document.querySelectorAll('input[name="project_type_item"]:checked')).map(cb => cb.value);
    if (projectTypes.length === 0) {
      alert('Please select at least one Type of Project (Application, Product, Research, Review).');
      return false;
    }
  }

  const leaderName = document.getElementById('leader-name').value.trim();
  const leaderUrn = document.getElementById('leader-urn').value.trim();
  const leaderEmail = document.getElementById('leader-email').value.trim();
  const leaderMobile = document.getElementById('leader-mobile').value.trim();

  const teamMembers = [];
  for (let i = 1; i <= memberCount - 1; i++) {
    const nameEl = document.querySelector(`input[name="member_name_${i}"]`);
    const urnEl = document.querySelector(`input[name="member_urn_${i}"]`);
    const emailEl = document.querySelector(`input[name="member_email_${i}"]`);
    const mobileEl = document.querySelector(`input[name="member_mobile_${i}"]`);

    if (nameEl && urnEl && emailEl && mobileEl) {
      teamMembers.push({
        name: nameEl.value.trim(),
        urn: urnEl.value.trim().toUpperCase(),
        email: emailEl.value.trim(),
        mobile: mobileEl.value.trim()
      });
    }
  }

  const mappedPOs = Array.from(document.querySelectorAll('input[name="po_item"]:checked')).map(cb => cb.value);
  const mappedPSOs = Array.from(document.querySelectorAll('input[name="pso_item"]:checked')).map(cb => cb.value);

  const rubricValidation = validateRubricsCoverage();
  if (!rubricValidation.valid) {
    alert(rubricValidation.message);
    const alertBox = document.getElementById('rubric-validation-alert');
    if (alertBox) alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  }

  const rubricsData = {};
  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    rubricsData[paramId] = [];
    const container = document.getElementById(`criteria-container-${paramId}`);
    if (container) {
      const cards = container.querySelectorAll('.rubric-criteria-card');
      cards.forEach(card => {
        const title = card.querySelector('.rubric-title-input')?.value.trim() || '';
        const mappedOutcomes = Array.from(card.querySelectorAll('input[data-role="outcome-cb"]:checked')).map(cb => cb.value);
        const scale = {
          1: card.querySelector('.scale-desc-1')?.value || '',
          2: card.querySelector('.scale-desc-2')?.value || '',
          3: card.querySelector('.scale-desc-3')?.value || '',
          4: card.querySelector('.scale-desc-4')?.value || '',
          5: card.querySelector('.scale-desc-5')?.value || ''
        };
        rubricsData[paramId].push({
          id: card.id,
          title,
          mappedOutcomes,
          mappedOutcome: mappedOutcomes.join(', '),
          scale
        });
      });
    }
  });

  const projects = getStoredProjects();
  const existingIndex = projects.findIndex(p => p.id.toLowerCase() === groupId.toLowerCase());

  const newProject = {
    id: groupId,
    academicYear,
    semester,
    department,
    projectTitle,
    guideName,
    guideEmail,
    memberCount,
    isComplexProblem,
    problemDefinition,
    mappedSDGs,
    factorsConsidered,
    projectTypes,
    leader: {
      name: leaderName,
      urn: leaderUrn.toUpperCase(),
      email: leaderEmail,
      mobile: leaderMobile
    },
    teamMembers,
    mappedPOs,
    mappedPSOs,
    rubrics: rubricsData,
    submittedAt: new Date().toISOString()
  };

  if (existingIndex >= 0) {
    if (!confirm(`A project entry with ID "${groupId}" already exists. Do you want to update it?`)) {
      return false;
    }
    newProject.evaluationMarks = projects[existingIndex].evaluationMarks || null;
    projects[existingIndex] = newProject;
    showToast(`Project "${groupId}" updated successfully!`, 'success');
  } else {
    projects.unshift(newProject);
    showToast(`Project "${groupId}" registered successfully!`, 'success');
  }

  saveProjects(projects);

  const successNotice = document.getElementById('submission-success-banner');
  if (successNotice) {
    successNotice.classList.remove('hidden');
    document.getElementById('success-project-id').textContent = groupId;
    successNotice.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  resetProjectForm(false);
  return false;
}

function resetProjectForm(confirmUser = true) {
  if (confirmUser && !confirm('Are you sure you want to reset all fields in the registration form?')) {
    return;
  }
  document.getElementById('project-entry-form').reset();
  const complexContainer = document.getElementById('complex-problem-details-container');
  if (complexContainer) complexContainer.classList.add('hidden');
  updateSDGBadge();
  updateFactorsBadge();
  updateProjectTypesBadge();

  renderDynamicTeamFields(4);
  renderDepartmentPSOs('');
  initEmptyRubrics();
  handleOutcomeChange();
  showToast('Registration form has been reset.', 'info');
}

function loadSampleGuideForm() {
  document.getElementById('academic-year').value = '2026-27';
  document.getElementById('semester').value = 'Odd';
  document.getElementById('department').value = 'Computer Science and Engineering';
  renderDepartmentPSOs('Computer Science and Engineering');

  document.getElementById('project-group-id').value = 'PRJ-2026-CSE-' + Math.floor(100 + Math.random() * 900);
  document.getElementById('project-title').value = 'Privacy-Preserving Edge AI Analytics for Smart Micro-Grids';
  document.getElementById('guide-name').value = 'Dr. Rajesh Sharma';
  document.getElementById('guide-email').value = 'rsharma@adcet.in';
  document.getElementById('member-count').value = '4';

  renderDynamicTeamFields(4);

  document.getElementById('leader-name').value = 'Amit V. Patil';
  document.getElementById('leader-urn').value = '2023CS0142';
  document.getElementById('leader-email').value = 'amit.patil@adcet.in';
  document.getElementById('leader-mobile').value = '9876543210';

  setTimeout(() => {
    const m1Name = document.querySelector('input[name="member_name_1"]');
    const m1Urn = document.querySelector('input[name="member_urn_1"]');
    const m1Email = document.querySelector('input[name="member_email_1"]');
    const m1Mobile = document.querySelector('input[name="member_mobile_1"]');
    if (m1Name) m1Name.value = 'Rohan S. Mane';
    if (m1Urn) m1Urn.value = '2023CS0148';
    if (m1Email) m1Email.value = 'rohan.mane@adcet.in';
    if (m1Mobile) m1Mobile.value = '9876543211';

    const m2Name = document.querySelector('input[name="member_name_2"]');
    const m2Urn = document.querySelector('input[name="member_urn_2"]');
    const m2Email = document.querySelector('input[name="member_email_2"]');
    const m2Mobile = document.querySelector('input[name="member_mobile_2"]');
    if (m2Name) m2Name.value = 'Priya K. Deshmukh';
    if (m2Urn) m2Urn.value = '2023CS0155';
    if (m2Email) m2Email.value = 'priya.deshmukh@adcet.in';
    if (m2Mobile) m2Mobile.value = '9876543212';

    const m3Name = document.querySelector('input[name="member_name_3"]');
    const m3Urn = document.querySelector('input[name="member_urn_3"]');
    const m3Email = document.querySelector('input[name="member_email_3"]');
    const m3Mobile = document.querySelector('input[name="member_mobile_3"]');
    if (m3Name) m3Name.value = 'Sneha A. Kulkarni';
    if (m3Urn) m3Urn.value = '2023CS0160';
    if (m3Email) m3Email.value = 'sneha.kulkarni@adcet.in';
    if (m3Mobile) m3Mobile.value = '9876543213';
  }, 50);

  const demoPOs = ['PO1', 'PO2', 'PO3', 'PO5', 'PO8', 'PO9', 'PO10'];
  document.querySelectorAll('input[name="po_item"]').forEach(cb => {
    cb.checked = demoPOs.includes(cb.value);
  });
  document.querySelectorAll('input[name="pso_item"]').forEach(cb => {
    cb.checked = true;
  });
  handleOutcomeChange();

  initEmptyRubrics();
  addRubricCriteria('synopsis', {
    id: 'crit_syn_1',
    title: 'Smart Grid Problem Formulation, Mathematical Bounds & Scoping',
    mappedOutcome: 'PO1'
  });
  addRubricCriteria('synopsis', {
    id: 'crit_syn_2',
    title: 'Review of Research Literature & Edge AI Feasibility Analysis',
    mappedOutcome: 'PO2'
  });

  addRubricCriteria('progress1', {
    id: 'crit_p1_1',
    title: 'System Component Architecture, Edge Hardware & Safety Design',
    mappedOutcome: 'PO3'
  });
  addRubricCriteria('progress1', {
    id: 'crit_p1_2',
    title: 'Real-time Software Development Environment & Open-source Stack',
    mappedOutcome: 'PSO1'
  });

  addRubricCriteria('progress2', {
    id: 'crit_p2_1',
    title: 'Cloud, IoT & Machine Learning Edge Intelligence Deployment',
    mappedOutcome: 'PSO2'
  });
  addRubricCriteria('progress2', {
    id: 'crit_p2_2',
    title: 'Modern Tool Prediction, Simulation & Algorithmic Tooling',
    mappedOutcome: 'PO5'
  });

  addRubricCriteria('progress3', {
    id: 'crit_p3_1',
    title: 'Individual Contribution, Role Allocation & Team Collaboration',
    mappedOutcome: 'PO8'
  });
  addRubricCriteria('progress3', {
    id: 'crit_p3_2',
    title: 'Technical Presentation, Viva Demonstration & Oral Communication',
    mappedOutcome: 'PO9'
  });

  addRubricCriteria('report', {
    id: 'crit_rep_1',
    title: 'Project Scheduling, Budgeting & Milestone Management',
    mappedOutcome: 'PO10'
  });

  updateRubricCoverageTracker();
  showToast('Form pre-filled with demo project & fully compliant rubrics!', 'info');
}
