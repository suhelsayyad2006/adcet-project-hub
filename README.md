# Engineering Project Registration & OBE PO/PSO Mapping Portal

An institutional web application tailored for engineering colleges to streamline Capstone/Major Project registration by Project Guides and provide administrators with a real-time monitoring and management dashboard.

## 🌟 Architecture & Page Separation

The application is split into standalone, isolated pages with zero cross-navigation hyperlinks:

1. **Project Guide Entry Form:** [`index.html`](http://localhost:8000/index.html)
   - Dedicated for faculty project guides to submit student credentials, PO/PSO mappings, and rubric matrices.

2. **In-Semester Marks Entry Portal:** [`marks-entry.html`](http://localhost:8000/marks-entry.html)
   - Dedicated for faculty guides to score registered projects student-wise across all 5 rubric parameters (bitwise Level 1–5 scoring) and enter single 25-mark Viva Voce scores.
   - Live marks calculation scaled to 10, 10, 15, 15, 25, and Viva Voce 25 (Total: 100 Marks).

3. **Admin Management Dashboard:** [`dashboard.html`](http://localhost:8000/dashboard.html)
   - Dedicated solely for institutional administrators and OBE coordinators.
   - **Password Protected:** Requires administrative authentication before proceeding (`Adcet@123`).
   - Displays real-time evaluation status (`Marks Filled` with average / `Marks Not Yet Filled`) and full student marksheet breakdown in the View modal.

---

## 🌟 Key Functional Specifications

### 1. Rubric Matrix (100 Marks Total)
1. **Synopsis Presentation:** 10 Marks *(Minimum 1 Criterion Required)*
2. **Progress Presentation - I:** 10 Marks *(Minimum 1 Criterion Required)*
3. **Progress Presentation - II:** 15 Marks *(Minimum 1 Criterion Required)*
4. **Progress Presentation - III:** 15 Marks *(Minimum 1 Criterion Required)*
5. **Project Work Report:** 25 Marks *(Minimum 1 Criterion Required)*
6. **Viva Voce Examination:** 25 Marks *(Direct Comprehensive Assessment / No Rubric Required)*

### 🛡️ Non-Bypassable Validation Rules
- **Parameter Completeness:** Each of the first 5 parameters (Synopsis, Progress I, II, III, and Report) **must contain at least 1 criterion**. The form strictly blocks submission if any parameter has 0 criteria.
- **100% PO/PSO Coverage:** Every Program Outcome (PO 1–11) and Program Specific Outcome (PSO 1–2) selected in Section 4 **must appear in at least one criterion** across the 5 evaluation parameters.

### 2. Universal Program Outcomes (PO 1 to PO 11)
- Standard accredited NBA statements across all 11 POs (Engineering knowledge, Problem analysis, Design/development, Modern tool usage, Engineer & society, Ethics, Teamwork, Communication, Project management, Life-long learning).

### 3. Department-Specific Program Specific Outcomes (PSO 1 & PSO 2)
- Dynamically populated based on the chosen branch across all 10 engineering disciplines.

### 4. Admin Dashboard
- **Password Access Control:** Secured with `Adcet@123`.
- **Real-Time Filtering & Search:** Filter by Academic Year, Semester, and Department. Search across Group ID, Title, Guide Name, Student Name, and URN.
- **CSV Export:** Complete data download in Excel-ready format.
- **View Modal:** Full team credentials and complete Rubric Matrix inspection with single-record print functionality.
- **Secure Deletion:** Entry removal with safety confirmation modal.
- **Session Locking:** Allows the administrator to lock the dashboard and sign out at any time.

---

## 🚀 Access Details
- **Project Registration Form:** [http://localhost:8000/index.html](http://localhost:8000/index.html)
- **Student Marks Entry Portal:** [http://localhost:8000/marks-entry.html](http://localhost:8000/marks-entry.html)
- **Admin Dashboard:** [http://localhost:8000/dashboard.html](http://localhost:8000/dashboard.html) *(Password: `Adcet@123`)*
