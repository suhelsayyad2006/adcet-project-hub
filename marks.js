/**
 * ADCETProject Hub - Student Marks Entry Engine
 * Handles Academic Year / Semester / Department filtering to populate Project IDs,
 * renders bitwise criteria rubric scoring for 5 parameters, single 25-mark Viva Voce,
 * and records student-wise evaluation marks in the institutional repository.
 */

// Currently active project for marks entry
let activeProject = null;
let activeStudents = [];

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  populateProjectDropdown();
});

// =========================================================================
// 1. FILTERING & PROJECT ID DROPDOWN POPULATION
// =========================================================================
function handleFilterChange() {
  populateProjectDropdown();
}

function populateProjectDropdown() {
  const filterYear = document.getElementById('marks-filter-year')?.value || '';
  const filterSem = document.getElementById('marks-filter-sem')?.value || '';
  const filterDept = document.getElementById('marks-filter-dept')?.value || '';
  const projectSelect = document.getElementById('marks-project-id');
  const countBadge = document.getElementById('available-projects-count');

  if (!projectSelect) return;

  const allProjects = getStoredProjects();
  const matching = allProjects.filter(p => {
    if (filterYear && p.academicYear !== filterYear) return false;
    if (filterSem && p.semester !== filterSem) return false;
    if (filterDept && p.department !== filterDept) return false;
    return true;
  });

  if (countBadge) {
    countBadge.textContent = `${matching.length} Project${matching.length !== 1 ? 's' : ''} Available`;
  }

  if (matching.length === 0) {
    projectSelect.innerHTML = `<option value="" disabled selected>-- No projects found for current selection --</option>`;
    hideMarksEntryContainer();
    return;
  }

  let optionsHtml = `<option value="" disabled selected>-- Select Registered Project ID (${matching.length}) --</option>`;
  matching.forEach(p => {
    const isEvaluated = !!(p.evaluationMarks && p.evaluationMarks.students);
    const statusIcon = isEvaluated ? '✓ [Marks Filled]' : '⏱ [Pending Marks]';
    optionsHtml += `
      <option value="${p.id}">
        ${p.id} • ${p.projectTitle.substring(0, 50)}${p.projectTitle.length > 50 ? '...' : ''} ${statusIcon}
      </option>
    `;
  });

  projectSelect.innerHTML = optionsHtml;

  // If previous active project is still in matching list, reselect it
  if (activeProject && matching.some(p => p.id === activeProject.id)) {
    projectSelect.value = activeProject.id;
    loadProjectForMarksEntry(activeProject.id);
  } else {
    hideMarksEntryContainer();
  }
}

function hideMarksEntryContainer() {
  activeProject = null;
  activeStudents = [];
  const container = document.getElementById('marks-entry-container');
  const prompt = document.getElementById('no-project-selected-prompt');
  if (container) container.classList.add('hidden');
  if (prompt) prompt.classList.remove('hidden');
}

// =========================================================================
// 2. LOAD PROJECT & BUILD BITWISE RUBRICS MARKSHEET
// =========================================================================
function handleProjectSelectChange(projectId) {
  if (!projectId) {
    hideMarksEntryContainer();
    return;
  }
  loadProjectForMarksEntry(projectId);
}

