/**
 * ADCETProject Hub - Project Registration & Admin Management System
 * Includes:
 * 1. Universal PO 1-11 and Department-specific PSO 1-2 mapping.
 * 2. Rubric Matrix (100 Marks Scheme):
 *    - Synopsis Presentation (10 Marks, Min 1 Criterion)
 *    - Progress Presentation - I (10 Marks, Min 1 Criterion)
 *    - Progress Presentation - II (15 Marks, Min 1 Criterion)
 *    - Progress Presentation - III (15 Marks, Min 1 Criterion)
 *    - Project Work Report (25 Marks, Min 1 Criterion)
 *    - Viva Voce Examination (25 Marks, Direct Evaluation / No Rubric)
 * 3. 5-point scale Performance Indicators per criteria.
 * 4. Strict OBE Compliance & Minimum 1 Criteria per Parameter Validation.
 * 5. Admin Dashboard with Rubrics inspection, filtering & CSV export.
 * 6. PDF Report Generator by Academic Year, Semester, Department with
 *    Checkbox-style PO/PSO matrix and PO/PSO-wise Project Mapping Analysis.
 */

// =========================================================================
// 1. PO DEFINITIONS (Universal across all Engineering Departments)
// =========================================================================
const PO_DEFINITIONS = [
  {
    code: 'PO1',
    title: 'Engineering Knowledge',
    desc: 'Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.'
  },
  {
    code: 'PO2',
    title: 'Problem Analysis',
    desc: 'Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences.'
  },
  {
    code: 'PO3',
    title: 'Design/development of Solutions',
    desc: 'Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations.'
  },
  {
    code: 'PO4',
    title: 'Conduct Investigations of Complex Problems',
    desc: 'Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions.'
  },
  {
    code: 'PO5',
    title: 'Modern Tool Usage',
    desc: 'Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of the limitations.'
  },
  {
    code: 'PO6',
    title: 'The Engineer and The World',
    desc: 'Analyze and evaluate societal and environmental aspects while solving complex engineering problems for its impact on sustainability with reference to economy, health, safety, legal framework, culture and environment responsibilities relevant to the professional engineering practice.'
  },
  {
    code: 'PO7',
    title: 'Ethics',
    desc: 'Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.'
  },
  {
    code: 'PO8',
    title: 'Individual and Team Work',
    desc: 'Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.'
  },
  {
    code: 'PO9',
    title: 'Communication',
    desc: 'Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.'
  },
  {
    code: 'PO10',
    title: 'Project Management and Finance',
    desc: 'Demonstrate knowledge and understanding of the engineering and management principles and apply these to ones own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.'
  },
  {
    code: 'PO11',
    title: 'Life-long Learning',
    desc: 'Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change.'
  }
];

// =========================================================================
// 2. DEPARTMENT-SPECIFIC PSO DEFINITIONS (Exact Statements per Department)
// =========================================================================
const DEPARTMENT_PSO_DEFINITIONS = {
  'Computer Science and Engineering': [
    {
      code: 'PSO1',
      title: 'Software Engineering Practices & Lifecycle',
      desc: 'An ability to adapt to latest trends in software engineering practices and strategies in real-time software development lifecycle using open-source programming environment or commercial environment.'
    },
    {
      code: 'PSO2',
      title: 'Contemporary Trends in Data, ML, IoT & Cloud',
      desc: 'An ability to get acquainted with contemporary trends in industrial / research areas and thereby provide solutions to real life problems, by specifically using knowledge and skills in the areas of Data Analytics, Machine Learning, Internet of Things, Cloud Computing and Security.'
    }
  ],
  'Mechanical Engineering': [
    {
      code: 'PSO1',
      title: 'Industrial Problem Solving',
      desc: 'Ability to identify and solve local industrial problems using mechanical engineering tools.'
    },
    {
      code: 'PSO2',
      title: 'Product & Process Design Analysis',
      desc: 'Apply mechanical engineering knowledge to design and analyze products and processes.'
    }
  ],
  'Electrical Engineering': [
    {
      code: 'PSO1',
      title: 'Modeling, Simulation & Validation of Systems',
      desc: 'Able to model, simulate, analyze and validate the performance of Electrical and Electronic Systems, Control Systems, Power Systems and Power Electronic Systems.'
    },
    {
      code: 'PSO2',
      title: 'Sustainable Ethical Hardware & Software Solutions',
      desc: 'Able to identify problems in the diversified areas of Electrical Engineering and determine the ethical solutions in terms of hardware and software to achieve the sustainable development goals.'
    }
  ],
  'Civil Engineering': [
    {
      code: 'PSO1',
      title: 'Contemporary Trends in Structural Monitoring, GIS & Construction',
      desc: 'An ability to get acquainted with the contemporary trends in civil engineering and thereby demonstrate proficiency in the fields of structural health monitoring, Remotes Sensing, GIS and GPS, Construction technology, and management.'
    },
    {
      code: 'PSO2',
      title: 'Professional Practice & Stakeholder Procurement',
      desc: 'Understand and provide solutions to issues faced during professional practice such as the procurement and interaction with stakeholders during the construction phase of the work.'
    }
  ],
  'Aeronautical Engineering': [
    {
      code: 'PSO1',
      title: 'Aeronautical Mobility & Product Lifecycle',
      desc: 'Apply the knowledge of aeronautical engineering in the Design and Development, Operating, Maintaining and overhauling of the products enhancing the mobility in the society.'
    },
    {
      code: 'PSO2',
      title: 'Aviation Frameworks & Subsystems Innovation',
      desc: 'Develop aeronautical and aviation frameworks, and subsystems to overcome the challenges faced by the aviation industry through innovative solutions leading to employability and entrepreneurial development.'
    }
  ],
  'Food Technology': [
    {
      code: 'PSO1',
      title: 'Food Material Analysis & Nutritional Value',
      desc: 'Apply the knowledge of Food Technology in analyzing the food material/product for its nutritional values and making it more convenient for the community.'
    },
    {
      code: 'PSO2',
      title: 'Food Product Design & Entrepreneurial Tech',
      desc: 'Design and Develop a new food product as per customer or industry requirements by incorporation of the new technologies that aid to entrepreneurship.'
    }
  ],
  'Artificial Intelligence and Data Science': [
    {
      code: 'PSO1',
      title: 'Multidisciplinary Problem Solving with AI & DS',
      desc: 'Practically Applying the skills & knowledge acquired to various Inter/Multi/Trans disciplinary problem areas.'
    },
    {
      code: 'PSO2',
      title: 'Leadership & Industry Employability in AI',
      desc: 'Enrich Leading abilities in the field of Artificial Intelligence and Data Science to qualify for employability.'
    }
  ],
  'Computer Science and Engineering (IOTCSBT)': [
    {
      code: 'PSO1',
      title: 'Emerging Tech: IoT, Cyber Security & Blockchain',
      desc: 'The ability to adapt to the most recent developments in emerging fields like Internet of Things, Cyber Security and Blockchain technologies for developing real time applications.'
    },
    {
      code: 'PSO2',
      title: 'Real-world Analytics, ML, Cloud & Security',
      desc: 'The ability to get acquainted with current developments in research and industry and, as a result, solve problems in the real worlds by applying expertise in fields like as data analytics, machine learning , cloud computing, and security.'
    }
  ],
  'Robotics and Artificial Intelligence': [
    {
      code: 'PSO1',
      title: 'Intelligent Autonomous Systems Design',
      desc: 'Apply knowledge of Robotics, Artificial Intelligence, and Machine Learning to design and develop intelligent, autonomous systems for industrial and societal applications.'
    },
    {
      code: 'PSO2',
      title: 'Hardware-Software Integrated Solutions',
      desc: 'Integrate hardware and software tools to innovate, analyze, and solve real-world problems in Robotics and AI with ethical and sustainable practices.'
    }
  ],
  'Electronics and Telecommunication Engineering': [
    {
      code: 'PSO1',
      title: 'Core Telecommunication & Systems (PSO 1)',
      desc: 'ABC'
    },
    {
      code: 'PSO2',
      title: 'Signal Processing & Advanced Circuits (PSO 2)',
      desc: 'XYZ'
    }
  ]
};

