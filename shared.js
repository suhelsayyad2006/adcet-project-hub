/**
 * ADCETProject Hub - Shared Definitions and Storage Utilities
 * Accessible by both index.html (Guide Entry) and dashboard.html (Admin Dashboard)
 */

// Universal Program Outcomes (PO 1 - 11)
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

// Department-Specific Program Specific Outcomes (Exact Statements)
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

// In-Semester Evaluation Parameters
const ISE_PARAMETERS = [
  { id: 'synopsis', name: 'Synopsis Presentation', marks: 10, hasRubric: true },
  { id: 'progress1', name: 'Progress Presentation - I', marks: 10, hasRubric: true },
  { id: 'progress2', name: 'Progress Presentation - II', marks: 15, hasRubric: true },
  { id: 'progress3', name: 'Progress Presentation - III', marks: 15, hasRubric: true },
  { id: 'report', name: 'Project Work Report', marks: 25, hasRubric: true },
  { id: 'vivavoce', name: 'Viva Voce Examination', marks: 25, hasRubric: false }
];

// Helper: Retrieve Department PSOs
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

// ==========================================
// UN SUSTAINABLE DEVELOPMENT GOALS (SDG 1-17)
// ==========================================
const SDG_DEFINITIONS = [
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

// Project Formulation Factors
const FORMULATION_FACTORS = [
  'Environment',
  'Sustainability',
  'Safety',
  'Ethics',
  'Cost'
];

// Types of Projects
const PROJECT_TYPES = [
  'Application',
  'Product',
  'Research',
  'Review'
];

// Attach to window object for global script availability
if (typeof window !== 'undefined') {
  window.SDG_DEFINITIONS = SDG_DEFINITIONS;
  window.FORMULATION_FACTORS = FORMULATION_FACTORS;
  window.PROJECT_TYPES = PROJECT_TYPES;
}

// LocalStorage key for project records
const STORAGE_KEY = 'edu_project_hub_records_v1';
const DB_VERSION_KEY = 'edu_project_db_version';
const CURRENT_DB_VERSION = 'v19_paper_publication_exhibitions';

// 5 Fresh Computer Science and Engineering projects for AY 2026-27 with filled rubrics and UNFILLED marks
const INITIAL_SAMPLE_PROJECTS = [
  {
    "id": "PRJ-2026-CSE-001",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Autonomous Edge-AI Drone Vision for Precision Crop Disease Detection",
    "guideName": "Dr. Suresh K. Patil",
    "guideEmail": "spatil@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Amit V. Patil",
      "urn": "2023CS0001",
      "email": "amitvpatil@adcet.in",
      "mobile": "9822011200"
    },
    "teamMembers": [
      {
        "name": "Sneha R. Kulkarni",
        "urn": "2023CS0002",
        "email": "sneharkulkarni@adcet.in",
        "mobile": "9822011201"
      },
      {
        "name": "Rohan M. Deshmukh",
        "urn": "2023CS0003",
        "email": "rohanmdeshmukh@adcet.in",
        "mobile": "9822011202"
      },
      {
        "name": "Priya S. Shinde",
        "urn": "2023CS0004",
        "email": "priyasshinde@adcet.in",
        "mobile": "9822011203"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO5",
      "PO8",
      "PO9",
      "PO10"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p1_1",
          "title": "Crop Disease Problem Formulation & Image Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p1_2",
          "title": "Literature Review on Edge TPU Vision Architectures",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p1_3",
          "title": "Edge Hardware Acceleration Pipeline Design",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p1_4",
          "title": "Embedded Framework Implementation & Benchmarks",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p1_5",
          "title": "Field Aerodynamic Testing & Team Collaboration",
          "mappedOutcome": "PO8, PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8",
            "PO5"
          ]
        },
        {
          "id": "crit_p1_6",
          "title": "Multi-spectral Sensor Integration (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p1_7",
          "title": "Interim Technical Presentation & Drone Telemetry",
          "mappedOutcome": "PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO9"
          ]
        },
        {
          "id": "crit_p1_8",
          "title": "Agri-Tech Field Deployment & Crop Impact (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p1_9",
          "title": "Engineering Economics & Drone Bill of Materials",
          "mappedOutcome": "PO10",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO10"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Suresh K. Patil",
      "students": {
        "2023CS0001": {
          "name": "Amit V. Patil",
          "urn": "2023CS0001",
          "isLeader": true,
          "criteriaScores": {
            "crit_p1_1": 4,
            "crit_p1_2": 4,
            "crit_p1_3": 4,
            "crit_p1_4": 5,
            "crit_p1_5": 4,
            "crit_p1_6": 4,
            "crit_p1_7": 4,
            "crit_p1_8": 4,
            "crit_p1_9": 5
          },
          "parameterMarks": {
            "synopsis": 8.4,
            "progress1": 8.4,
            "progress2": 12.7,
            "progress3": 12.7,
            "report": 21.1
          },
          "vivaVoce": 21,
          "totalMarks": 84
        },
        "2023CS0002": {
          "name": "Sneha R. Kulkarni",
          "urn": "2023CS0002",
          "isLeader": false,
          "criteriaScores": {
            "crit_p1_1": 5,
            "crit_p1_2": 5,
            "crit_p1_3": 5,
            "crit_p1_4": 4,
            "crit_p1_5": 5,
            "crit_p1_6": 5,
            "crit_p1_7": 5,
            "crit_p1_8": 5,
            "crit_p1_9": 4
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        },
        "2023CS0003": {
          "name": "Rohan M. Deshmukh",
          "urn": "2023CS0003",
          "isLeader": false,
          "criteriaScores": {
            "crit_p1_1": 5,
            "crit_p1_2": 5,
            "crit_p1_3": 5,
            "crit_p1_4": 3,
            "crit_p1_5": 5,
            "crit_p1_6": 5,
            "crit_p1_7": 5,
            "crit_p1_8": 5,
            "crit_p1_9": 3
          },
          "parameterMarks": {
            "synopsis": 9.1,
            "progress1": 9.1,
            "progress2": 13.7,
            "progress3": 13.7,
            "report": 22.8
          },
          "vivaVoce": 23,
          "totalMarks": 91
        },
        "2023CS0004": {
          "name": "Priya S. Shinde",
          "urn": "2023CS0004",
          "isLeader": false,
          "criteriaScores": {
            "crit_p1_1": 4,
            "crit_p1_2": 4,
            "crit_p1_3": 4,
            "crit_p1_4": 3,
            "crit_p1_5": 4,
            "crit_p1_6": 4,
            "crit_p1_7": 4,
            "crit_p1_8": 4,
            "crit_p1_9": 3
          },
          "parameterMarks": {
            "synopsis": 7.6,
            "progress1": 7.6,
            "progress2": 11.3,
            "progress3": 11.3,
            "report": 18.9
          },
          "vivaVoce": 19,
          "totalMarks": 76
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Developing low-latency deep neural network inference on resource-constrained embedded edge hardware aboard autonomous drones under dynamic illumination and severe aerodynamic turbulence, achieving real-time precision foliage disease classification without cloud dependency.",
    "mappedSDGs": [
      "SDG 2",
      "SDG 9",
      "SDG 13",
      "SDG 15"
    ],
    "factorsConsidered": [
      "Environment",
      "Sustainability",
      "Cost"
    ],
    "projectTypes": [
      "Product",
      "Application"
    ],
    "paperPublication": {
      "hasPublication": "Yes",
      "publicationType": "Conference",
      "paperTitle": "Autonomous Edge-AI Drone Vision for Precision Crop Foliage Disease Detection",
      "journalConferenceName": "IEEE International Conference on Autonomous Systems and Robotics (ICASR 2026)",
      "status": "Published",
      "doi": "10.1109/ICASR.2026.1049281"
    },
    "projectExhibition": {
      "hasExhibition": "Yes",
      "contestDetails": "Smart India Hackathon (SIH 2026) Hardware Edition & ADCET National Project Expo",
      "achievements": "1st Runner Up (Cash Prize ₹75,000) & Best Agritech Innovation Trophy"
    },
    "submittedAt": "2026-11-16T10:00:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-002",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Decentralized Zero-Knowledge Healthcare Electronic Health Records System",
    "guideName": "Prof. Manisha A. Joshi",
    "guideEmail": "mjoshi@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Sanket D. Pawar",
      "urn": "2023CS0005",
      "email": "sanketdpawar@adcet.in",
      "mobile": "9822011204"
    },
    "teamMembers": [
      {
        "name": "Pooja K. More",
        "urn": "2023CS0006",
        "email": "poojakmore@adcet.in",
        "mobile": "9822011205"
      },
      {
        "name": "Akash S. Chavan",
        "urn": "2023CS0007",
        "email": "akashschavan@adcet.in",
        "mobile": "9822011206"
      },
      {
        "name": "Neha V. Jadhav",
        "urn": "2023CS0008",
        "email": "nehavjadhav@adcet.in",
        "mobile": "9822011207"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO6",
      "PO7",
      "PO9",
      "PO11"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p2_1",
          "title": "Cryptographic Threat Model & Zero-Knowledge Protocol Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p2_2",
          "title": "Decentralized Storage & Smart Contract Architectural Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p2_3",
          "title": "zk-SNARK Circuit Synthesis & Verification Pipeline",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p2_4",
          "title": "Empirical Cryptographic Benchmarking & Gas Cost Investigation",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p2_5",
          "title": "HIPAA & GDPR Societal Healthcare Compliance",
          "mappedOutcome": "PO6",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6"
          ]
        },
        {
          "id": "crit_p2_6",
          "title": "Patient Data Ownership Ethics & Audit Trails",
          "mappedOutcome": "PO7",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO7"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p2_7",
          "title": "Distributed Ledger Architecture & Security Audits (PSO1)",
          "mappedOutcome": "PSO1, PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1",
            "PO9"
          ]
        },
        {
          "id": "crit_p2_8",
          "title": "Peer-reviewed Research Presentation & Privacy Proofs",
          "mappedOutcome": "PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO9"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p2_9",
          "title": "Continuous Cryptographic Evolution & Post-Quantum Readiness",
          "mappedOutcome": "PO11",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO11"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Prof. Manisha A. Joshi",
      "students": {
        "2023CS0005": {
          "name": "Sanket D. Pawar",
          "urn": "2023CS0005",
          "isLeader": true,
          "criteriaScores": {
            "crit_p2_1": 4,
            "crit_p2_2": 4,
            "crit_p2_3": 4,
            "crit_p2_4": 5,
            "crit_p2_5": 5,
            "crit_p2_6": 5,
            "crit_p2_7": 4,
            "crit_p2_8": 4,
            "crit_p2_9": 4
          },
          "parameterMarks": {
            "synopsis": 8.7,
            "progress1": 8.7,
            "progress2": 13,
            "progress3": 13,
            "report": 21.7
          },
          "vivaVoce": 22,
          "totalMarks": 87
        },
        "2023CS0006": {
          "name": "Pooja K. More",
          "urn": "2023CS0006",
          "isLeader": false,
          "criteriaScores": {
            "crit_p2_1": 5,
            "crit_p2_2": 5,
            "crit_p2_3": 5,
            "crit_p2_4": 4,
            "crit_p2_5": 4,
            "crit_p2_6": 4,
            "crit_p2_7": 5,
            "crit_p2_8": 5,
            "crit_p2_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0007": {
          "name": "Akash S. Chavan",
          "urn": "2023CS0007",
          "isLeader": false,
          "criteriaScores": {
            "crit_p2_1": 5,
            "crit_p2_2": 5,
            "crit_p2_3": 5,
            "crit_p2_4": 3,
            "crit_p2_5": 5,
            "crit_p2_6": 3,
            "crit_p2_7": 5,
            "crit_p2_8": 5,
            "crit_p2_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.1,
            "progress1": 9.1,
            "progress2": 13.7,
            "progress3": 13.7,
            "report": 22.8
          },
          "vivaVoce": 23,
          "totalMarks": 91
        },
        "2023CS0008": {
          "name": "Neha V. Jadhav",
          "urn": "2023CS0008",
          "isLeader": false,
          "criteriaScores": {
            "crit_p2_1": 4,
            "crit_p2_2": 4,
            "crit_p2_3": 4,
            "crit_p2_4": 3,
            "crit_p2_5": 3,
            "crit_p2_6": 3,
            "crit_p2_7": 4,
            "crit_p2_8": 4,
            "crit_p2_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.3,
            "progress1": 7.3,
            "progress2": 11,
            "progress3": 11,
            "report": 18.3
          },
          "vivaVoce": 18,
          "totalMarks": 73
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Engineering non-interactive zero-knowledge cryptographic proofs (zk-SNARKs) on distributed ledger smart contracts to achieve provable patient data privacy, tamper-proof audit trails, and sub-second verification across multi-institutional federated healthcare nodes without exposing PHI.",
    "mappedSDGs": [
      "SDG 3",
      "SDG 9",
      "SDG 16"
    ],
    "factorsConsidered": [
      "Safety",
      "Ethics",
      "Cost"
    ],
    "projectTypes": [
      "Application",
      "Product"
    ],
    "paperPublication": {
      "hasPublication": "Yes",
      "publicationType": "Journal",
      "paperTitle": "Decentralized Zero-Knowledge Proofs for Verifiable EHR Interoperability",
      "journalConferenceName": "Elsevier Journal of Information Security and Applications",
      "status": "Accepted",
      "doi": ""
    },
    "projectExhibition": {
      "hasExhibition": "Yes",
      "contestDetails": "ETHIndia Web3 Hackathon & National Level Innovation Showcase",
      "achievements": "Top 10 Finalist & Best Healthcare Privacy Track Award"
    },
    "submittedAt": "2026-11-16T10:17:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-003",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Real-Time Embedded Vision for Industrial Bottling Defect Inspection",
    "guideName": "Dr. Rajesh V. Sharma",
    "guideEmail": "rsharma@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Vikram R. Mane",
      "urn": "2023CS0009",
      "email": "vikramrmane@adcet.in",
      "mobile": "9822011208"
    },
    "teamMembers": [
      {
        "name": "Divya A. Kadam",
        "urn": "2023CS0010",
        "email": "divyaakadam@adcet.in",
        "mobile": "9822011209"
      },
      {
        "name": "Kunal P. Salunkhe",
        "urn": "2023CS0011",
        "email": "kunalpsalunkhe@adcet.in",
        "mobile": "9822011210"
      },
      {
        "name": "Aishwarya B. Shinde",
        "urn": "2023CS0012",
        "email": "aishwaryabshinde@adcet.in",
        "mobile": "9822011211"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO5",
      "PO6",
      "PO8",
      "PO10"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p3_1",
          "title": "Optical Refraction & Sub-Millimeter Defect Problem Formulation",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p3_2",
          "title": "High-Speed Conveyor Sensor Interfacing Requirements",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p3_3",
          "title": "Deterministic Vision Actuator Trigger Pipeline",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p3_4",
          "title": "Industrial OpenCV & Jetson Edge TensorRT Profiling",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p3_5",
          "title": "Factory Floor Worker Safety & Hazard Compliance",
          "mappedOutcome": "PO6, PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6",
            "PO5"
          ]
        },
        {
          "id": "crit_p3_6",
          "title": "Industrial Real-Time Pipeline Integration (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p3_7",
          "title": "Interdisciplinary Assembly Line Hardware Collaboration",
          "mappedOutcome": "PO8",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8"
          ]
        },
        {
          "id": "crit_p3_8",
          "title": "Factory Quality Automation & Industry 4.0 Deployment (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p3_9",
          "title": "Bottling Throughput ROI & Defect Mitigation Financials",
          "mappedOutcome": "PO10",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO10"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Rajesh V. Sharma",
      "students": {
        "2023CS0009": {
          "name": "Vikram R. Mane",
          "urn": "2023CS0009",
          "isLeader": true,
          "criteriaScores": {
            "crit_p3_1": 4,
            "crit_p3_2": 4,
            "crit_p3_3": 4,
            "crit_p3_4": 5,
            "crit_p3_5": 5,
            "crit_p3_6": 4,
            "crit_p3_7": 4,
            "crit_p3_8": 4,
            "crit_p3_9": 5
          },
          "parameterMarks": {
            "synopsis": 8.7,
            "progress1": 8.7,
            "progress2": 13,
            "progress3": 13,
            "report": 21.7
          },
          "vivaVoce": 22,
          "totalMarks": 87
        },
        "2023CS0010": {
          "name": "Divya A. Kadam",
          "urn": "2023CS0010",
          "isLeader": false,
          "criteriaScores": {
            "crit_p3_1": 5,
            "crit_p3_2": 5,
            "crit_p3_3": 5,
            "crit_p3_4": 4,
            "crit_p3_5": 4,
            "crit_p3_6": 5,
            "crit_p3_7": 5,
            "crit_p3_8": 5,
            "crit_p3_9": 4
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0011": {
          "name": "Kunal P. Salunkhe",
          "urn": "2023CS0011",
          "isLeader": false,
          "criteriaScores": {
            "crit_p3_1": 5,
            "crit_p3_2": 5,
            "crit_p3_3": 5,
            "crit_p3_4": 3,
            "crit_p3_5": 3,
            "crit_p3_6": 5,
            "crit_p3_7": 5,
            "crit_p3_8": 5,
            "crit_p3_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.1,
            "progress1": 9.1,
            "progress2": 13.7,
            "progress3": 13.7,
            "report": 22.8
          },
          "vivaVoce": 23,
          "totalMarks": 91
        },
        "2023CS0012": {
          "name": "Aishwarya B. Shinde",
          "urn": "2023CS0012",
          "isLeader": false,
          "criteriaScores": {
            "crit_p3_1": 4,
            "crit_p3_2": 4,
            "crit_p3_3": 4,
            "crit_p3_4": 3,
            "crit_p3_5": 3,
            "crit_p3_6": 4,
            "crit_p3_7": 4,
            "crit_p3_8": 4,
            "crit_p3_9": 3
          },
          "parameterMarks": {
            "synopsis": 7.3,
            "progress1": 7.3,
            "progress2": 11,
            "progress3": 11,
            "report": 18.3
          },
          "vivaVoce": 18,
          "totalMarks": 73
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Formulating high-speed automated visual inspection algorithms processing 120 FPS industrial bottling conveyors with sub-millimeter defect detection, variable refraction challenges, and deterministic real-time hardware actuator triggers with zero false-pass tolerance.",
    "mappedSDGs": [
      "SDG 9",
      "SDG 12"
    ],
    "factorsConsidered": [
      "Safety",
      "Cost"
    ],
    "projectTypes": [
      "Product",
      "Application"
    ],
    "submittedAt": "2026-11-16T10:34:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-004",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Multilingual Indic Voice-AI Banking Assistant for Rural Financial Inclusion",
    "guideName": "Prof. Anita D. Kulkarni",
    "guideEmail": "akulkarni@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Suraj G. Gaikwad",
      "urn": "2023CS0013",
      "email": "surajggaikwad@adcet.in",
      "mobile": "9822011212"
    },
    "teamMembers": [
      {
        "name": "Tanvi M. Joshi",
        "urn": "2023CS0014",
        "email": "tanvimjoshi@adcet.in",
        "mobile": "9822011213"
      },
      {
        "name": "Abhishek S. Nalawade",
        "urn": "2023CS0015",
        "email": "abhisheksnalawade@adcet.in",
        "mobile": "9822011214"
      },
      {
        "name": "Pranali V. Sawant",
        "urn": "2023CS0016",
        "email": "pranalivsawant@adcet.in",
        "mobile": "9822011215"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO6",
      "PO9",
      "PO11"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p4_1",
          "title": "Low-Resource Dialect Acoustic Scoping & Problem Formulation",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p4_2",
          "title": "Rural Marathi/Kannada Phoneme Error Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p4_3",
          "title": "Conformer CTC Acoustic Neural Architecture Design",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p4_4",
          "title": "Noise-Robust Voice Activity Detection Investigation",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p4_5",
          "title": "Rural Financial Inclusion & Digital Divide Mitigation",
          "mappedOutcome": "PO6",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6"
          ]
        },
        {
          "id": "crit_p4_6",
          "title": "Voice Biometric Privacy & Banking Fraud Ethics",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p4_7",
          "title": "Kiosk User Interface Demonstration & Field Trials",
          "mappedOutcome": "PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO9"
          ]
        },
        {
          "id": "crit_p4_8",
          "title": "FinTech Cloud Microservice Deployment (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p4_9",
          "title": "Open-Source Indic Speech Corpus & Lifelong Adaptation",
          "mappedOutcome": "PO11",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO11"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Prof. Anita D. Kulkarni",
      "students": {
        "2023CS0013": {
          "name": "Suraj G. Gaikwad",
          "urn": "2023CS0013",
          "isLeader": true,
          "criteriaScores": {
            "crit_p4_1": 4,
            "crit_p4_2": 4,
            "crit_p4_3": 4,
            "crit_p4_4": 5,
            "crit_p4_5": 5,
            "crit_p4_6": 4,
            "crit_p4_7": 4,
            "crit_p4_8": 4,
            "crit_p4_9": 4
          },
          "parameterMarks": {
            "synopsis": 8.4,
            "progress1": 8.4,
            "progress2": 12.7,
            "progress3": 12.7,
            "report": 21.1
          },
          "vivaVoce": 21,
          "totalMarks": 84
        },
        "2023CS0014": {
          "name": "Tanvi M. Joshi",
          "urn": "2023CS0014",
          "isLeader": false,
          "criteriaScores": {
            "crit_p4_1": 5,
            "crit_p4_2": 5,
            "crit_p4_3": 5,
            "crit_p4_4": 4,
            "crit_p4_5": 4,
            "crit_p4_6": 5,
            "crit_p4_7": 5,
            "crit_p4_8": 5,
            "crit_p4_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        },
        "2023CS0015": {
          "name": "Abhishek S. Nalawade",
          "urn": "2023CS0015",
          "isLeader": false,
          "criteriaScores": {
            "crit_p4_1": 5,
            "crit_p4_2": 5,
            "crit_p4_3": 5,
            "crit_p4_4": 5,
            "crit_p4_5": 5,
            "crit_p4_6": 5,
            "crit_p4_7": 5,
            "crit_p4_8": 5,
            "crit_p4_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0016": {
          "name": "Pranali V. Sawant",
          "urn": "2023CS0016",
          "isLeader": false,
          "criteriaScores": {
            "crit_p4_1": 3,
            "crit_p4_2": 3,
            "crit_p4_3": 3,
            "crit_p4_4": 3,
            "crit_p4_5": 3,
            "crit_p4_6": 3,
            "crit_p4_7": 3,
            "crit_p4_8": 3,
            "crit_p4_9": 3
          },
          "parameterMarks": {
            "synopsis": 6,
            "progress1": 6,
            "progress2": 9,
            "progress3": 9,
            "report": 15
          },
          "vivaVoce": 15,
          "totalMarks": 60
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Acoustic modeling and dialectal phoneme adaptation for low-resource Indic languages and code-switched rural vernaculars, handling high ambient acoustic noise in financial kiosks with sub-300ms transcription latency and dialect invariance.",
    "mappedSDGs": [
      "SDG 8",
      "SDG 9",
      "SDG 10"
    ],
    "factorsConsidered": [
      "Ethics",
      "Sustainability",
      "Cost"
    ],
    "projectTypes": [
      "Application",
      "Research"
    ],
    "paperPublication": {
      "hasPublication": "Yes",
      "publicationType": "Conference",
      "paperTitle": "Acoustic Adaptation of Whisper End-to-End Architectures for Low-Resource Marathi Dialects",
      "journalConferenceName": "Interspeech 2026 Regional Language Processing Conference",
      "status": "Presented",
      "doi": ""
    },
    "projectExhibition": {
      "hasExhibition": "Yes",
      "contestDetails": "ADCET Annual TechFest & State Level Project Competition",
      "achievements": "First Prize (Gold Medal) in AI & NLP Domain"
    },
    "submittedAt": "2026-11-16T11:51:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-005",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Graph Neural Network Online Threat Detection for Critical Microgrid SCADA",
    "guideName": "Dr. Sandeep M. Deshmukh",
    "guideEmail": "sdeshmukh@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Mayur K. Thorat",
      "urn": "2023CS0017",
      "email": "mayurkthorat@adcet.in",
      "mobile": "9822011216"
    },
    "teamMembers": [
      {
        "name": "Anuja S. Ghadge",
        "urn": "2023CS0018",
        "email": "anujasghadge@adcet.in",
        "mobile": "9822011217"
      },
      {
        "name": "Omkar R. Jagtap",
        "urn": "2023CS0019",
        "email": "omkarrjagtap@adcet.in",
        "mobile": "9822011218"
      },
      {
        "name": "Shraddha D. Mohite",
        "urn": "2023CS0020",
        "email": "shraddhadmohite@adcet.in",
        "mobile": "9822011219"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO5",
      "PO6",
      "PO7",
      "PO8"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p5_1",
          "title": "SCADA Topology Graph Formulation & Protocol Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p5_2",
          "title": "Zero-Day APT Threat Modeling & Attack Graph Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p5_3",
          "title": "Temporal Graph Convolutional Anomaly Engine Design",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p5_4",
          "title": "Sub-Station Simulation & Packet Injection Investigation",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p5_5",
          "title": "PyTorch Geometric & Suricata IDS Modern Tool Harness",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        },
        {
          "id": "crit_p5_6",
          "title": "Critical Infrastructure Resilience & Grid Safety",
          "mappedOutcome": "PO6",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p5_7",
          "title": "Network Security Operational Ethics & Forensics Protocol",
          "mappedOutcome": "PO7",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO7"
          ]
        },
        {
          "id": "crit_p5_8",
          "title": "SCADA Cloud Monitoring & AI Defense Integration (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p5_9",
          "title": "Multi-Role Incident Response Team Workflow (PSO2)",
          "mappedOutcome": "PO8",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Sandeep M. Deshmukh",
      "students": {
        "2023CS0017": {
          "name": "Mayur K. Thorat",
          "urn": "2023CS0017",
          "isLeader": true,
          "criteriaScores": {
            "crit_p5_1": 4,
            "crit_p5_2": 4,
            "crit_p5_3": 4,
            "crit_p5_4": 5,
            "crit_p5_5": 5,
            "crit_p5_6": 5,
            "crit_p5_7": 5,
            "crit_p5_8": 4,
            "crit_p5_9": 4
          },
          "parameterMarks": {
            "synopsis": 8.9,
            "progress1": 8.9,
            "progress2": 13.3,
            "progress3": 13.3,
            "report": 22.2
          },
          "vivaVoce": 22,
          "totalMarks": 89
        },
        "2023CS0018": {
          "name": "Anuja S. Ghadge",
          "urn": "2023CS0018",
          "isLeader": false,
          "criteriaScores": {
            "crit_p5_1": 5,
            "crit_p5_2": 5,
            "crit_p5_3": 5,
            "crit_p5_4": 4,
            "crit_p5_5": 4,
            "crit_p5_6": 4,
            "crit_p5_7": 4,
            "crit_p5_8": 5,
            "crit_p5_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.1,
            "progress1": 9.1,
            "progress2": 13.7,
            "progress3": 13.7,
            "report": 22.8
          },
          "vivaVoce": 23,
          "totalMarks": 91
        },
        "2023CS0019": {
          "name": "Omkar R. Jagtap",
          "urn": "2023CS0019",
          "isLeader": false,
          "criteriaScores": {
            "crit_p5_1": 5,
            "crit_p5_2": 5,
            "crit_p5_3": 5,
            "crit_p5_4": 5,
            "crit_p5_5": 5,
            "crit_p5_6": 5,
            "crit_p5_7": 5,
            "crit_p5_8": 5,
            "crit_p5_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0020": {
          "name": "Shraddha D. Mohite",
          "urn": "2023CS0020",
          "isLeader": false,
          "criteriaScores": {
            "crit_p5_1": 4,
            "crit_p5_2": 4,
            "crit_p5_3": 4,
            "crit_p5_4": 3,
            "crit_p5_5": 3,
            "crit_p5_6": 3,
            "crit_p5_7": 3,
            "crit_p5_8": 4,
            "crit_p5_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.1,
            "progress1": 7.1,
            "progress2": 10.7,
            "progress3": 10.7,
            "report": 17.8
          },
          "vivaVoce": 18,
          "totalMarks": 71
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Devising online graph neural network anomaly detection capable of continuous learning against polymorphic zero-day APT campaigns, automated firewall policy generation without disrupting mission-critical network throughput, and verifiable provenance tracking.",
    "mappedSDGs": [
      "SDG 7",
      "SDG 9",
      "SDG 11"
    ],
    "factorsConsidered": [
      "Safety",
      "Environment",
      "Cost"
    ],
    "projectTypes": [
      "Product",
      "Research"
    ],
    "submittedAt": "2026-11-16T11:08:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-006",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Privacy-Preserving Federated Learning for Multi-Hospital Cancer Radiomics",
    "guideName": "Dr. Prakash B. Ghorpade",
    "guideEmail": "pghorpade@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Prathamesh B. Kamble",
      "urn": "2023CS0021",
      "email": "prathameshbkamble@adcet.in",
      "mobile": "9822011220"
    },
    "teamMembers": [
      {
        "name": "Rutuja V. Patil",
        "urn": "2023CS0022",
        "email": "rutujavpatil@adcet.in",
        "mobile": "9822011221"
      },
      {
        "name": "Swapnil M. Shinde",
        "urn": "2023CS0023",
        "email": "swapnilmshinde@adcet.in",
        "mobile": "9822011222"
      },
      {
        "name": "Sayali A. Deshmukh",
        "urn": "2023CS0024",
        "email": "sayaliadeshmukh@adcet.in",
        "mobile": "9822011223"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO6",
      "PO7",
      "PO11"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p6_1",
          "title": "Non-IID Medical Radiomics & Differential Privacy Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p6_2",
          "title": "Decentralized Optimization & Gradient Leakage Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p6_3",
          "title": "FedProx with Dynamic Gradient Noise Architecture",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p6_4",
          "title": "Multi-Center CT Scan Empirical Convergence Investigation",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p6_5",
          "title": "Oncology Diagnostic Accessibility for Tier-3 Hospitals",
          "mappedOutcome": "PO6",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6"
          ]
        },
        {
          "id": "crit_p6_6",
          "title": "Patient Data Confidentiality & Medical Research Ethics",
          "mappedOutcome": "PO7",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO7"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p6_7",
          "title": "Secure Federated Cloud Nodes & Analytics (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        },
        {
          "id": "crit_p6_8",
          "title": "Clinical Validation & Cross-Institutional Impact (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p6_9",
          "title": "Adaptive Learning Protocols for Emerging Pathologies",
          "mappedOutcome": "PO11",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO11"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Prakash B. Ghorpade",
      "students": {
        "2023CS0021": {
          "name": "Prathamesh B. Kamble",
          "urn": "2023CS0021",
          "isLeader": true,
          "criteriaScores": {
            "crit_p6_1": 4,
            "crit_p6_2": 4,
            "crit_p6_3": 4,
            "crit_p6_4": 5,
            "crit_p6_5": 5,
            "crit_p6_6": 5,
            "crit_p6_7": 4,
            "crit_p6_8": 4,
            "crit_p6_9": 4
          },
          "parameterMarks": {
            "synopsis": 8.7,
            "progress1": 8.7,
            "progress2": 13,
            "progress3": 13,
            "report": 21.7
          },
          "vivaVoce": 22,
          "totalMarks": 87
        },
        "2023CS0022": {
          "name": "Rutuja V. Patil",
          "urn": "2023CS0022",
          "isLeader": false,
          "criteriaScores": {
            "crit_p6_1": 5,
            "crit_p6_2": 5,
            "crit_p6_3": 5,
            "crit_p6_4": 4,
            "crit_p6_5": 4,
            "crit_p6_6": 4,
            "crit_p6_7": 5,
            "crit_p6_8": 5,
            "crit_p6_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0023": {
          "name": "Swapnil M. Shinde",
          "urn": "2023CS0023",
          "isLeader": false,
          "criteriaScores": {
            "crit_p6_1": 5,
            "crit_p6_2": 5,
            "crit_p6_3": 5,
            "crit_p6_4": 3,
            "crit_p6_5": 5,
            "crit_p6_6": 5,
            "crit_p6_7": 5,
            "crit_p6_8": 5,
            "crit_p6_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        },
        "2023CS0024": {
          "name": "Sayali A. Deshmukh",
          "urn": "2023CS0024",
          "isLeader": false,
          "criteriaScores": {
            "crit_p6_1": 4,
            "crit_p6_2": 4,
            "crit_p6_3": 4,
            "crit_p6_4": 3,
            "crit_p6_5": 3,
            "crit_p6_6": 3,
            "crit_p6_7": 4,
            "crit_p6_8": 4,
            "crit_p6_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.3,
            "progress1": 7.3,
            "progress2": 11,
            "progress3": 11,
            "report": 18.3
          },
          "vivaVoce": 18,
          "totalMarks": 73
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Designing differentially private federated optimization across heterogeneous medical PACS repositories with extreme class imbalance and non-IID computed tomography scans, preventing gradient inversion attacks while matching centralized diagnostic AUC.",
    "mappedSDGs": [
      "SDG 3",
      "SDG 9",
      "SDG 10"
    ],
    "factorsConsidered": [
      "Ethics",
      "Safety",
      "Cost"
    ],
    "projectTypes": [
      "Research",
      "Application"
    ],
    "submittedAt": "2026-11-16T11:25:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-007",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "TinyML Low-Power Vibration Anomaly Sensor for Wind Turbine Blades",
    "guideName": "Prof. Sachin S. Patil",
    "guideEmail": "sspatil@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Nikhil S. Kadam",
      "urn": "2023CS0025",
      "email": "nikhilskadam@adcet.in",
      "mobile": "9822011224"
    },
    "teamMembers": [
      {
        "name": "Tejaswini R. More",
        "urn": "2023CS0026",
        "email": "tejaswinirmore@adcet.in",
        "mobile": "9822011225"
      },
      {
        "name": "Saurabh P. Pawar",
        "urn": "2023CS0027",
        "email": "saurabhppawar@adcet.in",
        "mobile": "9822011226"
      },
      {
        "name": "Aditi K. Chavan",
        "urn": "2023CS0028",
        "email": "aditikchavan@adcet.in",
        "mobile": "9822011227"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO5",
      "PO6",
      "PO8",
      "PO10"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p7_1",
          "title": "Wind Turbine Blade Structural Mechanics & Vibration Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p7_2",
          "title": "Composite Delamination Acoustic Wavelet Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p7_3",
          "title": "8-bit Quantized Recurrent Neural Network Design",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p7_4",
          "title": "Edge Impulse & ARM Cortex-M4 TinyML Profiling",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p7_5",
          "title": "Clean Wind Energy Reliability & Catastrophic Failure Prevention",
          "mappedOutcome": "PO6, PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6",
            "PO5"
          ]
        },
        {
          "id": "crit_p7_6",
          "title": "Embedded IoT Sensor Mote Telemetry Integration (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p7_7",
          "title": "Hardware-Firmware Joint Engineering Team Execution",
          "mappedOutcome": "PO8",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8"
          ]
        },
        {
          "id": "crit_p7_8",
          "title": "Green Energy Infrastructure Lifecycle Optimization (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p7_9",
          "title": "Predictive Maintenance Asset Payback Financial Analysis",
          "mappedOutcome": "PO10",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO10"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Prof. Sachin S. Patil",
      "students": {
        "2023CS0025": {
          "name": "Nikhil S. Kadam",
          "urn": "2023CS0025",
          "isLeader": true,
          "criteriaScores": {
            "crit_p7_1": 4,
            "crit_p7_2": 4,
            "crit_p7_3": 4,
            "crit_p7_4": 5,
            "crit_p7_5": 5,
            "crit_p7_6": 4,
            "crit_p7_7": 4,
            "crit_p7_8": 4,
            "crit_p7_9": 5
          },
          "parameterMarks": {
            "synopsis": 8.7,
            "progress1": 8.7,
            "progress2": 13,
            "progress3": 13,
            "report": 21.7
          },
          "vivaVoce": 22,
          "totalMarks": 87
        },
        "2023CS0026": {
          "name": "Tejaswini R. More",
          "urn": "2023CS0026",
          "isLeader": false,
          "criteriaScores": {
            "crit_p7_1": 5,
            "crit_p7_2": 5,
            "crit_p7_3": 5,
            "crit_p7_4": 4,
            "crit_p7_5": 4,
            "crit_p7_6": 5,
            "crit_p7_7": 5,
            "crit_p7_8": 5,
            "crit_p7_9": 4
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0027": {
          "name": "Saurabh P. Pawar",
          "urn": "2023CS0027",
          "isLeader": false,
          "criteriaScores": {
            "crit_p7_1": 5,
            "crit_p7_2": 5,
            "crit_p7_3": 5,
            "crit_p7_4": 3,
            "crit_p7_5": 3,
            "crit_p7_6": 5,
            "crit_p7_7": 5,
            "crit_p7_8": 5,
            "crit_p7_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.1,
            "progress1": 9.1,
            "progress2": 13.7,
            "progress3": 13.7,
            "report": 22.8
          },
          "vivaVoce": 23,
          "totalMarks": 91
        },
        "2023CS0028": {
          "name": "Aditi K. Chavan",
          "urn": "2023CS0028",
          "isLeader": false,
          "criteriaScores": {
            "crit_p7_1": 4,
            "crit_p7_2": 4,
            "crit_p7_3": 4,
            "crit_p7_4": 3,
            "crit_p7_5": 3,
            "crit_p7_6": 4,
            "crit_p7_7": 4,
            "crit_p7_8": 4,
            "crit_p7_9": 3
          },
          "parameterMarks": {
            "synopsis": 7.3,
            "progress1": 7.3,
            "progress2": 11,
            "progress3": 11,
            "report": 18.3
          },
          "vivaVoce": 18,
          "totalMarks": 73
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Synthesizing ultra-low power quantized recurrent neural networks executing under 50 microwatts on energy-harvesting piezoelectric sensor motes to detect sub-surface composite delamination in rotating wind turbine blades.",
    "mappedSDGs": [
      "SDG 7",
      "SDG 9",
      "SDG 12",
      "SDG 13"
    ],
    "factorsConsidered": [
      "Environment",
      "Sustainability",
      "Safety",
      "Cost"
    ],
    "projectTypes": [
      "Product",
      "Application"
    ],
    "submittedAt": "2026-11-16T12:42:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-008",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "AI-Powered Assistive Smart Eyewear for Visually Impaired Spatial Navigation",
    "guideName": "Prof. Sunita R. Jadhav",
    "guideEmail": "sjadhav@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Digvijay S. Bhosale",
      "urn": "2023CS0029",
      "email": "digvijaysbhosale@adcet.in",
      "mobile": "9822011228"
    },
    "teamMembers": [
      {
        "name": "Priyanka N. Yadav",
        "urn": "2023CS0030",
        "email": "priyankanyadav@adcet.in",
        "mobile": "9822011229"
      },
      {
        "name": "Aditya V. Mane",
        "urn": "2023CS0031",
        "email": "adityavmane@adcet.in",
        "mobile": "9822011230"
      },
      {
        "name": "Komal S. Salunkhe",
        "urn": "2023CS0032",
        "email": "komalssalunkhe@adcet.in",
        "mobile": "9822011231"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO5",
      "PO6",
      "PO8",
      "PO9"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p8_1",
          "title": "Visual Impairment Spatial Geometry & Kinematic Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p8_2",
          "title": "Pedestrian Dynamic Obstacle & Depth Trajectory Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p8_3",
          "title": "Binaural 3D Audio & Tactile Feedback Subsystem Design",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p8_4",
          "title": "YOLO-v8 Nano Embedded Quantization on Raspberry Pi Zero",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p8_5",
          "title": "Universal Assistive Mobility & Public Space Accessibility",
          "mappedOutcome": "PO6, PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6",
            "PO5"
          ]
        },
        {
          "id": "crit_p8_6",
          "title": "Edge Computer Vision & Real-Time Sensors (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p8_7",
          "title": "Human-Centered Assistive Device Team Prototyping",
          "mappedOutcome": "PO8, PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8",
            "PO9"
          ]
        },
        {
          "id": "crit_p8_8",
          "title": "Ergonomic Assistive Product Validation (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p8_9",
          "title": "Accessibility User Demonstration & Mobility Trial Report",
          "mappedOutcome": "PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO9"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Prof. Sunita R. Jadhav",
      "students": {
        "2023CS0029": {
          "name": "Digvijay S. Bhosale",
          "urn": "2023CS0029",
          "isLeader": true,
          "criteriaScores": {
            "crit_p8_1": 4,
            "crit_p8_2": 4,
            "crit_p8_3": 4,
            "crit_p8_4": 5,
            "crit_p8_5": 5,
            "crit_p8_6": 4,
            "crit_p8_7": 4,
            "crit_p8_8": 4,
            "crit_p8_9": 4
          },
          "parameterMarks": {
            "synopsis": 8.4,
            "progress1": 8.4,
            "progress2": 12.7,
            "progress3": 12.7,
            "report": 21.1
          },
          "vivaVoce": 21,
          "totalMarks": 84
        },
        "2023CS0030": {
          "name": "Priyanka N. Yadav",
          "urn": "2023CS0030",
          "isLeader": false,
          "criteriaScores": {
            "crit_p8_1": 5,
            "crit_p8_2": 5,
            "crit_p8_3": 5,
            "crit_p8_4": 4,
            "crit_p8_5": 4,
            "crit_p8_6": 5,
            "crit_p8_7": 5,
            "crit_p8_8": 5,
            "crit_p8_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        },
        "2023CS0031": {
          "name": "Aditya V. Mane",
          "urn": "2023CS0031",
          "isLeader": false,
          "criteriaScores": {
            "crit_p8_1": 5,
            "crit_p8_2": 5,
            "crit_p8_3": 5,
            "crit_p8_4": 5,
            "crit_p8_5": 5,
            "crit_p8_6": 5,
            "crit_p8_7": 5,
            "crit_p8_8": 5,
            "crit_p8_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0032": {
          "name": "Komal S. Salunkhe",
          "urn": "2023CS0032",
          "isLeader": false,
          "criteriaScores": {
            "crit_p8_1": 3,
            "crit_p8_2": 3,
            "crit_p8_3": 3,
            "crit_p8_4": 3,
            "crit_p8_5": 3,
            "crit_p8_6": 3,
            "crit_p8_7": 3,
            "crit_p8_8": 3,
            "crit_p8_9": 3
          },
          "parameterMarks": {
            "synopsis": 6,
            "progress1": 6,
            "progress2": 9,
            "progress3": 9,
            "report": 15
          },
          "vivaVoce": 15,
          "totalMarks": 60
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Integrating spatial depth estimation, tactile audio feedback, and dynamic obstacle trajectory prediction into wearable low-weight smart glasses operating at 30 FPS with sub-meter localization in unmapped indoor and outdoor pedestrian environments.",
    "mappedSDGs": [
      "SDG 3",
      "SDG 9",
      "SDG 10",
      "SDG 11"
    ],
    "factorsConsidered": [
      "Safety",
      "Ethics",
      "Cost"
    ],
    "projectTypes": [
      "Product",
      "Application"
    ],
    "submittedAt": "2026-11-16T12:59:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-009",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Quantum Annealing Optimization for Dynamic Multi-Modal Urban Traffic Routing",
    "guideName": "Dr. Vikas T. Shinde",
    "guideEmail": "vshinde@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Rushikesh M. Patil",
      "urn": "2023CS0033",
      "email": "rushikeshmpatil@adcet.in",
      "mobile": "9822011232"
    },
    "teamMembers": [
      {
        "name": "Gauri S. Kulkarni",
        "urn": "2023CS0034",
        "email": "gauriskulkarni@adcet.in",
        "mobile": "9822011233"
      },
      {
        "name": "Vaibhav D. Shinde",
        "urn": "2023CS0035",
        "email": "vaibhavdshinde@adcet.in",
        "mobile": "9822011234"
      },
      {
        "name": "Shweta R. Deshmukh",
        "urn": "2023CS0036",
        "email": "shwetardeshmukh@adcet.in",
        "mobile": "9822011235"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO5",
      "PO6",
      "PO11"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p9_1",
          "title": "Urban Graph Gridlock & QUBO Formulation Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p9_2",
          "title": "Multi-Modal Commute Bottleneck & Congestion Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p9_3",
          "title": "Hybrid Quantum-Classical Routing Algorithm Architecture",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p9_4",
          "title": "D-Wave Ocean SDK Simulated Annealing Benchmark Trials",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p9_5",
          "title": "SUMO Microscopic Traffic Simulation Tool Usage",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        },
        {
          "id": "crit_p9_6",
          "title": "Vehicle Emission Reduction & Sustainable Smart Transit",
          "mappedOutcome": "PO6",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p9_7",
          "title": "Big-Data Traffic Telemetry & Cloud Dispatch (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        },
        {
          "id": "crit_p9_8",
          "title": "Intelligent Transportation Systems Implementation (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p9_9",
          "title": "Scaling to Mega-City Metros & Emerging Quantum Frameworks",
          "mappedOutcome": "PO11",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO11"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Vikas T. Shinde",
      "students": {
        "2023CS0033": {
          "name": "Rushikesh M. Patil",
          "urn": "2023CS0033",
          "isLeader": true,
          "criteriaScores": {
            "crit_p9_1": 4,
            "crit_p9_2": 4,
            "crit_p9_3": 4,
            "crit_p9_4": 5,
            "crit_p9_5": 5,
            "crit_p9_6": 5,
            "crit_p9_7": 4,
            "crit_p9_8": 4,
            "crit_p9_9": 4
          },
          "parameterMarks": {
            "synopsis": 8.7,
            "progress1": 8.7,
            "progress2": 13,
            "progress3": 13,
            "report": 21.7
          },
          "vivaVoce": 22,
          "totalMarks": 87
        },
        "2023CS0034": {
          "name": "Gauri S. Kulkarni",
          "urn": "2023CS0034",
          "isLeader": false,
          "criteriaScores": {
            "crit_p9_1": 5,
            "crit_p9_2": 5,
            "crit_p9_3": 5,
            "crit_p9_4": 4,
            "crit_p9_5": 4,
            "crit_p9_6": 4,
            "crit_p9_7": 5,
            "crit_p9_8": 5,
            "crit_p9_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0035": {
          "name": "Vaibhav D. Shinde",
          "urn": "2023CS0035",
          "isLeader": false,
          "criteriaScores": {
            "crit_p9_1": 5,
            "crit_p9_2": 5,
            "crit_p9_3": 5,
            "crit_p9_4": 5,
            "crit_p9_5": 3,
            "crit_p9_6": 5,
            "crit_p9_7": 5,
            "crit_p9_8": 5,
            "crit_p9_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        },
        "2023CS0036": {
          "name": "Shweta R. Deshmukh",
          "urn": "2023CS0036",
          "isLeader": false,
          "criteriaScores": {
            "crit_p9_1": 4,
            "crit_p9_2": 4,
            "crit_p9_3": 4,
            "crit_p9_4": 4,
            "crit_p9_5": 3,
            "crit_p9_6": 4,
            "crit_p9_7": 4,
            "crit_p9_8": 4,
            "crit_p9_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.8,
            "progress1": 7.8,
            "progress2": 11.7,
            "progress3": 11.7,
            "report": 19.4
          },
          "vivaVoce": 19,
          "totalMarks": 77
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Formulating Quadratic Unconstrained Binary Optimization (QUBO) models on hybrid quantum-classical solvers to alleviate urban congestion, dynamically synchronizing metro, bus, and autonomous vehicle fleets under stochastic peak demand and emergency gridlocks.",
    "mappedSDGs": [
      "SDG 9",
      "SDG 11",
      "SDG 13"
    ],
    "factorsConsidered": [
      "Environment",
      "Sustainability",
      "Cost"
    ],
    "projectTypes": [
      "Research",
      "Application"
    ],
    "submittedAt": "2026-11-16T12:16:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-010",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Self-Sovereign Identity and Verifiable Credentials for Academic Degree Verification",
    "guideName": "Prof. Mahesh P. Kadam",
    "guideEmail": "mkadam@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Ganesh B. Gaikwad",
      "urn": "2023CS0037",
      "email": "ganeshbgaikwad@adcet.in",
      "mobile": "9822011236"
    },
    "teamMembers": [
      {
        "name": "Madhuri K. Pawar",
        "urn": "2023CS0038",
        "email": "madhurikpawar@adcet.in",
        "mobile": "9822011237"
      },
      {
        "name": "Ajinkya S. More",
        "urn": "2023CS0039",
        "email": "ajinkyasmore@adcet.in",
        "mobile": "9822011238"
      },
      {
        "name": "Rupali V. Jadhav",
        "urn": "2023CS0040",
        "email": "rupalivjadhav@adcet.in",
        "mobile": "9822011239"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO7",
      "PO8",
      "PO9",
      "PO10"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p10_1",
          "title": "Academic Credential Fraud & W3C DID Standard Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p10_2",
          "title": "Selective Disclosure Cryptography & Revocation Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p10_3",
          "title": "Ethereum Smart Contract & IPFS Metadata Architecture",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p10_4",
          "title": "Zero-Knowledge Selective Disclosure Protocol Ethics",
          "mappedOutcome": "PO7",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO7"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p10_5",
          "title": "Institutional Issuer-Verifier Cross-Functional Teamwork",
          "mappedOutcome": "PO8",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8"
          ]
        },
        {
          "id": "crit_p10_6",
          "title": "Decentralized Web3 Ledger & Crypto Security (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p10_7",
          "title": "University Registrar Portal Usability & Interactive Demos",
          "mappedOutcome": "PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO9"
          ]
        },
        {
          "id": "crit_p10_8",
          "title": "Secure Enterprise Identity Architecture (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p10_9",
          "title": "Consortium Gas Cost Optimization & Verification Economics",
          "mappedOutcome": "PO10",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO10"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Prof. Mahesh P. Kadam",
      "students": {
        "2023CS0037": {
          "name": "Ganesh B. Gaikwad",
          "urn": "2023CS0037",
          "isLeader": true,
          "criteriaScores": {
            "crit_p10_1": 5,
            "crit_p10_2": 5,
            "crit_p10_3": 5,
            "crit_p10_4": 4,
            "crit_p10_5": 5,
            "crit_p10_6": 5,
            "crit_p10_7": 5,
            "crit_p10_8": 5,
            "crit_p10_9": 4
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        },
        "2023CS0038": {
          "name": "Madhuri K. Pawar",
          "urn": "2023CS0038",
          "isLeader": false,
          "criteriaScores": {
            "crit_p10_1": 5,
            "crit_p10_2": 5,
            "crit_p10_3": 5,
            "crit_p10_4": 5,
            "crit_p10_5": 5,
            "crit_p10_6": 5,
            "crit_p10_7": 5,
            "crit_p10_8": 5,
            "crit_p10_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0039": {
          "name": "Ajinkya S. More",
          "urn": "2023CS0039",
          "isLeader": false,
          "criteriaScores": {
            "crit_p10_1": 4,
            "crit_p10_2": 4,
            "crit_p10_3": 4,
            "crit_p10_4": 3,
            "crit_p10_5": 4,
            "crit_p10_6": 4,
            "crit_p10_7": 4,
            "crit_p10_8": 4,
            "crit_p10_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.8,
            "progress1": 7.8,
            "progress2": 11.7,
            "progress3": 11.7,
            "report": 19.4
          },
          "vivaVoce": 19,
          "totalMarks": 77
        },
        "2023CS0040": {
          "name": "Rupali V. Jadhav",
          "urn": "2023CS0040",
          "isLeader": false,
          "criteriaScores": {
            "crit_p10_1": 5,
            "crit_p10_2": 5,
            "crit_p10_3": 5,
            "crit_p10_4": 3,
            "crit_p10_5": 5,
            "crit_p10_6": 5,
            "crit_p10_7": 5,
            "crit_p10_8": 5,
            "crit_p10_9": 3
          },
          "parameterMarks": {
            "synopsis": 9.1,
            "progress1": 9.1,
            "progress2": 13.7,
            "progress3": 13.7,
            "report": 22.8
          },
          "vivaVoce": 23,
          "totalMarks": 91
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Architecting W3C-compliant Decentralized Identifiers (DIDs) and zero-knowledge selective credential disclosure on blockchain infrastructure, eliminating fraudulent degree verification delays while guaranteeing tamper-evident cryptographic provenance.",
    "mappedSDGs": [
      "SDG 4",
      "SDG 9",
      "SDG 16"
    ],
    "factorsConsidered": [
      "Ethics",
      "Safety",
      "Cost"
    ],
    "projectTypes": [
      "Application",
      "Product"
    ],
    "submittedAt": "2026-11-16T13:33:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-011",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Automated Wildfire Spread Prediction Using Multi-Spectral Satellite Imagery & Physics-Informed NNs",
    "guideName": "Dr. Amol B. Chavan",
    "guideEmail": "achavan@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Harshad P. Thorat",
      "urn": "2023CS0041",
      "email": "harshadpthorat@adcet.in",
      "mobile": "9822011240"
    },
    "teamMembers": [
      {
        "name": "Samruddhi M. Joshi",
        "urn": "2023CS0042",
        "email": "samruddhimjoshi@adcet.in",
        "mobile": "9822011241"
      },
      {
        "name": "Akshay S. Ghadge",
        "urn": "2023CS0043",
        "email": "akshaysghadge@adcet.in",
        "mobile": "9822011242"
      },
      {
        "name": "Kavita R. Nalawade",
        "urn": "2023CS0044",
        "email": "kavitarnalawade@adcet.in",
        "mobile": "9822011243"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO5",
      "PO6",
      "PO11"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p11_1",
          "title": "Wildfire Combustion Differential Equations & Spatial Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p11_2",
          "title": "Sentinel-2 Thermal Band & Vegetation Moisture Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p11_3",
          "title": "Physics-Informed Neural Network (PINN) Loss Architecture",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p11_4",
          "title": "Historical Forest Fire Spread Empirical Validation",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p11_5",
          "title": "Google Earth Engine & PyTorch Geometric Modern Tool Usage",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        },
        {
          "id": "crit_p11_6",
          "title": "Ecosystem Preservation & Wildland-Urban Safety",
          "mappedOutcome": "PO6",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p11_7",
          "title": "Satellite Spatial Analytics & Early Alert Cloud (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        },
        {
          "id": "crit_p11_8",
          "title": "Disaster Management & Climate Resilience System (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p11_9",
          "title": "Continuous Satellite Calibration & Climate Model Adaptation",
          "mappedOutcome": "PO11",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO11"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Amol B. Chavan",
      "students": {
        "2023CS0041": {
          "name": "Harshad P. Thorat",
          "urn": "2023CS0041",
          "isLeader": true,
          "criteriaScores": {
            "crit_p11_1": 5,
            "crit_p11_2": 5,
            "crit_p11_3": 5,
            "crit_p11_4": 4,
            "crit_p11_5": 4,
            "crit_p11_6": 4,
            "crit_p11_7": 5,
            "crit_p11_8": 5,
            "crit_p11_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0042": {
          "name": "Samruddhi M. Joshi",
          "urn": "2023CS0042",
          "isLeader": false,
          "criteriaScores": {
            "crit_p11_1": 5,
            "crit_p11_2": 5,
            "crit_p11_3": 5,
            "crit_p11_4": 5,
            "crit_p11_5": 5,
            "crit_p11_6": 5,
            "crit_p11_7": 5,
            "crit_p11_8": 5,
            "crit_p11_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0043": {
          "name": "Akshay S. Ghadge",
          "urn": "2023CS0043",
          "isLeader": false,
          "criteriaScores": {
            "crit_p11_1": 4,
            "crit_p11_2": 4,
            "crit_p11_3": 4,
            "crit_p11_4": 4,
            "crit_p11_5": 4,
            "crit_p11_6": 4,
            "crit_p11_7": 4,
            "crit_p11_8": 4,
            "crit_p11_9": 4
          },
          "parameterMarks": {
            "synopsis": 8,
            "progress1": 8,
            "progress2": 12,
            "progress3": 12,
            "report": 20
          },
          "vivaVoce": 20,
          "totalMarks": 80
        },
        "2023CS0044": {
          "name": "Kavita R. Nalawade",
          "urn": "2023CS0044",
          "isLeader": false,
          "criteriaScores": {
            "crit_p11_1": 5,
            "crit_p11_2": 5,
            "crit_p11_3": 5,
            "crit_p11_4": 5,
            "crit_p11_5": 5,
            "crit_p11_6": 5,
            "crit_p11_7": 5,
            "crit_p11_8": 5,
            "crit_p11_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Coupling physics-informed neural network differential equations with multi-spectral satellite thermal bands and real-time anemometer telemetry to predict volatile wildfire spread boundaries with 94% spatial fidelity under erratic wind shear.",
    "mappedSDGs": [
      "SDG 11",
      "SDG 13",
      "SDG 15"
    ],
    "factorsConsidered": [
      "Environment",
      "Sustainability",
      "Safety"
    ],
    "projectTypes": [
      "Research",
      "Application"
    ],
    "submittedAt": "2026-11-16T13:50:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-012",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Real-Time Sign Language Gesture-to-Speech Translation on Ultra-Low-Power Mobile NPU",
    "guideName": "Prof. Pallavi K. Mohite",
    "guideEmail": "pmohite@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Tushar V. Jagtap",
      "urn": "2023CS0045",
      "email": "tusharvjagtap@adcet.in",
      "mobile": "9822011244"
    },
    "teamMembers": [
      {
        "name": "Pranjali S. Mohite",
        "urn": "2023CS0046",
        "email": "pranjalismohite@adcet.in",
        "mobile": "9822011245"
      },
      {
        "name": "Chetan B. Kamble",
        "urn": "2023CS0047",
        "email": "chetanbkamble@adcet.in",
        "mobile": "9822011246"
      },
      {
        "name": "Ashwini V. Patil",
        "urn": "2023CS0048",
        "email": "ashwinivpatil@adcet.in",
        "mobile": "9822011247"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO5",
      "PO6",
      "PO8",
      "PO9"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p12_1",
          "title": "Indian Sign Language (ISL) Spatial Grammar & Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p12_2",
          "title": "Continuous 3D Hand Skeletal Trajectory Error Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p12_3",
          "title": "Spatial-Temporal GCN & CTC Phoneme Decoding Architecture",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p12_4",
          "title": "MediaPipe & Snapdragon Neural Processing Engine (SNPE)",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p12_5",
          "title": "Inclusive Communication for Hearing-Impaired Students",
          "mappedOutcome": "PO6, PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6",
            "PO5"
          ]
        },
        {
          "id": "crit_p12_6",
          "title": "Low-Latency Mobile AI Embedded Framework (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p12_7",
          "title": "Deaf Community Co-Design & Collaborative Prototyping",
          "mappedOutcome": "PO8, PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8",
            "PO9"
          ]
        },
        {
          "id": "crit_p12_8",
          "title": "Assistive Mobile Application Usability (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p12_9",
          "title": "Bilateral Communication Trial & User Experience Documentation",
          "mappedOutcome": "PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO9"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Prof. Pallavi K. Mohite",
      "students": {
        "2023CS0045": {
          "name": "Tushar V. Jagtap",
          "urn": "2023CS0045",
          "isLeader": true,
          "criteriaScores": {
            "crit_p12_1": 5,
            "crit_p12_2": 5,
            "crit_p12_3": 5,
            "crit_p12_4": 4,
            "crit_p12_5": 4,
            "crit_p12_6": 5,
            "crit_p12_7": 5,
            "crit_p12_8": 5,
            "crit_p12_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        },
        "2023CS0046": {
          "name": "Pranjali S. Mohite",
          "urn": "2023CS0046",
          "isLeader": false,
          "criteriaScores": {
            "crit_p12_1": 5,
            "crit_p12_2": 5,
            "crit_p12_3": 5,
            "crit_p12_4": 5,
            "crit_p12_5": 5,
            "crit_p12_6": 5,
            "crit_p12_7": 5,
            "crit_p12_8": 5,
            "crit_p12_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0047": {
          "name": "Chetan B. Kamble",
          "urn": "2023CS0047",
          "isLeader": false,
          "criteriaScores": {
            "crit_p12_1": 4,
            "crit_p12_2": 4,
            "crit_p12_3": 4,
            "crit_p12_4": 4,
            "crit_p12_5": 3,
            "crit_p12_6": 4,
            "crit_p12_7": 4,
            "crit_p12_8": 4,
            "crit_p12_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.8,
            "progress1": 7.8,
            "progress2": 11.7,
            "progress3": 11.7,
            "report": 19.4
          },
          "vivaVoce": 19,
          "totalMarks": 77
        },
        "2023CS0048": {
          "name": "Ashwini V. Patil",
          "urn": "2023CS0048",
          "isLeader": false,
          "criteriaScores": {
            "crit_p12_1": 3,
            "crit_p12_2": 3,
            "crit_p12_3": 3,
            "crit_p12_4": 5,
            "crit_p12_5": 5,
            "crit_p12_6": 3,
            "crit_p12_7": 3,
            "crit_p12_8": 3,
            "crit_p12_9": 3
          },
          "parameterMarks": {
            "synopsis": 6.9,
            "progress1": 6.9,
            "progress2": 10.3,
            "progress3": 10.3,
            "report": 17.2
          },
          "vivaVoce": 17,
          "totalMarks": 69
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Compressing spatial-temporal graph convolutional networks for continuous 3D hand and facial landmark tracking onto smartphone NPUs, enabling zero-latency bilateral communication for deaf communities without cloud tethering.",
    "mappedSDGs": [
      "SDG 4",
      "SDG 10",
      "SDG 11"
    ],
    "factorsConsidered": [
      "Ethics",
      "Cost",
      "Sustainability"
    ],
    "projectTypes": [
      "Product",
      "Application"
    ],
    "submittedAt": "2026-11-16T13:07:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-013",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Deep Reinforcement Learning for Energy-Efficient Hyper-Scale Cloud VM Consolidation",
    "guideName": "Dr. Hemant S. Salunkhe",
    "guideEmail": "hsalunkhe@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Kiran M. Shinde",
      "urn": "2023CS0049",
      "email": "kiranmshinde@adcet.in",
      "mobile": "9822011248"
    },
    "teamMembers": [
      {
        "name": "Bhagyashree A. Deshmukh",
        "urn": "2023CS0050",
        "email": "bhagyashreeadeshmukh@adcet.in",
        "mobile": "9822011249"
      },
      {
        "name": "Rohit S. Kadam",
        "urn": "2023CS0051",
        "email": "rohitskadam@adcet.in",
        "mobile": "9822011250"
      },
      {
        "name": "Pallavi R. More",
        "urn": "2023CS0052",
        "email": "pallavirmore@adcet.in",
        "mobile": "9822011251"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO5",
      "PO10",
      "PO11"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p13_1",
          "title": "Cloud Server Heat Transfer & Markov Decision Process Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p13_2",
          "title": "Workload Spike Analysis & SLA Violation Modeling",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p13_3",
          "title": "Multi-Agent Deep Q-Network Migration Policy Design",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p13_4",
          "title": "CloudSim Plus Workload Trace Empirical Investigation",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p13_5",
          "title": "Ray RLlib & Kubernetes Kube-Scheduler Integration",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        },
        {
          "id": "crit_p13_6",
          "title": "Cloud Telemetry & Real-Time Distributed Systems (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p13_7",
          "title": "Data Center Electricity Cost & PUE Financial Optimization",
          "mappedOutcome": "PO10",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO10"
          ]
        },
        {
          "id": "crit_p13_8",
          "title": "Sustainable Green Cloud Infrastructure Implementation (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p13_9",
          "title": "Hyperscale Dynamic Workload Lifelong Policy Adaptation",
          "mappedOutcome": "PO11",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO11"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Hemant S. Salunkhe",
      "students": {
        "2023CS0049": {
          "name": "Kiran M. Shinde",
          "urn": "2023CS0049",
          "isLeader": true,
          "criteriaScores": {
            "crit_p13_1": 5,
            "crit_p13_2": 5,
            "crit_p13_3": 5,
            "crit_p13_4": 4,
            "crit_p13_5": 4,
            "crit_p13_6": 5,
            "crit_p13_7": 4,
            "crit_p13_8": 5,
            "crit_p13_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0050": {
          "name": "Bhagyashree A. Deshmukh",
          "urn": "2023CS0050",
          "isLeader": false,
          "criteriaScores": {
            "crit_p13_1": 5,
            "crit_p13_2": 5,
            "crit_p13_3": 5,
            "crit_p13_4": 5,
            "crit_p13_5": 5,
            "crit_p13_6": 5,
            "crit_p13_7": 5,
            "crit_p13_8": 5,
            "crit_p13_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0051": {
          "name": "Rohit S. Kadam",
          "urn": "2023CS0051",
          "isLeader": false,
          "criteriaScores": {
            "crit_p13_1": 4,
            "crit_p13_2": 4,
            "crit_p13_3": 4,
            "crit_p13_4": 4,
            "crit_p13_5": 3,
            "crit_p13_6": 4,
            "crit_p13_7": 4,
            "crit_p13_8": 4,
            "crit_p13_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.8,
            "progress1": 7.8,
            "progress2": 11.7,
            "progress3": 11.7,
            "report": 19.4
          },
          "vivaVoce": 19,
          "totalMarks": 77
        },
        "2023CS0052": {
          "name": "Pallavi R. More",
          "urn": "2023CS0052",
          "isLeader": false,
          "criteriaScores": {
            "crit_p13_1": 5,
            "crit_p13_2": 5,
            "crit_p13_3": 5,
            "crit_p13_4": 5,
            "crit_p13_5": 5,
            "crit_p13_6": 5,
            "crit_p13_7": 3,
            "crit_p13_8": 5,
            "crit_p13_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Engineering multi-agent deep Q-networks for proactive live virtual machine migration in multi-tenant data centers, minimizing carbon kilowatt footprint and thermal hotspot degradation while strictly preserving SLA latencies.",
    "mappedSDGs": [
      "SDG 7",
      "SDG 9",
      "SDG 12",
      "SDG 13"
    ],
    "factorsConsidered": [
      "Environment",
      "Sustainability",
      "Cost"
    ],
    "projectTypes": [
      "Research",
      "Application"
    ],
    "submittedAt": "2026-11-16T14:24:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-014",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Smart Aquaponics IoT Ecosystem with Closed-Loop Bio-Nutrient Feedback Automation",
    "guideName": "Prof. Snehal V. Desai",
    "guideEmail": "sdesai@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Vinayak P. Pawar",
      "urn": "2023CS0053",
      "email": "vinayakppawar@adcet.in",
      "mobile": "9822011252"
    },
    "teamMembers": [
      {
        "name": "Deepali K. Chavan",
        "urn": "2023CS0054",
        "email": "deepalikchavan@adcet.in",
        "mobile": "9822011253"
      },
      {
        "name": "Amey S. Bhosale",
        "urn": "2023CS0055",
        "email": "ameysbhosale@adcet.in",
        "mobile": "9822011254"
      },
      {
        "name": "Monika N. Yadav",
        "urn": "2023CS0056",
        "email": "monikanyadav@adcet.in",
        "mobile": "9822011255"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO5",
      "PO6",
      "PO8",
      "PO10"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p14_1",
          "title": "Nitrifying Bacteria Dynamics & Water Chemistry Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p14_2",
          "title": "Fish Biomass Dissolved Oxygen Error Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p14_3",
          "title": "Closed-Loop PID Peristaltic Dosing System Architecture",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p14_4",
          "title": "ESP32 LoRaWAN & Grafana Microservice Sensor Pipeline",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p14_5",
          "title": "Zero-Waste Urban Agriculture & Freshwater Conservation",
          "mappedOutcome": "PO6, PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO6",
            "PO5"
          ]
        },
        {
          "id": "crit_p14_6",
          "title": "Smart IoT Firmware & Multi-Sensor Telemetry (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p14_7",
          "title": "Agri-Bio & Software Engineering Team Synergy",
          "mappedOutcome": "PO8",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO8"
          ]
        },
        {
          "id": "crit_p14_8",
          "title": "Commercial Urban Farm Deployment & Crop Yields (PSO2)",
          "mappedOutcome": "PSO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO2"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p14_9",
          "title": "Vertical Aquaponic Capital Investment & Yield ROI",
          "mappedOutcome": "PO10",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO10"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Prof. Snehal V. Desai",
      "students": {
        "2023CS0053": {
          "name": "Vinayak P. Pawar",
          "urn": "2023CS0053",
          "isLeader": true,
          "criteriaScores": {
            "crit_p14_1": 5,
            "crit_p14_2": 5,
            "crit_p14_3": 5,
            "crit_p14_4": 4,
            "crit_p14_5": 4,
            "crit_p14_6": 5,
            "crit_p14_7": 5,
            "crit_p14_8": 5,
            "crit_p14_9": 4
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0054": {
          "name": "Deepali K. Chavan",
          "urn": "2023CS0054",
          "isLeader": false,
          "criteriaScores": {
            "crit_p14_1": 5,
            "crit_p14_2": 5,
            "crit_p14_3": 5,
            "crit_p14_4": 5,
            "crit_p14_5": 5,
            "crit_p14_6": 5,
            "crit_p14_7": 5,
            "crit_p14_8": 5,
            "crit_p14_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0055": {
          "name": "Amey S. Bhosale",
          "urn": "2023CS0055",
          "isLeader": false,
          "criteriaScores": {
            "crit_p14_1": 4,
            "crit_p14_2": 4,
            "crit_p14_3": 4,
            "crit_p14_4": 4,
            "crit_p14_5": 4,
            "crit_p14_6": 4,
            "crit_p14_7": 4,
            "crit_p14_8": 4,
            "crit_p14_9": 4
          },
          "parameterMarks": {
            "synopsis": 8,
            "progress1": 8,
            "progress2": 12,
            "progress3": 12,
            "report": 20
          },
          "vivaVoce": 20,
          "totalMarks": 80
        },
        "2023CS0056": {
          "name": "Monika N. Yadav",
          "urn": "2023CS0056",
          "isLeader": false,
          "criteriaScores": {
            "crit_p14_1": 5,
            "crit_p14_2": 5,
            "crit_p14_3": 5,
            "crit_p14_4": 5,
            "crit_p14_5": 5,
            "crit_p14_6": 5,
            "crit_p14_7": 5,
            "crit_p14_8": 5,
            "crit_p14_9": 3
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Designing distributed sensor mesh and automated dosing actuators governed by predictive bio-chemical balance algorithms, recycling 98% water and optimizing nitrogen-ammonia conversions for sustainable urban vertical agriculture.",
    "mappedSDGs": [
      "SDG 2",
      "SDG 6",
      "SDG 12",
      "SDG 14"
    ],
    "factorsConsidered": [
      "Environment",
      "Sustainability",
      "Cost"
    ],
    "projectTypes": [
      "Product",
      "Application"
    ],
    "submittedAt": "2026-11-16T14:41:00.000Z"
  },
  {
    "id": "PRJ-2026-CSE-015",
    "academicYear": "2026-27",
    "semester": "Odd",
    "department": "Computer Science and Engineering",
    "projectTitle": "Zero-Day Malware Binary Disassembly and Behavioral Heuristic Sandbox via Transformers",
    "guideName": "Dr. Nitin R. Bhosale",
    "guideEmail": "nbhosale@adcet.in",
    "memberCount": 4,
    "leader": {
      "name": "Chinmay V. Mane",
      "urn": "2023CS0057",
      "email": "chinmayvmane@adcet.in",
      "mobile": "9822011256"
    },
    "teamMembers": [
      {
        "name": "Shital S. Salunkhe",
        "urn": "2023CS0058",
        "email": "shitalssalunkhe@adcet.in",
        "mobile": "9822011257"
      },
      {
        "name": "Yogesh M. Patil",
        "urn": "2023CS0059",
        "email": "yogeshmpatil@adcet.in",
        "mobile": "9822011258"
      },
      {
        "name": "Manasi S. Kulkarni",
        "urn": "2023CS0060",
        "email": "manasiskulkarni@adcet.in",
        "mobile": "9822011259"
      }
    ],
    "mappedPOs": [
      "PO1",
      "PO2",
      "PO3",
      "PO4",
      "PO5",
      "PO7",
      "PO9",
      "PO11"
    ],
    "mappedPSOs": [
      "PSO1",
      "PSO2"
    ],
    "rubrics": {
      "synopsis": [
        {
          "id": "crit_p15_1",
          "title": "x86/ARM Binary Obfuscation & Heuristic Sandboxing Scoping",
          "mappedOutcome": "PO1, PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO1",
            "PO2"
          ]
        },
        {
          "id": "crit_p15_2",
          "title": "Kernel Syscall Graph Pattern & Evasion Technique Analysis",
          "mappedOutcome": "PO2",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO2"
          ]
        }
      ],
      "progress1": [
        {
          "id": "crit_p15_3",
          "title": "Transformer Assembly Attention & Bytecode Pipeline Design",
          "mappedOutcome": "PO3, PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO3",
            "PSO1"
          ]
        },
        {
          "id": "crit_p15_4",
          "title": "Live Zero-Day Sample Sandbox Execution Investigation",
          "mappedOutcome": "PO4",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO4"
          ]
        }
      ],
      "progress2": [
        {
          "id": "crit_p15_5",
          "title": "Ghidra Decompiler & Cuckoo Sandbox Modern Tool Usage",
          "mappedOutcome": "PO5",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO5"
          ]
        },
        {
          "id": "crit_p15_6",
          "title": "Responsible Vulnerability Disclosure & Ethical Forensics",
          "mappedOutcome": "PO7",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO7"
          ]
        }
      ],
      "progress3": [
        {
          "id": "crit_p15_7",
          "title": "Automated CERT Threat Bulletin Generation & Demos",
          "mappedOutcome": "PO9",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO9"
          ]
        },
        {
          "id": "crit_p15_8",
          "title": "Enterprise Cyber Defense & Threat Intelligence (PSO1)",
          "mappedOutcome": "PSO1",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PSO1"
          ]
        }
      ],
      "report": [
        {
          "id": "crit_p15_9",
          "title": "Polymorphic Malware Mutation Lifelong Tracking Models (PSO2)",
          "mappedOutcome": "PO11",
          "scale": {
            "1": "Inadequate / minimal technical execution.",
            "2": "Developing / requires significant improvements.",
            "3": "Satisfactory / meets baseline criteria.",
            "4": "Proficient / strong execution and validation.",
            "5": "Exemplary / exceeds engineering standards."
          },
          "mappedOutcomes": [
            "PO11"
          ]
        }
      ]
    },
    "evaluationMarks": {
      "evaluatedAt": "2026-11-16T11:00:00.000Z",
      "evaluatedBy": "Dr. Nitin R. Bhosale",
      "students": {
        "2023CS0057": {
          "name": "Chinmay V. Mane",
          "urn": "2023CS0057",
          "isLeader": true,
          "criteriaScores": {
            "crit_p15_1": 5,
            "crit_p15_2": 5,
            "crit_p15_3": 5,
            "crit_p15_4": 4,
            "crit_p15_5": 4,
            "crit_p15_6": 4,
            "crit_p15_7": 5,
            "crit_p15_8": 5,
            "crit_p15_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.3,
            "progress1": 9.3,
            "progress2": 14,
            "progress3": 14,
            "report": 23.3
          },
          "vivaVoce": 23,
          "totalMarks": 93
        },
        "2023CS0058": {
          "name": "Shital S. Salunkhe",
          "urn": "2023CS0058",
          "isLeader": false,
          "criteriaScores": {
            "crit_p15_1": 5,
            "crit_p15_2": 5,
            "crit_p15_3": 5,
            "crit_p15_4": 5,
            "crit_p15_5": 5,
            "crit_p15_6": 5,
            "crit_p15_7": 5,
            "crit_p15_8": 5,
            "crit_p15_9": 5
          },
          "parameterMarks": {
            "synopsis": 10,
            "progress1": 10,
            "progress2": 15,
            "progress3": 15,
            "report": 25
          },
          "vivaVoce": 25,
          "totalMarks": 100
        },
        "2023CS0059": {
          "name": "Yogesh M. Patil",
          "urn": "2023CS0059",
          "isLeader": false,
          "criteriaScores": {
            "crit_p15_1": 4,
            "crit_p15_2": 4,
            "crit_p15_3": 4,
            "crit_p15_4": 4,
            "crit_p15_5": 3,
            "crit_p15_6": 4,
            "crit_p15_7": 4,
            "crit_p15_8": 4,
            "crit_p15_9": 4
          },
          "parameterMarks": {
            "synopsis": 7.8,
            "progress1": 7.8,
            "progress2": 11.7,
            "progress3": 11.7,
            "report": 19.4
          },
          "vivaVoce": 19,
          "totalMarks": 77
        },
        "2023CS0060": {
          "name": "Manasi S. Kulkarni",
          "urn": "2023CS0060",
          "isLeader": false,
          "criteriaScores": {
            "crit_p15_1": 5,
            "crit_p15_2": 5,
            "crit_p15_3": 5,
            "crit_p15_4": 5,
            "crit_p15_5": 5,
            "crit_p15_6": 3,
            "crit_p15_7": 5,
            "crit_p15_8": 5,
            "crit_p15_9": 5
          },
          "parameterMarks": {
            "synopsis": 9.6,
            "progress1": 9.6,
            "progress2": 14.3,
            "progress3": 14.3,
            "report": 23.9
          },
          "vivaVoce": 24,
          "totalMarks": 96
        }
      }
    },
    "isComplexProblem": "Yes",
    "problemDefinition": "Training attention-based intermediate representation disassembly models to deobfuscate polymorphic rootkits, reconstructing dynamic API control-flow graphs in isolated kernel sandboxes with sub-second threat classification.",
    "mappedSDGs": [
      "SDG 9",
      "SDG 16"
    ],
    "factorsConsidered": [
      "Safety",
      "Ethics",
      "Cost"
    ],
    "projectTypes": [
      "Research",
      "Application"
    ],
    "submittedAt": "2026-11-16T14:58:00.000Z"
  }
];

// Data storage helpers with Centralized Server Synchronization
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
  // 1. Immediately persist to localStorage for instant local reactivity
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));

  // 2. Asynchronously synchronize with Central Intranet / Internet Server API if available
  if (typeof fetch !== 'undefined') {
    fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projects)
    }).then(res => {
      if (res.ok) {
        return res.json();
      }
    }).then(data => {
      if (data && data.success) {
        // Broadcast local storage update event for any other open tabs
        window.dispatchEvent(new Event('storage'));
      }
    }).catch(err => {
      // Quietly fallback to localStorage if server API endpoint is not active
      console.debug('[Sync] Central server not reached; using local storage:', err.message);
    });
  }
}

// Background sync to pull updates made from other systems on the network
async function syncWithCentralServer(onUpdatedCallback) {
  if (typeof fetch === 'undefined') return;
  try {
    const res = await fetch('/api/projects', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.success && Array.isArray(data.projects) && data.projects.length > 0) {
      const localProjects = getStoredProjects();
      const localStr = JSON.stringify(localProjects);
      const serverStr = JSON.stringify(data.projects);

      if (localStr !== serverStr) {
        localStorage.setItem(STORAGE_KEY, serverStr);
        localStorage.setItem(DB_VERSION_KEY, CURRENT_DB_VERSION);
        if (typeof onUpdatedCallback === 'function') {
          onUpdatedCallback(data.projects);
        } else {
          window.dispatchEvent(new Event('storage'));
        }
      }
    }
  } catch (e) {
    console.debug('[Sync] Central sync check completed (standalone/offline mode):', e.message);
  }
}

function initStorage() {
  const currentVersion = localStorage.getItem(DB_VERSION_KEY);
  const projects = getStoredProjects();
  if (currentVersion !== CURRENT_DB_VERSION || projects.length < 15) {
    saveProjects(INITIAL_SAMPLE_PROJECTS);
    localStorage.setItem(DB_VERSION_KEY, CURRENT_DB_VERSION);
  }

  // Attempt initial sync with central server
  syncWithCentralServer();

  // Periodic background sync every 15 seconds to pull edits made on other computers
  if (typeof window !== 'undefined' && !window.__centralSyncIntervalStarted) {
    window.__centralSyncIntervalStarted = true;
    setInterval(() => {
      syncWithCentralServer();
    }, 15000);
  }
}

// Toast Notifications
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

// HTML escape helper
function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// =========================================================================
// OBE PO & PSO ATTAINMENT CALCULATION ENGINE
// =========================================================================

/**
 * Calculates PO/PSO attainment for a single project.
 * @param {Object} project - The project record
 * @param {string} outcomeCode - e.g. 'PO1', 'PO2', ..., 'PSO1'
 * @returns {Object|null} Attainment metrics
 */
function calculateSingleProjectOutcomeAttainment(project, outcomeCode) {
  if (!project) return null;

  const mappedCriteria = [];
  if (project.rubrics) {
    Object.entries(project.rubrics).forEach(([paramKey, criteriaList]) => {
      if (!Array.isArray(criteriaList)) return;
      criteriaList.forEach(c => {
        const outcomes = Array.isArray(c.mappedOutcomes) && c.mappedOutcomes.length > 0
          ? c.mappedOutcomes
          : (c.mappedOutcome ? String(c.mappedOutcome).split(/[,\s+/]+/).filter(Boolean) : []);
        if (outcomes.includes(outcomeCode)) {
          mappedCriteria.push({ paramKey, ...c });
        }
      });
    });
  }

  const isExplicitlyMapped = (project.mappedPOs || []).includes(outcomeCode) || (project.mappedPSOs || []).includes(outcomeCode);

  if (mappedCriteria.length === 0) {
    return {
      outcomeCode,
      status: isExplicitlyMapped ? 'mapped_without_criteria' : 'not_mapped',
      isMapped: isExplicitlyMapped,
      percentage: 0,
      scoreOut3: 0,
      level: 0,
      levelLabel: 'Not Mapped',
      benchmarkRate: 0,
      totalAssessments: 0,
      totalStudentsEvaluated: 0,
      studentsAboveTarget: 0,
      criteriaCount: 0,
      studentBreakdown: []
    };
  }

  if (!project.evaluationMarks || !project.evaluationMarks.students || Object.keys(project.evaluationMarks.students).length === 0) {
    return {
      outcomeCode,
      status: 'pending_marks',
      isMapped: true,
      percentage: 0,
      scoreOut3: 0,
      level: 0,
      levelLabel: 'Pending Marks',
      benchmarkRate: 0,
      totalAssessments: 0,
      totalStudentsEvaluated: 0,
      studentsAboveTarget: 0,
      criteriaCount: mappedCriteria.length,
      studentBreakdown: []
    };
  }

  const studentMarks = project.evaluationMarks.students;
  let totalScoreSum = 0;
  let totalAssessments = 0;
  const studentBreakdown = [];
  let studentsAboveTarget = 0;
  let totalStudentsEvaluated = 0;

  Object.values(studentMarks).forEach(st => {
    let studentSum = 0;
    let studentCritCount = 0;
    mappedCriteria.forEach(crit => {
      const score = st.criteriaScores ? parseFloat(st.criteriaScores[crit.id]) : NaN;
      if (!isNaN(score) && score >= 1 && score <= 5) {
        totalScoreSum += score;
        totalAssessments++;
        studentSum += score;
        studentCritCount++;
      }
    });
    if (studentCritCount > 0) {
      totalStudentsEvaluated++;
      const maxPossible = studentCritCount * 5;
      const studentPercentage = Math.round((studentSum / maxPossible) * 1000) / 10;
      // Philosophy: target is student getting more than 80% of marks (>= 80%)
      const isAboveTarget = studentPercentage >= 80;
      if (isAboveTarget) {
        studentsAboveTarget++;
      }
      studentBreakdown.push({
        urn: st.urn,
        name: st.name,
        avgRating: Math.round((studentSum / studentCritCount) * 10) / 10,
        percentage: studentPercentage,
        isAboveTarget
      });
    }
  });

  if (totalAssessments === 0 || totalStudentsEvaluated === 0) {
    return {
      outcomeCode,
      status: 'pending_marks',
      isMapped: true,
      percentage: 0,
      scoreOut3: 0,
      level: 0,
      levelLabel: 'Pending Marks',
      benchmarkRate: 0,
      totalAssessments: 0,
      totalStudentsEvaluated: 0,
      studentsAboveTarget: 0,
      criteriaCount: mappedCriteria.length,
      studentBreakdown: []
    };
  }

  // Assessment %: average % of marks achieved across student evaluations
  const percentage = Math.round((totalScoreSum / (totalAssessments * 5)) * 1000) / 10;
  // Target Benchmark Rate: % of students getting more than 80% of marks (>= 80%)
  const benchmarkRate = totalStudentsEvaluated > 0 ? Math.round((studentsAboveTarget / totalStudentsEvaluated) * 1000) / 10 : 0;

  // Attainment Philosophy (0 - 3 scale):
  // Level 1: 60% of students getting more than 80% marks -> Attainment = 1.00
  // Level 2: 70% of students getting more than 80% marks -> Attainment = 2.00
  // Level 3: 80% of students getting more than 80% marks -> Attainment = 3.00
  let level = 0;
  let levelLabel = 'Level 0 (Unattained)';
  let scoreOut3 = 0.00;

  if (benchmarkRate >= 80) {
    level = 3;
    levelLabel = 'Level 3 (High)';
    scoreOut3 = 3.00;
  } else if (benchmarkRate >= 70) {
    level = 2;
    levelLabel = 'Level 2 (Medium)';
    scoreOut3 = 2.00;
  } else if (benchmarkRate >= 60) {
    level = 1;
    levelLabel = 'Level 1 (Low)';
    scoreOut3 = 1.00;
  } else {
    level = 0;
    levelLabel = 'Level 0 (Unattained)';
    scoreOut3 = 0.00;
  }

  return {
    outcomeCode,
    status: 'evaluated',
    isMapped: true,
    percentage, // Assessment %
    scoreOut3, // Attainment (0-3)
    level, // Attainment Level (0-3)
    levelLabel,
    benchmarkRate, // % students scoring >= 80% marks
    targetMarkThreshold: 80, // Student Benchmark Criterion: >= 80%
    targetCohortRate: 80, // Cohort Benchmark: 80% students
    targetLevel: 3, // Target Level 3
    isTargetAttained: level >= 3,
    totalAssessments,
    totalStudentsEvaluated,
    studentsAboveTarget,
    criteriaCount: mappedCriteria.length,
    studentBreakdown
  };
}

/**
 * Calculates all PO and PSO attainments for a single project.
 * @param {Object} project - The project record
 * @returns {Object} { poAttainments, psoAttainments, mappedCount, evaluatedCount }
 */
function calculateProjectAllOutcomesAttainment(project) {
  const result = {
    poAttainments: {},
    psoAttainments: {},
    evaluatedCount: 0,
    mappedCount: 0
  };

  PO_DEFINITIONS.forEach(po => {
    const att = calculateSingleProjectOutcomeAttainment(project, po.code);
    if (att && att.isMapped) {
      result.poAttainments[po.code] = { poDefinition: po, ...att };
      result.mappedCount++;
      if (att.status === 'evaluated') result.evaluatedCount++;
    }
  });

  const psoList = DEPARTMENT_PSO_DEFINITIONS[project.department] || DEPARTMENT_PSO_DEFINITIONS['Computer Science and Engineering'] || [];
  psoList.forEach(pso => {
    const att = calculateSingleProjectOutcomeAttainment(project, pso.code);
    if (att && att.isMapped) {
      result.psoAttainments[pso.code] = { psoDefinition: pso, ...att };
      result.mappedCount++;
      if (att.status === 'evaluated') result.evaluatedCount++;
    }
  });

  return result;
}

/**
 * Calculates program-level PO and PSO attainments across a list of projects.
 * @param {Array} projectsList - Filtered array of projects
 * @param {string} departmentName - Department name
 * @returns {Object} Program outcome attainment matrix and summary metrics
 */
function calculateOverallOutcomeAttainments(projectsList, departmentName = '') {
  const dept = departmentName || (projectsList[0] && projectsList[0].department) || 'Computer Science and Engineering';
  const psoList = DEPARTMENT_PSO_DEFINITIONS[dept] || DEPARTMENT_PSO_DEFINITIONS['Computer Science and Engineering'] || [];
  
  const allOutcomes = [
    ...PO_DEFINITIONS.map(p => ({ ...p, type: 'PO' })),
    ...psoList.map(p => ({ ...p, type: 'PSO' }))
  ];

  const outcomesResult = {};
  const evaluatedProjectIds = new Set();

  projectsList.forEach(p => {
    if (p.evaluationMarks && p.evaluationMarks.students && Object.keys(p.evaluationMarks.students).length > 0) {
      evaluatedProjectIds.add(p.id);
    }
  });
  const totalEvaluatedProjects = evaluatedProjectIds.size;

  allOutcomes.forEach(outDef => {
    const code = outDef.code;
    const mappedProjects = [];
    const evaluatedProjects = [];

    projectsList.forEach(proj => {
      const projAtt = calculateSingleProjectOutcomeAttainment(proj, code);
      if (projAtt && projAtt.isMapped) {
        const item = {
          projectId: proj.id,
          projectTitle: proj.projectTitle,
          guideName: proj.guideName,
          status: projAtt.status,
          percentage: projAtt.percentage,
          scoreOut3: projAtt.scoreOut3,
          level: projAtt.level,
          levelLabel: projAtt.levelLabel,
          benchmarkRate: projAtt.benchmarkRate,
          totalAssessments: projAtt.totalAssessments,
          totalStudentsEvaluated: projAtt.totalStudentsEvaluated,
          studentsAboveTarget: projAtt.studentsAboveTarget,
          criteriaCount: projAtt.criteriaCount
        };
        mappedProjects.push(item);
        if (projAtt.status === 'evaluated') {
          evaluatedProjects.push(item);
        }
      }
    });

    if (mappedProjects.length === 0) {
      outcomesResult[code] = {
        definition: outDef,
        status: 'not_mapped',
        mappedProjectsCount: 0,
        evaluatedProjectsCount: 0,
        contributingProjects: [],
        overallPercentage: 0,
        overallScoreOut3: 0,
        overallBenchmarkRate: 0,
        overallLevel: 0,
        overallLevelLabel: 'Not Mapped'
      };
      return;
    }

    if (evaluatedProjects.length === 0) {
      outcomesResult[code] = {
        definition: outDef,
        status: 'pending_marks',
        mappedProjectsCount: mappedProjects.length,
        evaluatedProjectsCount: 0,
        contributingProjects: mappedProjects,
        overallPercentage: 0,
        overallScoreOut3: 0,
        overallBenchmarkRate: 0,
        overallLevel: 0,
        overallLevelLabel: 'Pending Marks'
      };
      return;
    }

    // Direct Project Assessment Average (%)
    const sumPct = evaluatedProjects.reduce((acc, p) => acc + p.percentage, 0);
    const overallPercentage = Math.round((sumPct / evaluatedProjects.length) * 10) / 10;

    // Direct Student Assessments Benchmark across all projects (% students getting >= 80% marks)
    const totalStudents = evaluatedProjects.reduce((acc, p) => acc + (p.totalStudentsEvaluated || 0), 0);
    const totalAboveTarget = evaluatedProjects.reduce((acc, p) => acc + (p.studentsAboveTarget || 0), 0);
    const overallBenchmarkRate = totalStudents > 0 ? Math.round((totalAboveTarget / totalStudents) * 1000) / 10 : 0;

    // Attainment Philosophy (0 - 3 scale):
    // Level 1: 60% of students getting more than 80% marks -> Attainment = 1.00
    // Level 2: 70% of students getting more than 80% marks -> Attainment = 2.00
    // Level 3: 80% of students getting more than 80% marks -> Attainment = 3.00
    let overallLevel = 0;
    let overallLevelLabel = 'Level 0 (Unattained)';
    let overallScoreOut3 = 0.00;

    if (overallBenchmarkRate >= 80) {
      overallLevel = 3;
      overallLevelLabel = 'Level 3 (High)';
      overallScoreOut3 = 3.00;
    } else if (overallBenchmarkRate >= 70) {
      overallLevel = 2;
      overallLevelLabel = 'Level 2 (Medium)';
      overallScoreOut3 = 2.00;
    } else if (overallBenchmarkRate >= 60) {
      overallLevel = 1;
      overallLevelLabel = 'Level 1 (Low)';
      overallScoreOut3 = 1.00;
    } else {
      overallLevel = 0;
      overallLevelLabel = 'Level 0 (Unattained)';
      overallScoreOut3 = 0.00;
    }

    // Also compute project-level average attainment score
    const sumProjectScores = evaluatedProjects.reduce((acc, p) => acc + (p.scoreOut3 || 0), 0);
    const projectAvgAttainment = evaluatedProjects.length > 0 
      ? Math.round((sumProjectScores / evaluatedProjects.length) * 100) / 100 
      : 0.00;

    outcomesResult[code] = {
      definition: outDef,
      status: 'evaluated',
      mappedProjectsCount: mappedProjects.length,
      evaluatedProjectsCount: evaluatedProjects.length,
      contributingProjects: mappedProjects,
      overallPercentage, // Direct Assessment %
      overallScoreOut3, // Direct Attainment (0-3 scale: 3.00, 2.00, 1.00, 0.00)
      overallBenchmarkRate, // % students scoring >= 80% marks
      targetMarkThreshold: 80, // Student Target Criterion: >= 80% marks
      targetCohortRate: 80, // Program Target Benchmark: 80% of students
      targetLevel: 3, // Department Target: Level 3
      isTargetAttained: overallLevel >= 3,
      totalStudents,
      totalAboveTarget,
      projectAvgAttainment, // Average attainment of contributing projects
      overallLevel, // Attainment Level (0-3)
      overallLevelLabel
    };
  });

  // Summary metrics
  const evaluatedPoList = Object.values(outcomesResult).filter(o => o.definition.type === 'PO' && o.status === 'evaluated');
  const evaluatedPsoList = Object.values(outcomesResult).filter(o => o.definition.type === 'PSO' && o.status === 'evaluated');

  const avgPoPercentage = evaluatedPoList.length > 0
    ? Math.round((evaluatedPoList.reduce((acc, o) => acc + o.overallPercentage, 0) / evaluatedPoList.length) * 10) / 10
    : 0;

  const avgPsoPercentage = evaluatedPsoList.length > 0
    ? Math.round((evaluatedPsoList.reduce((acc, o) => acc + o.overallPercentage, 0) / evaluatedPsoList.length) * 10) / 10
    : 0;

  const overallAvgScoreOut3 = evaluatedPoList.length > 0
    ? Math.round((evaluatedPoList.reduce((acc, o) => acc + o.overallScoreOut3, 0) / evaluatedPoList.length) * 100) / 100
    : 0;

  const psoAvgScoreOut3 = evaluatedPsoList.length > 0
    ? Math.round((evaluatedPsoList.reduce((acc, o) => acc + o.overallScoreOut3, 0) / evaluatedPsoList.length) * 100) / 100
    : 0;

  let overallAttainmentLevel = 1;
  let overallAttainmentLevelLabel = 'Level 1 (Low)';
  if (overallAvgScoreOut3 >= 2.5 || avgPoPercentage >= 80) {
    overallAttainmentLevel = 3;
    overallAttainmentLevelLabel = 'Level 3 (High)';
  } else if (overallAvgScoreOut3 >= 1.5 || avgPoPercentage >= 70) {
    overallAttainmentLevel = 2;
    overallAttainmentLevelLabel = 'Level 2 (Medium)';
  } else if (overallAvgScoreOut3 < 1.0) {
    overallAttainmentLevel = 0;
    overallAttainmentLevelLabel = 'Level 0 (Unattained)';
  }

  return {
    department: dept,
    totalProjectsCount: projectsList.length,
    evaluatedProjectsCount: totalEvaluatedProjects,
    outcomes: outcomesResult,
    summary: {
      avgPoPercentage,
      avgPsoPercentage,
      overallAvgScoreOut3,
      psoAvgScoreOut3,
      overallAttainmentLevel,
      overallAttainmentLevelLabel
    }
  };
}