function loadProjectForMarksEntry(projectId) {
  const allProjects = getStoredProjects();
  const project = allProjects.find(p => p.id === projectId);
  if (!project) {
    hideMarksEntryContainer();
    return;
  }

  activeProject = project;

  // Build active students list (Leader first, then members)
  activeStudents = [];
  if (project.leader) {
    activeStudents.push({
      role: 'Group Leader',
      name: project.leader.name,
      urn: project.leader.urn,
      email: project.leader.email,
      mobile: project.leader.mobile,
      isLeader: true
    });
  }

  if (Array.isArray(project.teamMembers)) {
    project.teamMembers.forEach((m, idx) => {
      activeStudents.push({
        role: `Team Member #${idx + 2}`,
        name: m.name,
        urn: m.urn,
        email: m.email,
        mobile: m.mobile,
        isLeader: false
      });
    });
  }

  // Update Project Overview Card
  document.getElementById('overview-project-id').textContent = project.id;
  document.getElementById('overview-project-title').textContent = project.projectTitle || 'Untitled';
  document.getElementById('overview-guide-name').textContent = project.guideName || 'Unassigned';
  document.getElementById('overview-guide-email').textContent = project.guideEmail || '';
  document.getElementById('overview-department').textContent = project.department;
  document.getElementById('overview-term').textContent = `AY ${project.academicYear} • ${project.semester} Semester`;
  document.getElementById('overview-member-count').textContent = `${activeStudents.length} Students`;

  const statusBadge = document.getElementById('overview-evaluation-status');
  if (project.evaluationMarks && project.evaluationMarks.students) {
    statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs';
    statusBadge.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-600"></i> Marks Previously Submitted (Edit Enabled)`;
  } else {
    statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300 shadow-2xs';
    statusBadge.innerHTML = `<i class="fa-solid fa-clock text-amber-600"></i> Marks Not Yet Filled`;
  }

  // Render Student Chips
  const studentChips = document.getElementById('overview-students-chips');
  studentChips.innerHTML = activeStudents.map(s => `
    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${s.isLeader ? 'bg-indigo-50 text-indigo-900 border border-indigo-200' : 'bg-slate-100 text-slate-800 border border-slate-200'}">
      <i class="${s.isLeader ? 'fa-solid fa-crown text-amber-500' : 'fa-solid fa-user text-slate-400'} text-[10px]"></i>
      <strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.urn)})
    </span>
  `).join('');

  // Render Parameters and Bitwise Criteria
  renderParametersScoringMatrix(project);

  // Populate Paper Publication & Exhibition details
  const pubData = project.paperPublication || project.evaluationMarks?.paperPublication;
  const isPubYes = pubData && pubData.hasPublication === 'Yes';
  const pubYesRadio = document.getElementById('paper-pub-yes');
  const pubNoRadio = document.getElementById('paper-pub-no');
  if (pubYesRadio && pubNoRadio) {
    pubYesRadio.checked = isPubYes;
    pubNoRadio.checked = !isPubYes;
  }
  togglePaperPublicationFields(isPubYes);

  if (isPubYes) {
    const isConf = pubData.publicationType === 'Conference';
    const pubTypeJournal = document.getElementById('pub-type-journal');
    const pubTypeConference = document.getElementById('pub-type-conference');
    if (pubTypeJournal && pubTypeConference) {
      pubTypeJournal.checked = !isConf;
      pubTypeConference.checked = isConf;
    }

    const pubStatus = pubData.status || 'Accepted';
    const statusAccepted = document.getElementById('pub-status-accepted');
    const statusPresented = document.getElementById('pub-status-presented');
    const statusPublished = document.getElementById('pub-status-published');
    if (statusAccepted && statusPresented && statusPublished) {
      statusAccepted.checked = pubStatus === 'Accepted';
      statusPresented.checked = pubStatus === 'Presented';
      statusPublished.checked = pubStatus === 'Published';
    }
    toggleDoiField(pubStatus === 'Published');

    const paperTitleInput = document.getElementById('paper-title');
    const jcNameInput = document.getElementById('journal-conference-name');
    const doiInput = document.getElementById('paper-doi');
    if (paperTitleInput) paperTitleInput.value = pubData.paperTitle || '';
    if (jcNameInput) jcNameInput.value = pubData.journalConferenceName || '';
    if (doiInput) doiInput.value = pubData.doi || '';
  } else {
    const paperTitleInput = document.getElementById('paper-title');
    const jcNameInput = document.getElementById('journal-conference-name');
    const doiInput = document.getElementById('paper-doi');
    if (paperTitleInput) paperTitleInput.value = '';
    if (jcNameInput) jcNameInput.value = '';
    if (doiInput) doiInput.value = '';
    toggleDoiField(false);
  }

  const exhData = project.projectExhibition || project.evaluationMarks?.projectExhibition;
  const isExhYes = exhData && exhData.hasExhibition === 'Yes';
  const exhYesRadio = document.getElementById('exhibition-yes');
  const exhNoRadio = document.getElementById('exhibition-no');
  if (exhYesRadio && exhNoRadio) {
    exhYesRadio.checked = isExhYes;
    exhNoRadio.checked = !isExhYes;
  }
  toggleExhibitionFields(isExhYes);

  const contestDetailsInput = document.getElementById('contest-details');
  const contestAchievementsInput = document.getElementById('contest-achievements');
  if (isExhYes) {
    if (contestDetailsInput) contestDetailsInput.value = exhData.contestDetails || '';
    if (contestAchievementsInput) contestAchievementsInput.value = exhData.achievements || '';
  } else {
    if (contestDetailsInput) contestDetailsInput.value = '';
    if (contestAchievementsInput) contestAchievementsInput.value = '';
  }

  // Show container, hide prompt
  document.getElementById('marks-entry-container').classList.remove('hidden');
  document.getElementById('no-project-selected-prompt').classList.add('hidden');

  // Recalculate and update summary
  calculateAllMarks();
}