// Evaluation Parameters Definition
const ISE_PARAMETERS = [
  { id: 'synopsis', name: 'Synopsis Presentation', marks: 10, hasRubric: true },
  { id: 'progress1', name: 'Progress Presentation - I', marks: 10, hasRubric: true },
  { id: 'progress2', name: 'Progress Presentation - II', marks: 15, hasRubric: true },
  { id: 'progress3', name: 'Progress Presentation - III', marks: 15, hasRubric: true },
  { id: 'report', name: 'Project Work Report', marks: 25, hasRubric: true },
  { id: 'vivavoce', name: 'Viva Voce Examination', marks: 25, hasRubric: false }
];

// Helper: Normalize department name and retrieve its PSOs
function getPSODefinitionsForDepartment(deptName) {
  if (!deptName) return null;
  const trimmed = deptName.trim();
  if (DEPARTMENT_PSO_DEFINITIONS[trimmed]) {
    return DEPARTMENT_PSO_DEFINITIONS[trimmed];
  }
  const cleanKey = trimmed.toLowerCase().replace(/[\s\(\)\-_]/g, '');
  for (const [key, val] of Object.entries(DEPARTMENT_PSO_DEFINITIONS)) {
    if (key.toLowerCase().replace(/[\s\(\)\-_]/g, '') === cleanKey) {
      return val;
    }
  }
  return null;
}

// LocalStorage key
const STORAGE_KEY = 'edu_project_hub_records_v1';