// =========================================================================
// TOGGLE HANDLERS FOR PAPER PUBLICATION & EXHIBITIONS
// =========================================================================
function togglePaperPublicationFields(isYes) {
  const fields = document.getElementById('paper-publication-fields');
  if (!fields) return;
  if (isYes) {
    fields.classList.remove('hidden');
    const pubStatus = document.querySelector('input[name="publication_status_radio"]:checked')?.value;
    toggleDoiField(pubStatus === 'Published');
  } else {
    fields.classList.add('hidden');
  }
}

function toggleDoiField(isPublished) {
  const doiContainer = document.getElementById('doi-container');
  if (!doiContainer) return;
  if (isPublished) {
    doiContainer.classList.remove('hidden');
  } else {
    doiContainer.classList.add('hidden');
  }
}

function toggleExhibitionFields(isYes) {
  const fields = document.getElementById('exhibition-fields');
  if (!fields) return;
  if (isYes) {
    fields.classList.remove('hidden');
  } else {
    fields.classList.add('hidden');
  }
}

// =========================================================================
// 3. RENDER SCORING MATRIX (5 RUBRIC PARAMS + VIVA VOCE)
// =========================================================================
function renderParametersScoringMatrix(project) {
  const container = document.getElementById('parameters-scoring-container');
  if (!container) return;

  const existingMarks = project.evaluationMarks?.students || {};

  const paramConfigs = [
    { id: 'synopsis', title: 'Synopsis Presentation', weightage: 10, num: 1 },
    { id: 'progress1', title: 'Progress Presentation - I', weightage: 10, num: 2 },
    { id: 'progress2', title: 'Progress Presentation - II', weightage: 15, num: 3 },
    { id: 'progress3', title: 'Progress Presentation - III', weightage: 15, num: 4 },
    { id: 'report', title: 'Project Work Report', weightage: 25, num: 5 }
  ];

  let html = '';

  paramConfigs.forEach(param => {
    const criteriaList = (project.rubrics && project.rubrics[param.id]) || [];

    html += `
      <div class="border border-slate-200 rounded-2xl p-5 sm:p-6 bg-white shadow-2xs space-y-4">
        
        <!-- Parameter Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-3">
            <span class="w-8 h-8 rounded-xl bg-sky-100 text-sky-800 font-bold flex items-center justify-center text-xs">P${param.num}</span>
            <div>
              <h4 class="font-extrabold text-slate-900 text-sm sm:text-base">${param.title}</h4>
              <p class="text-xs text-slate-500">Evaluated on a 5-point scale per criterion; converted to maximum ${param.weightage} marks</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold px-3 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200">
              Weightage: ${param.weightage} Marks
            </span>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
              ${criteriaList.length} Criteria Defined
            </span>
          </div>
        </div>
    `;

    if (criteriaList.length === 0) {
      html += `
        <div class="text-center py-6 text-xs text-slate-400 italic border border-dashed border-slate-200 rounded-xl">
          No criteria found for this parameter in project registration.
        </div>
      `;
    } else {
      // Loop over criteria in this parameter
      criteriaList.forEach((crit, critIdx) => {
        const outcomes = Array.isArray(crit.mappedOutcomes) && crit.mappedOutcomes.length > 0
          ? crit.mappedOutcomes
          : (crit.mappedOutcome ? String(crit.mappedOutcome).split(/[\s,+/]+/).filter(Boolean) : []);

        html += `
          <div class="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 space-y-3">
            
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-md bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-[11px]">#${critIdx + 1}</span>
                <h5 class="font-bold text-xs text-slate-800">${escapeHtml(crit.title)}</h5>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[11px] font-semibold text-slate-500">Mapped Outcomes:</span>
                ${outcomes.length > 0 ? outcomes.map(code => {
                  const isPso = code.startsWith('PSO');
                  return `<span class="text-xs font-bold px-2 py-0.5 rounded border ${isPso ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-indigo-100 text-indigo-900 border border-indigo-300'}">${escapeHtml(code)}</span>`;
                }).join('') : '<span class="text-xs text-slate-400">None</span>'}
              </div>
            </div>

            <!-- Bitwise Student Score Inputs -->
            <div class="overflow-x-auto pt-1">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="text-[11px] font-semibold text-slate-500 border-b border-slate-200">
                    <th class="pb-2 w-48">Student Details</th>
                    <th class="pb-2 text-center w-24">1 pt (Level 1)</th>
                    <th class="pb-2 text-center w-24">2 pts (Level 2)</th>
                    <th class="pb-2 text-center w-24">3 pts (Level 3)</th>
                    <th class="pb-2 text-center w-24">4 pts (Level 4)</th>
                    <th class="pb-2 text-center w-24">5 pts (Level 5)</th>
                    <th class="pb-2 text-right pr-2 w-28">Score (1-5)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200/60">
        `;

        activeStudents.forEach(student => {
          const studentSavedScore = existingMarks[student.urn]?.criteriaScores?.[crit.id] || '';

          html += `
            <tr class="hover:bg-white/80 transition">
              <td class="py-2.5">
                <div class="font-bold text-slate-800 text-xs">${escapeHtml(student.name)}</div>
                <div class="text-[11px] font-mono text-slate-500">${escapeHtml(student.urn)} ${student.isLeader ? '<span class="text-amber-600 font-bold ml-1">(Leader)</span>' : ''}</div>
              </td>
          `;

          // 5-Point Radio Options
          for (let pt = 1; pt <= 5; pt++) {
            const isChecked = String(studentSavedScore) === String(pt);
            html += `
              <td class="py-2.5 text-center">
                <label class="cursor-pointer inline-flex items-center justify-center p-1">
                  <input type="radio" 
                         name="score_${param.id}_${crit.id}_${student.urn}" 
                         value="${pt}" 
                         ${isChecked ? 'checked' : ''} 
                         onchange="onCriteriaScoreChange('${param.id}', '${crit.id}', '${student.urn}', ${pt})"
                         class="w-4 h-4 text-sky-600 border-slate-300 focus:ring-sky-500 cursor-pointer">
                </label>
              </td>
            `;
          }

          html += `
              <td class="py-2.5 text-right pr-2">
                <span id="score-display_${param.id}_${crit.id}_${student.urn}" class="font-bold font-mono text-xs px-2.5 py-1 rounded bg-white border border-slate-300 text-slate-800 inline-block w-16 text-center">
                  ${studentSavedScore ? `${studentSavedScore} / 5` : '-'}
                </span>
              </td>
            </tr>
          `;
        });

        html += `
                </tbody>
              </table>
            </div>

          </div>
        `;
      });

      // Parameter live summary bar
      html += `
        <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
          <div class="flex items-center gap-1 font-medium">
            <i class="fa-solid fa-calculator text-sky-600"></i>
            <span>Formula: <strong>(Total Criteria Scores / ${(criteriaList.length * 5)}) × ${param.weightage} Marks</strong></span>
          </div>
          <div class="flex items-center gap-3 font-semibold text-slate-800" id="param-summary-preview-${param.id}">
            <!-- Dynamically populated via calculateAllMarks() -->
          </div>
        </div>
      `;
    }

    html += `</div>`;
  });

  // VIVA VOCE SECTION (Direct 25 Marks)
  html += `
    <div class="border-2 border-indigo-200 bg-indigo-50/30 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-indigo-100">
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-xl bg-indigo-200 text-indigo-900 font-bold flex items-center justify-center text-xs">P6</span>
          <div>
            <h4 class="font-extrabold text-indigo-950 text-sm sm:text-base">Viva Voce Examination</h4>
            <p class="text-xs text-indigo-700">Direct Assessment: Enter individual oral defense marks directly out of 25 (No rubric required)</p>
          </div>
        </div>
        <span class="text-xs font-bold px-3 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-900 shadow-2xs">
          Direct Weightage: 25 Marks
        </span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  `;

  activeStudents.forEach(student => {
    const savedViva = existingMarks[student.urn]?.vivaVoce !== undefined ? existingMarks[student.urn].vivaVoce : '';
    html += `
      <div class="bg-white p-4 rounded-xl border border-indigo-200/80 shadow-2xs space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-bold text-xs text-indigo-950 truncate">${escapeHtml(student.name)}</span>
          ${student.isLeader ? '<span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">Leader</span>' : ''}
        </div>
        <div class="text-[11px] font-mono text-slate-500">${escapeHtml(student.urn)}</div>

        <div class="pt-1">
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">
            Viva Voce Marks (0 - 25) <span class="text-rose-500">*</span>
          </label>
          <div class="relative">
            <input type="number" 
                   id="viva_${student.urn}" 
                   min="0" 
                   max="25" 
                   step="0.5" 
                   value="${savedViva}" 
                   oninput="calculateAllMarks()" 
                   placeholder="0 - 25" 
                   required
                   class="w-full bg-slate-50 border border-slate-300 font-bold font-mono text-indigo-950 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none">
            <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">/ 25</span>
          </div>
        </div>
      </div>
    `;
  });

  html += `
      </div>
    </div>
  `;

  container.innerHTML = html;
}