// Pre-populated sample projects across diverse departments for rich testing & reporting
const INITIAL_SAMPLE_PROJECTS = [
  {
    id: 'AIDS-2026-GRP15',
    academicYear: '2026-27',
    semester: 'Odd',
    department: 'Artificial Intelligence and Data Science',
    projectTitle: 'Edge-AI Autonomous Crop Health Assessment with Spectral Imaging',
    guideName: 'Dr. Meera S. Kulkarni',
    guideEmail: 'mkulkarni@adcet.in',
    memberCount: 3,
    leader: {
      name: 'Kunal P. Shinde',
      urn: '2024AD0102',
      email: 'kunal.shinde@adcet.in',
      mobile: '9823456712'
    },
    teamMembers: [
      { name: 'Riya A. Thorat', urn: '2024AD0115', email: 'riya.thorat@adcet.in', mobile: '9823456713' },
      { name: 'Devendra N. Salunkhe', urn: '2024AD0122', email: 'devendra.salunkhe@adcet.in', mobile: '9823456714' }
    ],
    mappedPOs: ['PO1', 'PO2', 'PO3', 'PO5', 'PO8', 'PO9', 'PO10'],
    mappedPSOs: ['PSO1', 'PSO2'],
    rubrics: {
      synopsis: [
        { id: 'c1', title: 'Problem Definition and Literature Review of Agricultural Imaging', mappedOutcome: 'PO1', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } },
        { id: 'c2', title: 'Feasibility Analysis & Multidisciplinary Edge-AI Formulation', mappedOutcome: 'PSO1', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }
      ],
      progress1: [
        { id: 'c3', title: 'Mathematical Modeling and Spectral Feature Extraction', mappedOutcome: 'PO2', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } },
        { id: 'c4', title: 'Hardware-Software Architecture & Employability Strategy', mappedOutcome: 'PSO2', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }
      ],
      progress2: [
        { id: 'c5', title: 'Design & Implementation of Edge-AI Lightweight Model', mappedOutcome: 'PO3', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } },
        { id: 'c6', title: 'Modern AI Tools & Frameworks Utilization (PyTorch, TensorRT)', mappedOutcome: 'PO5', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }
      ],
      progress3: [
        { id: 'c7', title: 'Individual Contribution, Role Allocation & Team Collaboration', mappedOutcome: 'PO8', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } },
        { id: 'c8', title: 'Technical Presentation, Viva Demonstration & Oral Communication', mappedOutcome: 'PO9', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }
      ],
      report: [
        { id: 'c9', title: 'Project Scheduling, Budgeting & Milestone Management', mappedOutcome: 'PO10', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }
      ]
    },
    submittedAt: '2026-10-18T11:45:00.000Z'
  },
  {
    id: 'CSE-2026-GRP01',
    academicYear: '2026-27',
    semester: 'Odd',
    department: 'Computer Science and Engineering',
    projectTitle: 'AI-Driven Predictive Diagnostics for Rural Healthcare Centers',
    guideName: 'Dr. Rajesh M. Sharma',
    guideEmail: 'rsharma@adcet.in',
    memberCount: 4,
    leader: {
      name: 'Aditya S. Patil',
      urn: '2023CS0142',
      email: 'aditya.patil@adcet.in',
      mobile: '9822014589'
    },
    teamMembers: [
      { name: 'Neha V. Deshmukh', urn: '2023CS0155', email: 'neha.deshmukh@adcet.in', mobile: '9822154789' },
      { name: 'Rohan K. Joshi', urn: '2023CS0168', email: 'rohan.joshi@adcet.in', mobile: '9765412356' },
      { name: 'Pooja R. Kulkarni', urn: '2023CS0180', email: 'pooja.kulkarni@adcet.in', mobile: '9423156890' }
    ],
    mappedPOs: ['PO1', 'PO2', 'PO3', 'PO5', 'PO6', 'PO8', 'PO9', 'PO10', 'PO11'],
    mappedPSOs: ['PSO1', 'PSO2'],
    rubrics: {
      synopsis: [{ id: 'cs1', title: 'Healthcare Problem Formulation & Literature', mappedOutcome: 'PO1', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress1: [{ id: 'cs2', title: 'Software Engineering Architecture & Lifecycle', mappedOutcome: 'PSO1', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress2: [{ id: 'cs3', title: 'Contemporary Cloud & ML Pipeline Integration', mappedOutcome: 'PSO2', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress3: [{ id: 'cs4', title: 'Multidisciplinary Team Collaboration & Ethics', mappedOutcome: 'PO8', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      report: [{ id: 'cs5', title: 'Project Management & Continuous Learning', mappedOutcome: 'PO10', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }]
    },
    submittedAt: '2026-08-14T10:30:00.000Z'
  },
  {
    id: 'MECH-2026-GRP12',
    academicYear: '2026-27',
    semester: 'Odd',
    department: 'Mechanical Engineering',
    projectTitle: 'Design and Finite Element Analysis of Biomimetic Prosthetic Ankle',
    guideName: 'Dr. Vivek S. Kadam',
    guideEmail: 'vkadam@adcet.in',
    memberCount: 4,
    leader: {
      name: 'Prathamesh D. More',
      urn: '2023ME0087',
      email: 'prathamesh.more@adcet.in',
      mobile: '9422019845'
    },
    teamMembers: [
      { name: 'Sanket P. Chavan', urn: '2023ME0092', email: 'sanket.chavan@adcet.in', mobile: '9552147896' },
      { name: 'Harshwardhan S. Patil', urn: '2023ME0104', email: 'harsh.patil@adcet.in', mobile: '9822365412' },
      { name: 'Nikhil C. Bhosale', urn: '2023ME0115', email: 'nikhil.bhosale@adcet.in', mobile: '9764512398' }
    ],
    mappedPOs: ['PO1', 'PO2', 'PO3', 'PO4', 'PO5', 'PO6', 'PO7', 'PO8', 'PO10'],
    mappedPSOs: ['PSO1', 'PSO2'],
    rubrics: {
      synopsis: [{ id: 'm1', title: 'Biomechanics Problem Scoping & Analysis', mappedOutcome: 'PO2', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress1: [{ id: 'm2', title: 'Industrial Problem Solving with CAD Tools', mappedOutcome: 'PSO1', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress2: [{ id: 'm3', title: 'FEA Stress Simulation & Structural Design', mappedOutcome: 'PO3', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress3: [{ id: 'm4', title: 'Product & Process Design Validation', mappedOutcome: 'PSO2', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      report: [{ id: 'm5', title: 'Technical Documentation & Safety Impact', mappedOutcome: 'PO6', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }]
    },
    submittedAt: '2026-11-04T09:20:00.000Z'
  },
  {
    id: 'RAI-2027-GRP04',
    academicYear: '2027-28',
    semester: 'Even',
    department: 'Robotics and Artificial Intelligence',
    projectTitle: 'Autonomous Precision Weed Eradication Rover with Laser Targeting',
    guideName: 'Prof. Anjali D. Verma',
    guideEmail: 'averma@adcet.in',
    memberCount: 3,
    leader: {
      name: 'Sameer A. Shaikh',
      urn: '2023RA0018',
      email: 'sameer.shaikh@adcet.in',
      mobile: '9923456781'
    },
    teamMembers: [
      { name: 'Gaurav B. Mane', urn: '2023RA0024', email: 'gaurav.mane@adcet.in', mobile: '9860123456' },
      { name: 'Tanvi M. Shinde', urn: '2023RA0031', email: 'tanvi.shinde@adcet.in', mobile: '9763214589' }
    ],
    mappedPOs: ['PO1', 'PO2', 'PO3', 'PO4', 'PO5', 'PO6', 'PO8', 'PO10'],
    mappedPSOs: ['PSO1', 'PSO2'],
    rubrics: {
      synopsis: [{ id: 'r1', title: 'Rover System Problem Scoping & Navigation Plan', mappedOutcome: 'PO1', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress1: [{ id: 'r2', title: 'Intelligent Autonomous Systems Design', mappedOutcome: 'PSO1', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress2: [{ id: 'r3', title: 'Hardware-Software Integrated Laser Tooling', mappedOutcome: 'PSO2', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      progress3: [{ id: 'r4', title: 'Field Navigation Trials & Experimental Design', mappedOutcome: 'PO4', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }],
      report: [{ id: 'r5', title: 'Comprehensive Report, Ethics & Budget Governance', mappedOutcome: 'PO10', scale: { 1: 'Poor', 2: 'Developing', 3: 'Satisfactory', 4: 'Good', 5: 'Excellent' } }]
    },
    submittedAt: '2027-02-10T14:15:00.000Z'
  }
];

// Active Delete Tracker
let currentDeleteTargetId = null;

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  initPOGrid();
  renderDepartmentPSOs('');
  renderDynamicTeamFields(4);
  initEmptyRubrics();
  updateBadgeCounts();
  applyFiltersAndRenderTable();
});

// Storage helpers
function getStoredProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to parse projects from localStorage:', err);
    return [];
  }
}

function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  updateBadgeCounts();
}

function initStorage() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing || JSON.parse(existing).length === 0) {
    saveProjects(INITIAL_SAMPLE_PROJECTS);
  }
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

// ==========================================
// TAB SWITCHING (FORM vs DASHBOARD)
// ==========================================
function switchTab(target) {
  const formView = document.getElementById('form-view');
  const dashboardView = document.getElementById('dashboard-view');
  const navFormBtn = document.getElementById('nav-form-btn');
  const navDashboardBtn = document.getElementById('nav-dashboard-btn');

  if (target === 'form') {
    formView.classList.remove('hidden');
    dashboardView.classList.add('hidden');

    navFormBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 bg-sky-600 text-white shadow-sm hover:bg-sky-500';
    navDashboardBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 bg-slate-800/70 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60';
  } else {
    formView.classList.add('hidden');
    dashboardView.classList.remove('hidden');

    navDashboardBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 bg-sky-600 text-white shadow-sm hover:bg-sky-500';
    navFormBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 bg-slate-800/70 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60';

    applyFiltersAndRenderTable();
  }
}

// ==========================================
// PO & PSO CHECKBOX BUILDERS
// ==========================================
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

// Department change listener triggered from HTML select
function handleDepartmentChange(selectedDept) {
  renderDepartmentPSOs(selectedDept);
  handleOutcomeChange();
}

// Dynamically render PSOs based on selected department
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

  const psoList = getPSODefinitionsForDepartment(department);

  if (deptIndicator) {
    deptIndicator.textContent = department;
    deptIndicator.className = 'text-xs font-semibold text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-300 shadow-sm';
  }

  if (!psoList || psoList.length === 0) {
    container.innerHTML = `
      <div class="sm:col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500">
        No specific PSOs registered for ${escapeHtml(department)}.
      </div>
    `;
    return;
  }

  container.innerHTML = psoList.map(pso => `
    <label class="checkbox-card relative border-2 border-emerald-200/80 rounded-xl p-4 flex items-start gap-3 cursor-pointer select-none bg-emerald-50/30 hover:border-emerald-400 hover:bg-emerald-50/60 hover:shadow-sm transition">
      <input type="checkbox" name="pso_item" value="${pso.code}" onchange="handleOutcomeChange()" class="w-4 h-4 mt-1 rounded text-emerald-600 border-emerald-300 focus:ring-emerald-500 cursor-pointer">
      <div class="flex-1">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="font-bold text-emerald-900 text-xs px-2 py-0.5 rounded bg-emerald-100 border border-emerald-300">${pso.code}</span>
          <span class="font-bold text-emerald-950 text-xs">${pso.title}</span>
        </div>
        <p class="text-[11px] text-slate-700 font-normal mt-1.5 leading-relaxed text-justify">${pso.desc}</p>
      </div>
    </label>
  `).join('');

  updatePOCounter();
}

function handleOutcomeChange() {
  updatePOCounter();
  refreshAllRubricDropdownOptions();
  updateRubricCoverageTracker();
}

function updatePOCounter() {
  const poChecked = document.querySelectorAll('input[name="po_item"]:checked').length;
  const psoChecked = document.querySelectorAll('input[name="pso_item"]:checked').length;

  const poBadge = document.getElementById('po-selected-badge');
  const psoBadge = document.getElementById('pso-selected-badge');

  if (poBadge) poBadge.textContent = `${poChecked} of 11 Selected`;
  if (psoBadge) psoBadge.textContent = `${psoChecked} of 2 Selected`;
}

function toggleAllCheckboxes(state) {
  document.querySelectorAll('input[name="po_item"], input[name="pso_item"]').forEach(cb => {
    cb.checked = state;
  });
  handleOutcomeChange();
}

// ==========================================
// DYNAMIC TEAM MEMBERS GENERATOR
// ==========================================
function renderDynamicTeamFields(totalCount) {
  const container = document.getElementById('dynamic-members-container');
  const summaryPill = document.getElementById('members-pill-summary');
  
  if (summaryPill) {
    summaryPill.textContent = `Configured for ${totalCount} Student${totalCount > 1 ? 's' : ''} (1 Leader + ${totalCount - 1} Member${totalCount - 1 !== 1 ? 's' : ''})`;
  }

  if (totalCount <= 1) {
    container.innerHTML = `
      <div class="text-xs text-slate-500 italic p-3 bg-slate-50 rounded-lg border border-slate-200">
        <i class="fa-solid fa-user-check text-sky-600 mr-1.5"></i> Solo project selected. All project responsibilities belong to the Group Leader.
      </div>
    `;
    return;
  }

  let html = '';
  for (let i = 2; i <= totalCount; i++) {
    html += `
      <div class="border border-slate-200 rounded-xl p-4 bg-slate-50/60 hover:bg-slate-50 transition">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs">${i}</span>
            <h5 class="font-bold text-slate-800 text-sm">Team Member #${i} Details</h5>
          </div>
          <span class="text-[11px] text-slate-400 font-medium">Co-Author / Student</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">
              Full Name <span class="text-rose-500">*</span>
            </label>
            <input type="text" name="member_name_${i}" required placeholder="e.g., Student ${i} Name" class="w-full bg-white border border-slate-300 text-slate-900 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-sky-500 outline-none">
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
// 3. RUBRIC MATRIX ENGINE (SECTION 5)
// =========================================================================

function initEmptyRubrics() {
  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    const container = document.getElementById(`criteria-container-${paramId}`);
    if (container) {
      container.innerHTML = `
        <div class="text-center py-6 text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl" id="empty-notice-${paramId}">
          <i class="fa-regular fa-folder-open mb-1 text-sm"></i>
          <p>No criteria added yet for this parameter. Click <strong>"+ Add Criterion"</strong> or use <strong>"Auto-Generate Rubrics Template"</strong>.</p>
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

function generateOutcomeSelectOptions(selectedVal = '') {
  const { pos, psos, all } = getCurrentlySelectedOutcomes();
  const currentDept = document.getElementById('department')?.value || '';
  const deptPSOs = getPSODefinitionsForDepartment(currentDept) || [];

  if (all.length === 0) {
    return `<option value="" disabled selected>⚠️ Select POs & PSOs in Section 4 first</option>`;
  }

  let html = `<option value="" disabled ${!selectedVal ? 'selected' : ''}>-- Select Mapped PO/PSO --</option>`;

  if (pos.length > 0) {
    html += `<optgroup label="Program Outcomes (PO 1 - 11)">`;
    pos.forEach(p => {
      const def = PO_DEFINITIONS.find(d => d.code === p);
      const title = def ? def.title : '';
      html += `<option value="${p}" ${selectedVal === p ? 'selected' : ''}>${p}: ${title}</option>`;
    });
    html += `</optgroup>`;
  }

  if (psos.length > 0) {
    html += `<optgroup label="Program Specific Outcomes (PSO 1 - 2)">`;
    psos.forEach(p => {
      const def = deptPSOs.find(d => d.code === p);
      const title = def ? def.title : '';
      html += `<option value="${p}" ${selectedVal === p ? 'selected' : ''}>${p}: ${title}</option>`;
    });
    html += `</optgroup>`;
  }

  return html;
}

function refreshAllRubricDropdownOptions() {
  document.querySelectorAll('.rubric-outcome-select').forEach(select => {
    const currentVal = select.value;
    select.innerHTML = generateOutcomeSelectOptions(currentVal);
    if (currentVal) {
      select.value = currentVal;
    }
  });
}

function addRubricCriteria(paramId, prefill = null) {
  const container = document.getElementById(`criteria-container-${paramId}`);
  if (!container) return;

  const emptyNotice = document.getElementById(`empty-notice-${paramId}`);
  if (emptyNotice) emptyNotice.remove();

  const criteriaId = prefill?.id || `crit_${paramId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const title = prefill?.title || '';
  const mappedOutcome = prefill?.mappedOutcome || '';

  const scale = prefill?.scale || {
    1: 'Inadequate or unacceptable standard with minimal technical basis.',
    2: 'Developing / Marginal standard; requires major improvements.',
    3: 'Satisfactory / Competent work meeting baseline academic criteria.',
    4: 'Good / Proficient work with strong execution and clear validation.',
    5: 'Exemplary / Outstanding work exceeding standards with complete rigor.'
  };

  const card = document.createElement('div');
  card.id = criteriaId;
  card.className = 'rubric-criteria-card border border-slate-200 hover:border-sky-300 rounded-xl p-4 bg-slate-50/50 hover:bg-slate-50 transition space-y-3';
  card.dataset.param = paramId;

  card.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex-1">
        <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
          Criterion Title / Evaluation Aspect <span class="text-rose-500">*</span>
        </label>
        <input type="text" class="rubric-title-input w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-sky-500 outline-none" 
               placeholder="e.g., Problem Formulation, Literature Survey, or Model Architecture" 
               value="${escapeHtml(title)}"
               oninput="updateRubricCoverageTracker()">
      </div>

      <div class="sm:w-64">
        <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
          Mapped Outcome <span class="text-rose-500">*</span>
        </label>
        <select class="rubric-outcome-select w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-sky-900 focus:ring-2 focus:ring-sky-500 outline-none cursor-pointer" 
                onchange="updateRubricCoverageTracker()">
          ${generateOutcomeSelectOptions(mappedOutcome)}
        </select>
      </div>

      <div class="self-end sm:self-auto pt-2 sm:pt-4">
        <button type="button" onclick="removeRubricCriteria('${paramId}', '${criteriaId}')" title="Delete Criterion" class="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition">
          <i class="fa-regular fa-trash-can text-sm"></i>
        </button>
      </div>
    </div>

    <div class="pt-2 border-t border-slate-200">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
          <i class="fa-solid fa-stairs text-sky-600"></i> Performance Indicators (5-Point Scale):
        </span>
        <button type="button" onclick="toggleScaleDetails('${criteriaId}')" class="text-[11px] text-sky-700 hover:text-sky-900 font-semibold flex items-center gap-1">
          <span id="scale-toggle-text-${criteriaId}">Show Scale Descriptors</span>
          <i class="fa-solid fa-chevron-down text-[10px]" id="scale-toggle-icon-${criteriaId}"></i>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-5 gap-2 mt-2" id="scale-grid-${criteriaId}">
        <div class="p-2 rounded-lg bg-rose-50/70 border border-rose-200 text-xs">
          <div class="font-bold text-rose-900 text-[11px] mb-1 flex items-center justify-between">
            <span>Level 1: Poor</span>
            <span class="bg-rose-200 text-rose-800 text-[10px] px-1 rounded">1 Pt</span>
          </div>
          <textarea class="scale-desc-1 w-full bg-white/80 border border-rose-200 rounded p-1 text-[10px] text-slate-700 resize-none h-14 outline-none focus:ring-1 focus:ring-rose-500">${escapeHtml(scale[1])}</textarea>
        </div>

        <div class="p-2 rounded-lg bg-amber-50/70 border border-amber-200 text-xs">
          <div class="font-bold text-amber-900 text-[11px] mb-1 flex items-center justify-between">
            <span>Level 2: Developing</span>
            <span class="bg-amber-200 text-amber-800 text-[10px] px-1 rounded">2 Pts</span>
          </div>
          <textarea class="scale-desc-2 w-full bg-white/80 border border-amber-200 rounded p-1 text-[10px] text-slate-700 resize-none h-14 outline-none focus:ring-1 focus:ring-amber-500">${escapeHtml(scale[2])}</textarea>
        </div>

        <div class="p-2 rounded-lg bg-yellow-50/70 border border-yellow-200 text-xs">
          <div class="font-bold text-yellow-900 text-[11px] mb-1 flex items-center justify-between">
            <span>Level 3: Satisfactory</span>
            <span class="bg-yellow-200 text-yellow-800 text-[10px] px-1 rounded">3 Pts</span>
          </div>
          <textarea class="scale-desc-3 w-full bg-white/80 border border-yellow-200 rounded p-1 text-[10px] text-slate-700 resize-none h-14 outline-none focus:ring-1 focus:ring-yellow-500">${escapeHtml(scale[3])}</textarea>
        </div>

        <div class="p-2 rounded-lg bg-blue-50/70 border border-blue-200 text-xs">
          <div class="font-bold text-blue-900 text-[11px] mb-1 flex items-center justify-between">
            <span>Level 4: Good</span>
            <span class="bg-blue-200 text-blue-800 text-[10px] px-1 rounded">4 Pts</span>
          </div>
          <textarea class="scale-desc-4 w-full bg-white/80 border border-blue-200 rounded p-1 text-[10px] text-slate-700 resize-none h-14 outline-none focus:ring-1 focus:ring-blue-500">${escapeHtml(scale[4])}</textarea>
        </div>

        <div class="p-2 rounded-lg bg-emerald-50/70 border border-emerald-200 text-xs">
          <div class="font-bold text-emerald-900 text-[11px] mb-1 flex items-center justify-between">
            <span>Level 5: Excellent</span>
            <span class="bg-emerald-200 text-emerald-800 text-[10px] px-1 rounded">5 Pts</span>
          </div>
          <textarea class="scale-desc-5 w-full bg-white/80 border border-emerald-200 rounded p-1 text-[10px] text-slate-700 resize-none h-14 outline-none focus:ring-1 focus:ring-emerald-500">${escapeHtml(scale[5])}</textarea>
        </div>
      </div>
    </div>
  `;

  container.appendChild(card);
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
        <p>No criteria added yet for this parameter. Click <strong>"+ Add Criterion"</strong> or use <strong>"Auto-Generate Rubrics Template"</strong>.</p>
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

// Update the live OBE Rubric Coverage Tracker
function updateRubricCoverageTracker() {
  const { all: selectedOutcomes } = getCurrentlySelectedOutcomes();
  const coveredSet = new Set();

  document.querySelectorAll('.rubric-outcome-select').forEach(select => {
    if (select.value) {
      coveredSet.add(select.value);
    }
  });

  const missing = selectedOutcomes.filter(code => !coveredSet.has(code));
  const coveredCount = selectedOutcomes.filter(code => coveredSet.has(code)).length;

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
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 shadow-sm">
              <i class="fa-solid fa-check text-emerald-600 text-[10px]"></i>
              ${code} (Covered)
            </span>
          `;
        } else {
          return `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-900 border border-rose-300 shadow-sm pulse-subtle">
              <i class="fa-solid fa-triangle-exclamation text-rose-600 text-[10px]"></i>
              ${code} (MISSING)
            </span>
          `;
        }
      }).join('');
    }
  }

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
    } else if (missing.length === 0 && emptyParams.length === 0) {
      indicator.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500';
      summaryBadge.textContent = `All 5 Parameters Valid & 100% PO/PSO Coverage Verified`;
      summaryBadge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300';
      alertBox.className = 'mt-3 text-xs p-3 rounded-xl border flex items-start gap-2.5 bg-emerald-50 border-emerald-300 text-emerald-900';
      alertBox.innerHTML = `
        <i class="fa-solid fa-circle-check text-emerald-600 mt-0.5 text-sm"></i>
        <div><strong>OBE Compliance & Minimum Criteria Verified:</strong> All 5 parameters contain at least 1 criterion, and every selected PO/PSO is covered. Ready for submission!</div>
      `;
    } else {
      indicator.className = 'w-2.5 h-2.5 rounded-full bg-rose-500';
      const issues = [];
      if (emptyParams.length > 0) issues.push(`${emptyParams.length} Parameter(s) missing criteria`);
      if (missing.length > 0) issues.push(`${missing.length} PO/PSO unmapped`);
      summaryBadge.textContent = `Action Required: ${issues.join(', ')}`;
      summaryBadge.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-900 border border-rose-300';

      alertBox.className = 'mt-3 text-xs p-3 rounded-xl border flex items-start gap-2.5 bg-rose-50 border-rose-300 text-rose-900';
      let alertHtml = `<i class="fa-solid fa-triangle-exclamation text-rose-600 mt-0.5 text-sm"></i><div class="space-y-1">`;
      alertHtml += `<div><strong>Submission Blocked until Requirements Met:</strong></div>`;
      if (emptyParams.length > 0) {
        alertHtml += `<div>• <strong>Minimum 1 Criterion Required:</strong> The following parameter(s) have 0 criteria: <span class="font-bold underline">${emptyParams.join(', ')}</span>.</div>`;
      }
      if (missing.length > 0) {
        alertHtml += `<div>• <strong>Missing PO/PSO Mapping:</strong> The following outcome(s) must be mapped to at least one criterion: <span class="font-bold underline">[${missing.join(', ')}]</span>.</div>`;
      }
      alertHtml += `</div>`;
      alertBox.innerHTML = alertHtml;
    }
  }

  return { isCompliant: selectedOutcomes.length > 0 && missing.length === 0 && emptyParams.length === 0, missing, emptyParams, selectedOutcomes };
}

// Auto-generate recommended rubrics distributing all selected POs and PSOs logically
function autoGenerateRecommendedRubrics() {
  const { all: selectedOutcomes, pos, psos } = getCurrentlySelectedOutcomes();
  const currentDept = document.getElementById('department')?.value || 'Engineering';

  if (selectedOutcomes.length === 0) {
    showToast('Please select POs and PSOs in Section 4 first before auto-generating rubrics.', 'warning');
    return;
  }

  initEmptyRubrics();

  const paramAssignments = {
    synopsis: [],
    progress1: [],
    progress2: [],
    progress3: [],
    report: []
  };

  const defaultCriteriaTitles = {
    PO1: 'Problem Formulation & Mathematical Foundations',
    PO2: 'Critical Literature Analysis and Problem Scoping',
    PO3: 'System Architectural Design & Specifications',
    PO4: 'Investigations of Complex Variables & Experimental Design',
    PO5: 'Modern Toolchain & Simulation Framework Execution',
    PO6: 'Societal, Sustainability & Safety Impact Assessment',
    PO7: 'Professional Ethics, Data Integrity & Citation Norms',
    PO8: 'Individual Contribution, Team Dynamics & Role Execution',
    PO9: 'Technical Presentation, Report Structure & Defense Delivery',
    PO10: 'Project Financial Budgeting & Milestone Governance',
    PO11: 'Self-Directed Learning & Contemporary Tech Adaptation',
    PSO1: `Specialized Technical Competence in ${currentDept}`,
    PSO2: `Industrial / Real-World Solution Deployment in ${currentDept}`
  };

  selectedOutcomes.forEach(code => {
    let assignedParam = 'synopsis';
    if (['PO1', 'PO2'].includes(code)) assignedParam = 'synopsis';
    else if (['PO3', 'PO4', 'PSO1'].includes(code)) assignedParam = 'progress1';
    else if (['PO5', 'PO6', 'PSO2'].includes(code)) assignedParam = 'progress2';
    else if (['PO8', 'PO9'].includes(code)) assignedParam = 'progress3';
    else if (['PO7', 'PO10', 'PO11'].includes(code)) assignedParam = 'report';
    else assignedParam = 'report';

    paramAssignments[assignedParam].push({
      id: `crit_${assignedParam}_${code}_${Date.now()}`,
      title: defaultCriteriaTitles[code] || `Evaluation of ${code} Competence`,
      mappedOutcome: code,
      scale: {
        1: `Poor or unacceptable demonstration of ${code}.`,
        2: `Developing understanding of ${code}; major deficiencies evident.`,
        3: `Satisfactory competence in ${code} meeting baseline requirements.`,
        4: `Proficient and thorough demonstration of ${code} with sound validation.`,
        5: `Exemplary mastery of ${code} demonstrating outstanding professional standard.`
      }
    });
  });

  // Guarantee that every one of the 5 parameters has at least 1 criterion!
  const allParams = ['synopsis', 'progress1', 'progress2', 'progress3', 'report'];
  allParams.forEach((paramId, pIdx) => {
    if (paramAssignments[paramId].length === 0) {
      const fallbackCode = selectedOutcomes[pIdx % selectedOutcomes.length] || 'PO1';
      paramAssignments[paramId].push({
        id: `crit_${paramId}_${fallbackCode}_${Date.now()}_${pIdx}`,
        title: defaultCriteriaTitles[fallbackCode] || `Evaluation of ${fallbackCode} in ${paramId}`,
        mappedOutcome: fallbackCode,
        scale: {
          1: `Poor or unacceptable demonstration of ${fallbackCode}.`,
          2: `Developing understanding of ${fallbackCode}; major deficiencies evident.`,
          3: `Satisfactory competence in ${fallbackCode} meeting baseline requirements.`,
          4: `Proficient and thorough demonstration of ${fallbackCode} with sound validation.`,
          5: `Exemplary mastery of ${fallbackCode} demonstrating outstanding professional standard.`
        }
      });
    }
  });

  Object.keys(paramAssignments).forEach(paramId => {
    paramAssignments[paramId].forEach(crit => {
      addRubricCriteria(paramId, crit);
    });
  });

  updateRubricCoverageTracker();
  showToast('Generated recommended rubrics with minimum 1 criteria per parameter & 100% PO/PSO coverage!', 'success');
}

function extractRubricsFromForm() {
  const rubricsData = {
    synopsis: [],
    progress1: [],
    progress2: [],
    progress3: [],
    report: []
  };

  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    const container = document.getElementById(`criteria-container-${paramId}`);
    if (!container) return;

    container.querySelectorAll('.rubric-criteria-card').forEach(card => {
      const criteriaId = card.id;
      const title = card.querySelector('.rubric-title-input')?.value.trim() || '';
      const mappedOutcome = card.querySelector('.rubric-outcome-select')?.value || '';

      const scale = {
        1: card.querySelector('.scale-desc-1')?.value.trim() || 'Poor',
        2: card.querySelector('.scale-desc-2')?.value.trim() || 'Developing',
        3: card.querySelector('.scale-desc-3')?.value.trim() || 'Satisfactory',
        4: card.querySelector('.scale-desc-4')?.value.trim() || 'Good',
        5: card.querySelector('.scale-desc-5')?.value.trim() || 'Excellent'
      };

      rubricsData[paramId].push({
        id: criteriaId,
        title,
        mappedOutcome,
        scale
      });
    });
  });

  return rubricsData;
}

// ==========================================
// FORM SUBMISSION & STRICT OBE VALIDATION
// ==========================================
function handleFormSubmit(e) {
  e.preventDefault();

  const academicYear = document.getElementById('academic-year').value;
  const semesterEl = document.querySelector('input[name="semester"]:checked');
  const semester = semesterEl ? semesterEl.value : '';
  const department = document.getElementById('department').value;
  const projectGroupId = document.getElementById('project-group-id').value.trim().toUpperCase();
  const projectTitle = document.getElementById('project-title').value.trim();
  const guideName = document.getElementById('guide-name').value.trim();
  const guideEmail = document.getElementById('guide-email').value.trim();
  const memberCount = parseInt(document.getElementById('member-count').value, 10);

  const leaderName = document.getElementById('leader-name').value.trim();
  const leaderUrn = document.getElementById('leader-urn').value.trim().toUpperCase();
  const leaderEmail = document.getElementById('leader-email').value.trim();
  const leaderMobile = document.getElementById('leader-mobile').value.trim();

  if (!academicYear || !semester || !department || !projectGroupId || !projectTitle || !guideName || !guideEmail) {
    showToast('Please fill out all required academic and project classification fields.', 'warning');
    return;
  }

  if (!leaderName || !leaderUrn || !leaderEmail || !leaderMobile) {
    showToast('Please enter all details for the Group Leader.', 'warning');
    return;
  }

  const teamMembers = [];
  for (let i = 2; i <= memberCount; i++) {
    const nameInput = document.querySelector(`input[name="member_name_${i}"]`);
    const urnInput = document.querySelector(`input[name="member_urn_${i}"]`);
    const emailInput = document.querySelector(`input[name="member_email_${i}"]`);
    const mobileInput = document.querySelector(`input[name="member_mobile_${i}"]`);

    if (!nameInput || !nameInput.value.trim() || !urnInput.value.trim() || !emailInput.value.trim() || !mobileInput.value.trim()) {
      showToast(`Please fill out all credentials for Team Member #${i}.`, 'warning');
      return;
    }

    teamMembers.push({
      name: nameInput.value.trim(),
      urn: urnInput.value.trim().toUpperCase(),
      email: emailInput.value.trim(),
      mobile: mobileInput.value.trim()
    });
  }

  const mappedPOs = Array.from(document.querySelectorAll('input[name="po_item"]:checked')).map(cb => cb.value);
  const mappedPSOs = Array.from(document.querySelectorAll('input[name="pso_item"]:checked')).map(cb => cb.value);
  const allSelectedOutcomes = [...mappedPOs, ...mappedPSOs];

  if (allSelectedOutcomes.length === 0) {
    showToast('Please mark at least one Program Outcome (PO) or Department PSO in Section 4 for OBE compliance.', 'warning');
    document.getElementById('po-grid')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const rubricsData = extractRubricsFromForm();

  // STRICT RULE 1: Each of the 5 parameters MUST have minimum 1 criteria!
  const PARAM_TITLES = {
    synopsis: 'Synopsis Presentation (10 Marks)',
    progress1: 'Progress Presentation - I (10 Marks)',
    progress2: 'Progress Presentation - II (15 Marks)',
    progress3: 'Progress Presentation - III (15 Marks)',
    report: 'Project Work Report (25 Marks)'
  };

  const emptyParams = [];
  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    const card = document.getElementById(`param-card-${paramId}`);
    if (!rubricsData[paramId] || rubricsData[paramId].length === 0) {
      emptyParams.push(PARAM_TITLES[paramId]);
      if (card) {
        card.classList.add('border-rose-500', 'ring-2', 'ring-rose-400');
      }
    } else {
      if (card) {
        card.classList.remove('border-rose-500', 'ring-2', 'ring-rose-400');
      }
    }
  });

  if (emptyParams.length > 0) {
    showToast(`Submission Blocked! Each of the 5 evaluation parameters must have minimum 1 criteria. Missing criteria in: ${emptyParams.join(', ')}`, 'warning');
    const firstEmpty = ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].find(p => !rubricsData[p] || rubricsData[p].length === 0);
    if (firstEmpty) {
      document.getElementById(`param-card-${firstEmpty}`)?.scrollIntoView({ behavior: 'smooth' });
    }
    updateRubricCoverageTracker();
    return;
  }

  // STRICT RULE 2: Validate that all criteria have a title and mapped outcome
  const coveredSet = new Set();
  let hasIncompleteCriteria = false;

  ['synopsis', 'progress1', 'progress2', 'progress3', 'report'].forEach(paramId => {
    rubricsData[paramId].forEach(c => {
      if (!c.title || !c.mappedOutcome) {
        hasIncompleteCriteria = true;
      } else {
        coveredSet.add(c.mappedOutcome);
      }
    });
  });

  if (hasIncompleteCriteria) {
    showToast('Some rubric criteria are missing a Title or a Mapped PO/PSO. Please complete all criteria fields.', 'warning');
    document.getElementById('rubrics-section')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  // STRICT RULE 3: Ensure ALL mapped POs & PSOs are covered in rubrics!
  const missingOutcomes = allSelectedOutcomes.filter(code => !coveredSet.has(code));
  if (missingOutcomes.length > 0) {
    showToast(`Form cannot be submitted! Missing rubrics for: [${missingOutcomes.join(', ')}]. Every mapped PO/PSO must appear in at least one criterion across Synopsis, Progress I–III, or Report.`, 'warning');
    updateRubricCoverageTracker();
    document.getElementById('rubrics-section')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const newProject = {
    id: projectGroupId,
    academicYear,
    semester,
    department,
    projectTitle,
    guideName,
    guideEmail,
    memberCount,
    leader: {
      name: leaderName,
      urn: leaderUrn,
      email: leaderEmail,
      mobile: leaderMobile
    },
    teamMembers,
    mappedPOs,
    mappedPSOs,
    rubrics: rubricsData,
    submittedAt: new Date().toISOString()
  };

  const projects = getStoredProjects();
  const existingIdx = projects.findIndex(p => p.id.toUpperCase() === projectGroupId);
  if (existingIdx >= 0) {
    if (confirm(`A project with Group ID "${projectGroupId}" already exists. Do you want to update it?`)) {
      projects[existingIdx] = newProject;
      saveProjects(projects);
      showToast(`Project ${projectGroupId} updated successfully!`, 'success');
    } else {
      return;
    }
  } else {
    projects.unshift(newProject);
    saveProjects(projects);
    showToast(`Project ${projectGroupId} registered with 100% OBE compliance!`, 'success');
  }

  resetGuideForm();
  switchTab('dashboard');
}

function resetGuideForm() {
  document.getElementById('project-entry-form').reset();
  renderDynamicTeamFields(4);
  renderDepartmentPSOs('');
  toggleAllCheckboxes(false);
  initEmptyRubrics();
}

function loadSampleGuideForm() {
  document.getElementById('academic-year').value = '2026-27';
  const oddRadio = document.querySelector('input[name="semester"][value="Odd"]');
  if (oddRadio) oddRadio.checked = true;
  
  const sampleDept = 'Artificial Intelligence and Data Science';
  document.getElementById('department').value = sampleDept;
  renderDepartmentPSOs(sampleDept);

  document.getElementById('project-group-id').value = 'AIDS-2026-GRP15';
  document.getElementById('project-title').value = 'Edge-AI Autonomous Crop Health Assessment with Spectral Imaging';
  document.getElementById('guide-name').value = 'Dr. Meera S. Kulkarni';
  document.getElementById('guide-email').value = 'mkulkarni@adcet.in';
  document.getElementById('member-count').value = '3';
  renderDynamicTeamFields(3);

  document.getElementById('leader-name').value = 'Kunal P. Shinde';
  document.getElementById('leader-urn').value = '2024AD0102';
  document.getElementById('leader-email').value = 'kunal.shinde@adcet.in';
  document.getElementById('leader-mobile').value = '9823456712';

  setTimeout(() => {
    const m2Name = document.querySelector('input[name="member_name_2"]');
    const m2Urn = document.querySelector('input[name="member_urn_2"]');
    const m2Email = document.querySelector('input[name="member_email_2"]');
    const m2Mobile = document.querySelector('input[name="member_mobile_2"]');
    if (m2Name) m2Name.value = 'Riya A. Thorat';
    if (m2Urn) m2Urn.value = '2024AD0115';
    if (m2Email) m2Email.value = 'riya.thorat@adcet.in';
    if (m2Mobile) m2Mobile.value = '9823456713';

    const m3Name = document.querySelector('input[name="member_name_3"]');
    const m3Urn = document.querySelector('input[name="member_urn_3"]');
    const m3Email = document.querySelector('input[name="member_email_3"]');
    const m3Mobile = document.querySelector('input[name="member_mobile_3"]');
    if (m3Name) m3Name.value = 'Devendra N. Salunkhe';
    if (m3Urn) m3Urn.value = '2024AD0122';
    if (m3Email) m3Email.value = 'devendra.salunkhe@adcet.in';
    if (m3Mobile) m3Mobile.value = '9823456714';
  }, 50);

  ['PO1', 'PO2', 'PO3', 'PO5', 'PO8', 'PO9', 'PO10'].forEach(po => {
    const cb = document.querySelector(`input[name="po_item"][value="${po}"]`);
    if (cb) cb.checked = true;
  });
  ['PSO1', 'PSO2'].forEach(pso => {
    const cb = document.querySelector(`input[name="pso_item"][value="${pso}"]`);
    if (cb) cb.checked = true;
  });

  handleOutcomeChange();

  initEmptyRubrics();
  addRubricCriteria('synopsis', {
    id: 'crit_syn_1',
    title: 'Problem Definition and Literature Review of Agricultural Imaging',
    mappedOutcome: 'PO1'
  });
  addRubricCriteria('synopsis', {
    id: 'crit_syn_2',
    title: 'Feasibility Analysis & Multidisciplinary Edge-AI Formulation',
    mappedOutcome: 'PSO1'
  });

  addRubricCriteria('progress1', {
    id: 'crit_p1_1',
    title: 'Mathematical Modeling and Spectral Feature Extraction',
    mappedOutcome: 'PO2'
  });
  addRubricCriteria('progress1', {
    id: 'crit_p1_2',
    title: 'Hardware-Software Architecture & Industry Employability Strategy',
    mappedOutcome: 'PSO2'
  });

  addRubricCriteria('progress2', {
    id: 'crit_p2_1',
    title: 'Design & Implementation of Edge-AI Lightweight Model',
    mappedOutcome: 'PO3'
  });
  addRubricCriteria('progress2', {
    id: 'crit_p2_2',
    title: 'Modern AI Tools & Frameworks Utilization (PyTorch, TensorRT)',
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

// ==========================================
// ADMIN DASHBOARD LOGIC (FILTERS, SEARCH, TABLE)
// ==========================================
function updateBadgeCounts() {
  const projects = getStoredProjects();
  const countBadge = document.getElementById('badge-total-count');
  if (countBadge) countBadge.textContent = projects.length;

  const totalProjects = projects.length;
  let totalStudents = 0;
  const uniqueDepts = new Set();
  let totalPOsMapped = 0;

  projects.forEach(p => {
    totalStudents += (p.memberCount || 1);
    if (p.department) uniqueDepts.add(p.department);
    const poCount = (p.mappedPOs ? p.mappedPOs.length : 0) + (p.mappedPSOs ? p.mappedPSOs.length : 0);
    totalPOsMapped += poCount;
  });

  const avgPO = totalProjects > 0 ? (totalPOsMapped / totalProjects).toFixed(1) : '0.0';

  const statProjects = document.getElementById('stat-total-projects');
  const statStudents = document.getElementById('stat-total-students');
  const statDepts = document.getElementById('stat-departments-active');
  const statAvgPO = document.getElementById('stat-avg-po');

  if (statProjects) statProjects.textContent = totalProjects;
  if (statStudents) statStudents.textContent = totalStudents;
  if (statDepts) statDepts.textContent = uniqueDepts.size;
  if (statAvgPO) statAvgPO.textContent = avgPO;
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
    const allOutcomes = [...(p.mappedPOs || []), ...(p.mappedPSOs || [])];
    const outcomesPreview = allOutcomes.slice(0, 3).map(o => `
      <span class="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded ${o.startsWith('PSO') ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'}">${o}</span>
    `).join(' ');
    const remainingCount = allOutcomes.length - 3;
    const remainingBadge = remainingCount > 0 ? `<span class="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">+${remainingCount} more</span>` : '';

    let rubricCriteriaCount = 0;
    if (p.rubrics) {
      Object.values(p.rubrics).forEach(list => {
        if (Array.isArray(list)) rubricCriteriaCount += list.length;
      });
    }

    return `
      <tr class="hover:bg-slate-50/80 transition group">
        <td class="py-3.5 px-4">
          <div class="font-bold text-slate-900 group-hover:text-sky-700 transition flex items-center gap-1.5">
            <i class="fa-solid fa-folder-closed text-xs text-sky-500"></i>
            <span>${escapeHtml(p.id)}</span>
          </div>
          <div class="flex items-center gap-1.5 mt-1">
            <span class="text-[11px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">${escapeHtml(p.academicYear)}</span>
            <span class="text-[11px] font-semibold ${p.semester === 'Odd' ? 'text-amber-700 bg-amber-50' : 'text-blue-700 bg-blue-50'} px-1.5 py-0.5 rounded">${escapeHtml(p.semester)} Sem</span>
          </div>
        </td>

        <td class="py-3.5 px-4 max-w-xs">
          <p class="font-semibold text-slate-900 text-xs line-clamp-2" title="${escapeHtml(p.projectTitle)}">
            ${escapeHtml(p.projectTitle || 'Untitled Project')}
          </p>
          <div class="mt-1 flex items-center gap-2">
            <span class="text-[10px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-1.5 py-0.2 rounded">
              <i class="fa-solid fa-list-check text-[9px] mr-0.5"></i> ${rubricCriteriaCount} Rubric Criteria
            </span>
          </div>
        </td>

        <td class="py-3.5 px-4 max-w-[200px]">
          <span class="text-xs text-slate-700 font-medium block truncate" title="${escapeHtml(p.department)}">
            ${escapeHtml(p.department)}
          </span>
        </td>

        <td class="py-3.5 px-4">
          <div class="text-xs font-bold text-slate-900 flex items-center gap-1">
            <i class="fa-solid fa-crown text-amber-500 text-[10px]"></i>
            <span>${escapeHtml(p.leader?.name || 'N/A')}</span>
          </div>
          <div class="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
            <i class="fa-solid fa-chalkboard-user text-sky-600 text-[10px]"></i>
            <span>${escapeHtml(p.guideName || 'N/A')}</span>
          </div>
        </td>

        <td class="py-3.5 px-4 text-center">
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <i class="fa-solid fa-users text-[10px]"></i> ${p.memberCount || 1}
          </span>
        </td>

        <td class="py-3.5 px-4">
          <div class="flex items-center gap-1 flex-wrap">
            ${outcomesPreview}
            ${remainingBadge}
          </div>
        </td>

        <td class="py-3.5 px-4 text-right">
          <div class="flex items-center justify-end gap-1.5">
            <button onclick="openViewModal('${escapeHtml(p.id)}')" title="View complete details" class="px-2.5 py-1.5 bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 text-xs font-semibold rounded-lg border border-slate-200 transition flex items-center gap-1">
              <i class="fa-solid fa-eye text-xs"></i>
              <span class="hidden sm:inline">View</span>
            </button>
            <button onclick="promptDelete('${escapeHtml(p.id)}')" title="Delete entry" class="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 text-xs font-semibold rounded-lg border border-rose-200 transition flex items-center gap-1">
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
  document.getElementById('dashboard-search').value = '';
  document.getElementById('filter-academic-year').value = '';
  document.getElementById('filter-semester').value = '';
  document.getElementById('filter-department').value = '';
  applyFiltersAndRenderTable();
}

// ==========================================
// VIEW MODAL DETAILS (WITH FULL RUBRICS TABLE)
// ==========================================
function openViewModal(projectId) {
  const projects = getStoredProjects();
  const project = projects.find(p => p.id === projectId);
  if (!project) return;

  document.getElementById('modal-project-id').textContent = project.id;
  document.getElementById('modal-project-dept').textContent = `${project.department} • AY ${project.academicYear} (${project.semester} Semester)`;

  let teamTableHtml = `
    <div class="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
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

  const poTags = (project.mappedPOs || []).map(poCode => {
    const def = PO_DEFINITIONS.find(d => d.code === poCode);
    return `
      <div class="p-3 bg-sky-50/80 border border-sky-200 rounded-xl">
        <div class="flex items-center gap-1.5 mb-1">
          <span class="font-bold text-sky-900 text-xs px-2 py-0.5 rounded bg-sky-200">${poCode}</span>
          <span class="font-bold text-sky-950 text-xs">${def ? def.title : ''}</span>
        </div>
        <p class="text-[11px] text-slate-700 leading-relaxed text-justify">${def ? def.desc : ''}</p>
      </div>
    `;
  }).join('');

  const deptPSODefs = getPSODefinitionsForDepartment(project.department) || [];
  const psoTags = (project.mappedPSOs || []).map(psoCode => {
    const def = deptPSODefs.find(d => d.code === psoCode);
    return `
      <div class="p-3 bg-emerald-50/80 border border-emerald-200 rounded-xl">
        <div class="flex items-center gap-1.5 mb-1">
          <span class="font-bold text-emerald-900 text-xs px-2 py-0.5 rounded bg-emerald-200">${psoCode}</span>
          <span class="font-bold text-emerald-950 text-xs">${def ? def.title : ''}</span>
        </div>
        <p class="text-[11px] text-slate-700 leading-relaxed text-justify">${def ? def.desc : ''}</p>
      </div>
    `;
  }).join('');

  let rubricsViewHtml = '';
  const paramLabels = {
    synopsis: { name: 'Synopsis Presentation', marks: 10 },
    progress1: { name: 'Progress Presentation - I', marks: 10 },
    progress2: { name: 'Progress Presentation - II', marks: 15 },
    progress3: { name: 'Progress Presentation - III', marks: 15 },
    report: { name: 'Project Work Report', marks: 25 }
  };

  if (project.rubrics) {
    rubricsViewHtml = Object.keys(paramLabels).map(paramKey => {
      const criteriaList = project.rubrics[paramKey] || [];
      const info = paramLabels[paramKey];

      const criteriaRows = criteriaList.map((crit, cIdx) => `
        <div class="border border-slate-200 rounded-lg p-3 bg-slate-50/60 space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-bold text-xs text-slate-900">Criterion ${cIdx + 1}: ${escapeHtml(crit.title)}</span>
            <span class="px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-bold text-[11px]">Mapped: ${escapeHtml(crit.mappedOutcome)}</span>
          </div>
          <div class="grid grid-cols-5 gap-1.5 text-[10px]">
            <div class="p-1.5 rounded bg-rose-50 border border-rose-200"><strong class="block text-rose-800">1: Poor</strong><span class="text-slate-600">${escapeHtml(crit.scale?.[1] || '-')}</span></div>
            <div class="p-1.5 rounded bg-amber-50 border border-amber-200"><strong class="block text-amber-800">2: Dev.</strong><span class="text-slate-600">${escapeHtml(crit.scale?.[2] || '-')}</span></div>
            <div class="p-1.5 rounded bg-yellow-50 border border-yellow-200"><strong class="block text-yellow-800">3: Sat.</strong><span class="text-slate-600">${escapeHtml(crit.scale?.[3] || '-')}</span></div>
            <div class="p-1.5 rounded bg-blue-50 border border-blue-200"><strong class="block text-blue-800">4: Good</strong><span class="text-slate-600">${escapeHtml(crit.scale?.[4] || '-')}</span></div>
            <div class="p-1.5 rounded bg-emerald-50 border border-emerald-200"><strong class="block text-emerald-800">5: Exc.</strong><span class="text-slate-600">${escapeHtml(crit.scale?.[5] || '-')}</span></div>
          </div>
        </div>
      `).join('');

      return `
        <div class="border border-slate-200 rounded-xl p-3.5 bg-white space-y-2">
          <div class="flex items-center justify-between">
            <h6 class="font-bold text-xs text-slate-800 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-sky-600"></span>
              ${info.name}
            </h6>
            <span class="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded">${info.marks} Marks Max</span>
          </div>
          ${criteriaRows || '<p class="text-xs text-slate-400 italic">No criteria specified.</p>'}
        </div>
      `;
    }).join('');
  }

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

    <div>
      <div class="flex items-center justify-between mb-2">
        <h5 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <i class="fa-solid fa-users text-sky-600"></i> Student Team Members (${project.memberCount} Total)
        </h5>
      </div>
      ${teamTableHtml}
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

function closeViewModal() {
  document.getElementById('view-modal').classList.add('hidden');
}

// ==========================================
// DELETE ENTRY MODAL & WORKFLOW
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
// CSV EXPORT FUNCTIONALITY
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
    'Project Guide Name',
    'Guide Email',
    'Total Members',
    'Leader Name',
    'Leader URN',
    'Leader Email',
    'Leader Mobile',
    'Team Members Details',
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

    return [
      `"${p.id || ''}"`,
      `"${p.academicYear || ''}"`,
      `"${p.semester || ''}"`,
      `"${p.department || ''}"`,
      `"${(p.projectTitle || '').replace(/"/g, '""')}"`,
      `"${(p.guideName || '').replace(/"/g, '""')}"`,
      `"${p.guideEmail || ''}"`,
      p.memberCount || 1,
      `"${(p.leader?.name || '').replace(/"/g, '""')}"`,
      `"${p.leader?.urn || ''}"`,
      `"${p.leader?.email || ''}"`,
      `"${p.leader?.mobile || ''}"`,
      `"${membersStr.replace(/"/g, '""')}"`,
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

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const icon = type === 'success' 
    ? 'fa-circle-check text-emerald-400' 
    : type === 'warning' 
      ? 'fa-triangle-exclamation text-amber-400' 
      : 'fa-circle-info text-sky-400';

  const borderColor = type === 'success' ? 'border-emerald-500' : type === 'warning' ? 'border-amber-500' : 'border-sky-500';

  toast.className = `pointer-events-auto bg-slate-900 text-white text-xs px-4 py-3 rounded-xl shadow-xl border-l-4 ${borderColor} flex items-center gap-3 animate-in slide-in-from-bottom duration-200`;
  toast.innerHTML = `
    <i class="fa-solid ${icon} text-base"></i>
    <span class="font-medium">${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

// Helper: Escape HTML to prevent injection
function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