// When a single radio button is clicked
function onCriteriaScoreChange(paramId, critId, urn, pt) {
  const display = document.getElementById(`score-display_${paramId}_${critId}_${urn}`);
  if (display) {
    display.textContent = `${pt} / 5`;
    display.className = 'font-bold font-mono text-xs px-2.5 py-1 rounded bg-sky-100 border border-sky-300 text-sky-900 inline-block w-16 text-center';
  }
  calculateAllMarks();
}

// =========================================================================
// 4. LIVE MARKS CALCULATION & SUMMARY TABLE
// =========================================================================
function calculateAllMarks() {
  if (!activeProject || activeStudents.length === 0) return;

  const paramConfigs = [
    { id: 'synopsis', weightage: 10 },
    { id: 'progress1', weightage: 10 },
    { id: 'progress2', weightage: 15 },
    { id: 'progress3', weightage: 15 },
    { id: 'report', weightage: 25 }
  ];

  const studentResults = {};

  activeStudents.forEach(student => {
    let studentGrandTotal = 0;
    const paramScores = {};
    const criteriaScores = {};

    paramConfigs.forEach(param => {
      const criteriaList = (activeProject.rubrics && activeProject.rubrics[param.id]) || [];
      const numCriteria = criteriaList.length;

      if (numCriteria === 0) {
        paramScores[param.id] = 0;
        return;
      }

      let totalCriteriaPts = 0;
      let criteriaScoredCount = 0;

      criteriaList.forEach(crit => {
        const checkedRadio = document.querySelector(`input[name="score_${param.id}_${crit.id}_${student.urn}"]:checked`);
        if (checkedRadio) {
          const val = parseFloat(checkedRadio.value);
          totalCriteriaPts += val;
          criteriaScores[crit.id] = val;
          criteriaScoredCount++;
        }
      });

      // Max possible rubric points = numCriteria * 5
      const maxPossiblePts = numCriteria * 5;
      const convertedMarks = (totalCriteriaPts / maxPossiblePts) * param.weightage;
      // Round to 1 decimal place
      const roundedMarks = Math.round(convertedMarks * 10) / 10;
      paramScores[param.id] = roundedMarks;
      studentGrandTotal += roundedMarks;
    });

    // Viva Voce
    const vivaInput = document.getElementById(`viva_${student.urn}`);
    const vivaVal = vivaInput && vivaInput.value !== '' ? parseFloat(vivaInput.value) : 0;
    studentGrandTotal += vivaVal;

    studentResults[student.urn] = {
      name: student.name,
      urn: student.urn,
      isLeader: student.isLeader,
      criteriaScores,
      parameterMarks: paramScores,
      vivaVoce: vivaVal,
      totalMarks: Math.round(studentGrandTotal * 10) / 10
    };
  });

  renderSummaryTable(studentResults);
}

function renderSummaryTable(results) {
  const tableBody = document.getElementById('summary-marks-table-body');
  if (!tableBody) return;

  tableBody.innerHTML = activeStudents.map(student => {
    const res = results[student.urn];
    if (!res) return '';

    const syn = res.parameterMarks.synopsis || 0;
    const p1 = res.parameterMarks.progress1 || 0;
    const p2 = res.parameterMarks.progress2 || 0;
    const p3 = res.parameterMarks.progress3 || 0;
    const rep = res.parameterMarks.report || 0;
    const viva = res.vivaVoce || 0;
    const total = res.totalMarks || 0;

    let performanceClass = 'bg-slate-100 text-slate-700';
    let performanceLabel = 'Under Review';
    if (total >= 75) {
      performanceClass = 'bg-emerald-100 text-emerald-800 border border-emerald-300';
      performanceLabel = 'Distinction (≥75%)';
    } else if (total >= 60) {
      performanceClass = 'bg-sky-100 text-sky-800 border border-sky-300';
      performanceLabel = 'First Class (≥60%)';
    } else if (total >= 40) {
      performanceClass = 'bg-amber-100 text-amber-800 border border-amber-300';
      performanceLabel = 'Pass (≥40%)';
    } else if (total > 0) {
      performanceClass = 'bg-rose-100 text-rose-800 border border-rose-300';
      performanceLabel = 'Needs Improvement';
    }

    return `
      <tr class="hover:bg-slate-50 transition border-b border-slate-100">
        <td class="py-3 px-3">
          <div class="font-bold text-slate-900">${escapeHtml(student.name)}</div>
          <div class="text-[11px] font-mono text-slate-500">${escapeHtml(student.urn)} ${student.isLeader ? '<span class="text-amber-600 font-bold ml-1">(Leader)</span>' : ''}</div>
        </td>
        <td class="py-3 px-2 text-center font-mono font-semibold text-slate-800">${syn} <span class="text-slate-400 text-[10px]">/10</span></td>
        <td class="py-3 px-2 text-center font-mono font-semibold text-slate-800">${p1} <span class="text-slate-400 text-[10px]">/10</span></td>
        <td class="py-3 px-2 text-center font-mono font-semibold text-slate-800">${p2} <span class="text-slate-400 text-[10px]">/15</span></td>
        <td class="py-3 px-2 text-center font-mono font-semibold text-slate-800">${p3} <span class="text-slate-400 text-[10px]">/15</span></td>
        <td class="py-3 px-2 text-center font-mono font-semibold text-slate-800">${rep} <span class="text-slate-400 text-[10px]">/25</span></td>
        <td class="py-3 px-2 text-center font-mono font-bold text-indigo-900 bg-indigo-50/40">${viva} <span class="text-slate-400 text-[10px]">/25</span></td>
        <td class="py-3 px-3 text-center">
          <span class="font-extrabold text-sm font-mono text-slate-900">${total}</span>
          <span class="text-slate-400 text-[11px]"> / 100</span>
        </td>
        <td class="py-3 px-3 text-right">
          <span class="inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ${performanceClass}">
            ${performanceLabel}
          </span>
        </td>
      </tr>
    `;
  }).join('');
}

// =========================================================================
// 5. SAVE & SUBMIT MARKS TO LOCALSTORAGE
// =========================================================================
function handleSaveMarksSubmit(e) {
  if (e) e.preventDefault();

  if (!activeProject) {
    showToast('Please select a Project ID first.', 'warning');
    return false;
  }

  const paramConfigs = [
    { id: 'synopsis', weightage: 10, title: 'Synopsis Presentation' },
    { id: 'progress1', weightage: 10, title: 'Progress Presentation - I' },
    { id: 'progress2', weightage: 15, title: 'Progress Presentation - II' },
    { id: 'progress3', weightage: 15, title: 'Progress Presentation - III' },
    { id: 'report', weightage: 25, title: 'Project Work Report' }
  ];

  const studentsData = {};
  let missingField = null;

  for (const student of activeStudents) {
    let studentGrandTotal = 0;
    const paramScores = {};
    const criteriaScores = {};

    for (const param of paramConfigs) {
      const criteriaList = (activeProject.rubrics && activeProject.rubrics[param.id]) || [];
      let paramCriteriaSum = 0;

      for (let cIdx = 0; cIdx < criteriaList.length; cIdx++) {
        const crit = criteriaList[cIdx];
        const checkedRadio = document.querySelector(`input[name="score_${param.id}_${crit.id}_${student.urn}"]:checked`);
        if (!checkedRadio) {
          missingField = `${student.name} (${student.urn}) is missing score for [${param.title}] Criterion #${cIdx + 1}: "${crit.title}".`;
          break;
        }
        const val = parseFloat(checkedRadio.value);
        paramCriteriaSum += val;
        criteriaScores[crit.id] = val;
      }

      if (missingField) break;

      const maxPossiblePts = criteriaList.length * 5;
      const converted = maxPossiblePts > 0 ? (paramCriteriaSum / maxPossiblePts) * param.weightage : 0;
      const rounded = Math.round(converted * 10) / 10;
      paramScores[param.id] = rounded;
      studentGrandTotal += rounded;
    }

    if (missingField) break;

    // Check Viva Voce
    const vivaInput = document.getElementById(`viva_${student.urn}`);
    if (!vivaInput || vivaInput.value === '' || isNaN(parseFloat(vivaInput.value))) {
      missingField = `${student.name} (${student.urn}) is missing Viva Voce marks (0 to 25).`;
      break;
    }
    const vivaVal = parseFloat(vivaInput.value);
    if (vivaVal < 0 || vivaVal > 25) {
      missingField = `Viva Voce marks for ${student.name} must be between 0 and 25.`;
      break;
    }
    studentGrandTotal += vivaVal;

    studentsData[student.urn] = {
      name: student.name,
      urn: student.urn,
      isLeader: student.isLeader,
      criteriaScores,
      parameterMarks: paramScores,
      vivaVoce: vivaVal,
      totalMarks: Math.round(studentGrandTotal * 10) / 10
    };
  }

  if (missingField) {
    alert(`Please complete all marks before submitting:\n\n• ${missingField}`);
    return false;
  }

  // Validate Paper Publication if Yes
  const hasPub = document.querySelector('input[name="paper_publication_radio"]:checked')?.value === 'Yes';
  let paperPublication = { hasPublication: 'No' };
  if (hasPub) {
    const pubType = document.querySelector('input[name="publication_type_radio"]:checked')?.value || 'Journal';
    const pubStatus = document.querySelector('input[name="publication_status_radio"]:checked')?.value || 'Accepted';
    const pTitle = document.getElementById('paper-title')?.value.trim() || '';
    const jcName = document.getElementById('journal-conference-name')?.value.trim() || '';
    const pDoi = document.getElementById('paper-doi')?.value.trim() || '';

    if (!pTitle) {
      alert('Paper Publication Details Incomplete:\n\nPlease enter the Paper Title.');
      document.getElementById('paper-title')?.focus();
      return false;
    }
    if (!jcName) {
      alert('Paper Publication Details Incomplete:\n\nPlease enter the Conference / Journal Name.');
      document.getElementById('journal-conference-name')?.focus();
      return false;
    }
    if (pubStatus === 'Published' && !pDoi) {
      alert('Paper Publication Details Incomplete:\n\nSince the publication status is "Published", please enter the DOI or publisher publication URL.');
      document.getElementById('paper-doi')?.focus();
      return false;
    }

    paperPublication = {
      hasPublication: 'Yes',
      publicationType: pubType,
      paperTitle: pTitle,
      journalConferenceName: jcName,
      status: pubStatus,
      doi: pDoi
    };
  }

  // Validate Project Exhibition if Yes
  const hasExh = document.querySelector('input[name="exhibition_radio"]:checked')?.value === 'Yes';
  let projectExhibition = { hasExhibition: 'No' };
  if (hasExh) {
    const cDetails = document.getElementById('contest-details')?.value.trim() || '';
    const cAchievements = document.getElementById('contest-achievements')?.value.trim() || '';

    if (!cDetails) {
      alert('Project Exhibition / Hackathon Details Incomplete:\n\nPlease enter the Details of Contest / Event / Hackathon Name.');
      document.getElementById('contest-details')?.focus();
      return false;
    }

    projectExhibition = {
      hasExhibition: 'Yes',
      contestDetails: cDetails,
      achievements: cAchievements
    };
  }

  // Update Project in Storage
  const allProjects = getStoredProjects();
  const projIndex = allProjects.findIndex(p => p.id === activeProject.id);

  if (projIndex === 0 || projIndex > 0) {
    allProjects[projIndex].paperPublication = paperPublication;
    allProjects[projIndex].projectExhibition = projectExhibition;
    allProjects[projIndex].evaluationMarks = {
      evaluatedAt: new Date().toISOString(),
      evaluatedBy: activeProject.guideName,
      students: studentsData,
      paperPublication,
      projectExhibition
    };
    saveProjects(allProjects);
    activeProject = allProjects[projIndex];
  } else {
    showToast('Failed to find project record in database.', 'warning');
    return false;
  }

  // Refresh status badge & summary
  const statusBadge = document.getElementById('overview-evaluation-status');
  if (statusBadge) {
    statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs';
    statusBadge.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-600"></i> Marks Successfully Saved & Submitted!`;
  }

  showToast(`Evaluation marks & publication/exhibition details for "${activeProject.id}" saved successfully!`, 'success');
  populateProjectDropdown();

  // Scroll to summary
  document.getElementById('marks-summary-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return false;
}

// Quick fill baseline scores for demonstration
function autoFillDemoScores() {
  if (!activeProject || activeStudents.length === 0) return;

  const paramConfigs = ['synopsis', 'progress1', 'progress2', 'progress3', 'report'];

  activeStudents.forEach((student, sIdx) => {
    paramConfigs.forEach(paramId => {
      const criteriaList = (activeProject.rubrics && activeProject.rubrics[paramId]) || [];
      criteriaList.forEach((crit, cIdx) => {
        // Vary between 4 and 5
        const pt = ((sIdx + cIdx) % 2 === 0) ? 5 : 4;
        const radio = document.querySelector(`input[name="score_${paramId}_${crit.id}_${student.urn}"][value="${pt}"]`);
        if (radio) {
          radio.checked = true;
          onCriteriaScoreChange(paramId, crit.id, student.urn, pt);
        }
      });
    });

    const vivaInput = document.getElementById(`viva_${student.urn}`);
    if (vivaInput) {
      vivaInput.value = 22 + (sIdx % 3);
    }
  });

  // Auto-fill demonstration publication & exhibition
  const pubYesRadio = document.getElementById('paper-pub-yes');
  if (pubYesRadio) {
    pubYesRadio.checked = true;
    togglePaperPublicationFields(true);
    const pubConf = document.getElementById('pub-type-conference');
    if (pubConf) pubConf.checked = true;
    const pubStatusPub = document.getElementById('pub-status-published');
    if (pubStatusPub) pubStatusPub.checked = true;
    toggleDoiField(true);
    const paperTitleInput = document.getElementById('paper-title');
    const jcNameInput = document.getElementById('journal-conference-name');
    const doiInput = document.getElementById('paper-doi');
    if (paperTitleInput) paperTitleInput.value = `Applied Intelligent Architecture for ${activeProject.projectTitle || 'Capstone Project'}`;
    if (jcNameInput) jcNameInput.value = 'IEEE International Conference on Advanced Computing & Intelligent Systems (ICACIS 2026)';
    if (doiInput) doiInput.value = '10.1109/ICACIS.2026.1049281';
  }

  const exhYesRadio = document.getElementById('exhibition-yes');
  if (exhYesRadio) {
    exhYesRadio.checked = true;
    toggleExhibitionFields(true);
    const contestDetailsInput = document.getElementById('contest-details');
    const contestAchievementsInput = document.getElementById('contest-achievements');
    if (contestDetailsInput) contestDetailsInput.value = 'Smart India Hackathon (SIH 2026) & ADCET National Level Project Expo';
    if (contestAchievementsInput) contestAchievementsInput.value = 'First Prize (Winner) with ₹50,000 Cash Award & Best Innovation Trophy';
  }

  calculateAllMarks();
  showToast('Demonstration scores & publication/exhibition data populated!', 'info');
}
