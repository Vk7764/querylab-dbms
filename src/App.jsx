import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Database,
  Table2,
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Search,
  Plus,
  Trash2,
  BookOpen,
  HelpCircle,
  Volume2,
  VolumeX,
  Monitor,
  Smartphone,
  Check,
  X,
  Layers,
  Activity,
  Lock,
  Unlock,
  GitFork,
  Sliders,
  Code2,
  ArrowRight
} from 'lucide-react';

// ============================================================================
// 1. LAB THEMES (DARK DATABASE TERMINALS + CLASSROOM WHITEBOARD LIGHT)
// ============================================================================
const THEMES = {
  'db-cyan-dark': {
    id: 'db-cyan-dark',
    name: 'Database Cyan Dark',
    isLight: false,
    appBg: 'bg-[#050A12]',
    panelBg: 'bg-[#0A1322]',
    cardBg: 'bg-[#0F1B30]',
    border: 'border-slate-800/90',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-400',
    accentBg: 'bg-sky-500',
    accentText: 'text-sky-400',
    accentBorder: 'border-sky-500/40',
    activeStepBg: 'bg-sky-500/15 border-l-4 border-sky-400 text-sky-200',
    canvas: {
      bg: '#050A12',
      grid: 'rgba(56, 189, 248, 0.06)',
      surface: '#0E192D',
      nodeFill: '#12223D',
      nodeStroke: '#38BDF8',
      textPrimary: '#F1F5F9',
      textMuted: '#94A3B8',
      accent: '#38BDF8',
      warning: '#F59E0B',
      danger: '#F43F5E',
      success: '#10B981',
      purple: '#A855F7',
      edgeDefault: '#1E293B'
    }
  },
  'postgres-slate': {
    id: 'postgres-slate',
    name: 'Postgres Slate Blue',
    isLight: false,
    appBg: 'bg-[#07111E]',
    panelBg: 'bg-[#0C1A2E]',
    cardBg: 'bg-[#12243F]',
    border: 'border-blue-950',
    textPrimary: 'text-blue-50',
    textSecondary: 'text-blue-300/70',
    accentBg: 'bg-blue-500',
    accentText: 'text-blue-400',
    accentBorder: 'border-blue-500/40',
    activeStepBg: 'bg-blue-500/15 border-l-4 border-blue-400 text-blue-200',
    canvas: {
      bg: '#07111E',
      grid: 'rgba(96, 165, 250, 0.06)',
      surface: '#0F2038',
      nodeFill: '#162D4F',
      nodeStroke: '#60A5FA',
      textPrimary: '#EFF6FF',
      textMuted: '#93C5FD',
      accent: '#60A5FA',
      warning: '#FBBF24',
      danger: '#FB7185',
      success: '#34D399',
      purple: '#C084FC',
      edgeDefault: '#1E3A5F'
    }
  },
  'whiteboard-light': {
    id: 'whiteboard-light',
    name: 'Classroom Whiteboard Light',
    isLight: true,
    appBg: 'bg-slate-100',
    panelBg: 'bg-white',
    cardBg: 'bg-slate-50',
    border: 'border-slate-300',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    accentBg: 'bg-sky-600',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-600/40',
    activeStepBg: 'bg-amber-100 border-l-4 border-amber-600 text-slate-900 font-semibold',
    canvas: {
      bg: '#FFFFFF',
      grid: 'rgba(15, 23, 42, 0.05)',
      surface: '#F1F5F9',
      nodeFill: '#EFF6FF',
      nodeStroke: '#0284C7',
      textPrimary: '#0F172A',
      textMuted: '#475569',
      accent: '#0284C7',
      warning: '#D97706',
      danger: '#E11D48',
      success: '#059669',
      purple: '#7C3AED',
      edgeDefault: '#CBD5E1'
    }
  },
  'amber-sql': {
    id: 'amber-sql',
    name: 'Amber Terminal SQL',
    isLight: false,
    appBg: 'bg-[#090704]',
    panelBg: 'bg-[#120E08]',
    cardBg: 'bg-[#1B150C]',
    border: 'border-amber-950/90',
    textPrimary: 'text-amber-50',
    textSecondary: 'text-amber-200/70',
    accentBg: 'bg-amber-500',
    accentText: 'text-amber-400',
    accentBorder: 'border-amber-500/40',
    activeStepBg: 'bg-amber-500/15 border-l-4 border-amber-400 text-amber-200',
    canvas: {
      bg: '#090704',
      grid: 'rgba(245, 158, 11, 0.06)',
      surface: '#17120A',
      nodeFill: '#241B0E',
      nodeStroke: '#F59E0B',
      textPrimary: '#FFFBEB',
      textMuted: '#D97706',
      accent: '#F59E0B',
      warning: '#38BDF8',
      danger: '#F43F5E',
      success: '#10B981',
      purple: '#EC4899',
      edgeDefault: '#2E2313'
    }
  }
};

// ============================================================================
// 2. SAMPLE RELATIONAL DATABASE SCHEMA & TUPLES
// ============================================================================
const SAMPLE_DB = {
  STUDENTS: [
    { id: 101, name: 'Aarav', dept_id: 10, marks: 92, city: 'Patna' },
    { id: 102, name: 'Diya', dept_id: 20, marks: 84, city: 'Delhi' },
    { id: 103, name: 'Kabir', dept_id: 10, marks: 76, city: 'Mumbai' },
    { id: 104, name: 'Meera', dept_id: 30, marks: 95, city: 'Pune' },
    { id: 105, name: 'Rohan', dept_id: 20, marks: 68, city: 'Patna' },
    { id: 106, name: 'Ananya', dept_id: null, marks: 88, city: 'Kolkata' }
  ],
  DEPARTMENTS: [
    { dept_id: 10, dept_name: 'CSE', building: 'Turing Block' },
    { dept_id: 20, dept_name: 'ECE', building: 'Tesla Hall' },
    { dept_id: 30, dept_name: 'AI & DS', building: 'Shannon Lab' },
    { dept_id: 40, dept_name: 'Mech', building: 'Newton Wing' }
  ],
  COURSES: [
    { course_id: 'CS301', title: 'DBMS Systems', dept_id: 10, credits: 4 },
    { course_id: 'EC204', title: 'VLSI Design', dept_id: 20, credits: 4 },
    { course_id: 'AI402', title: 'Deep Learning', dept_id: 30, credits: 3 },
    { course_id: 'CS305', title: 'Operating Sys', dept_id: 10, credits: 4 }
  ],
  ENROLLMENTS: [
    { enroll_id: 1, student_id: 101, course_id: 'CS301', grade: 'A+' },
    { enroll_id: 2, student_id: 102, course_id: 'EC204', grade: 'A' },
    { enroll_id: 3, student_id: 103, course_id: 'CS305', grade: 'B+' },
    { enroll_id: 4, student_id: 104, course_id: 'AI402', grade: 'A+' },
    { enroll_id: 5, student_id: 101, course_id: 'CS305', grade: 'A' }
  ]
};

// ============================================================================
// 3. EIGHT PRE-BUILT DBMS SYLLABUS LAB EXPERIMENTS (4 UNITS)
// ============================================================================
const EXPERIMENTS = [
  {
    id: 'exp01',
    unit: 'Unit 1 — Relational Algebra & SQL Execution',
    shortTitle: 'Exp 01: SELECT, WHERE & Projection',
    title: 'Exp 01: SELECT, WHERE Filter & Projection (σ & π)',
    defaultSql: 'SELECT id, name, marks FROM STUDENTS WHERE marks > 80 ORDER BY marks DESC',
    formulas: [
      'Selection: σ_predicate(R) = { t ∈ R | predicate(t) = true }',
      'Projection: π_A1..Ak(R) = { t[A1..Ak] | t ∈ R }',
      'Pipeline Cost: I/O(Scan) + CPU(Filter σ + Sort τ)'
    ],
    howItWorks:
      'SQL queries execute bottom-up as a pipeline of relational algebra operators. First, Table Scan reads tuples from disk pages; Selection (σ) filters rows matching the WHERE predicate; Projection (π) extracts only the requested attributes.'
  },
  {
    id: 'exp02',
    unit: 'Unit 1 — Relational Algebra & SQL Execution',
    shortTitle: 'Exp 02: INNER vs LEFT OUTER JOIN',
    title: 'Exp 02: INNER JOIN vs LEFT OUTER JOIN Visualizer',
    defaultSql:
      'SELECT name, dept_name, marks FROM STUDENTS LEFT JOIN DEPARTMENTS ON STUDENTS.dept_id = DEPARTMENTS.dept_id',
    formulas: [
      'Theta Join: R ⋈_θ S = σ_θ(R × S)',
      'Left Outer Join: R ⟕ S preserves unmatched left tuples with NULLs',
      'Nested-Loop Cost: B_R + (|R| × B_S) pages'
    ],
    howItWorks:
      'INNER JOIN emits only pairs where STUDENTS.dept_id matches DEPARTMENTS.dept_id. Notice student Ananya (dept_id = NULL) is dropped in INNER JOIN, whereas LEFT OUTER JOIN preserves Ananya padded with NULL department columns.'
  },
  {
    id: 'exp03',
    unit: 'Unit 1 — Relational Algebra & SQL Execution',
    shortTitle: 'Exp 03: GROUP BY & HAVING Pipeline',
    title: 'Exp 03: GROUP BY Aggregation & HAVING Pipeline',
    defaultSql:
      'SELECT dept_name, COUNT(*) AS total, AVG(marks) AS avg_marks, MAX(marks) AS top_score FROM STUDENTS INNER JOIN DEPARTMENTS ON STUDENTS.dept_id = DEPARTMENTS.dept_id GROUP BY dept_name HAVING AVG(marks) > 78',
    formulas: [
      'Grouping Operator: γ_G; F(A)(R) partitions R by G',
      'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER aggregation',
      'Hash Aggregation Time: O(N) expected'
    ],
    howItWorks:
      'The GROUP BY operator (γ) hashes tuples into buckets by grouping key (dept_name), computes aggregate accumulators (COUNT, AVG, MAX) per bucket, and then applies HAVING to prune qualifying groups.'
  },
  {
    id: 'exp04',
    unit: 'Unit 2 — Storage Engine & B+ Tree Indexing',
    shortTitle: 'Exp 04: B+ Tree Insertion & Split',
    title: 'Exp 04: B+ Tree Index Insertion & Node Splitting (Order 4)',
    defaultSql: 'CREATE INDEX idx_student_id ON STUDENTS(id) USING BTREE;',
    formulas: [
      'Order M = 4 ⇒ Max Keys = M − 1 = 3, Min Keys = ⌈M/2⌉ − 1 = 1',
      'Leaf Split: Copy middle key up; maintain Next-Leaf sibling pointers',
      'Tree Height: h ≤ ⌈log_{⌈M/2⌉}(N)⌉ ⇒ O(log_B N) disk seeks'
    ],
    howItWorks:
      'B+ Trees store routing keys in internal nodes and all data pointers in sorted, doubly/singly linked leaf blocks. When a leaf exceeds 3 keys, it splits in half and promotes a copy of the middle key upward.'
  },
  {
    id: 'exp05',
    unit: 'Unit 2 — Storage Engine & B+ Tree Indexing',
    shortTitle: 'Exp 05: Table Scan vs B+ Index Seek',
    title: 'Exp 05: Full Table Scan (O(N)) vs B+ Tree Index Seek (O(log N))',
    defaultSql: 'EXPLAIN ANALYZE SELECT * FROM STUDENTS WHERE id = 104;',
    formulas: [
      'Full Table Scan I/O = N_pages (reads every data block sequentially)',
      'B+ Tree Index Seek I/O = Height(h) + 1 Data Page Fetch',
      'Speedup Ratio = N_pages / (h + 1)'
    ],
    howItWorks:
      'Without an index, the storage engine must perform a Full Table Scan across all 8 disk pages. With a B+ Tree Index, the query traverses 2 index levels and jumps directly to the target 4KB data page—saving 62.5% disk I/O!'
  },
  {
    id: 'exp06',
    unit: 'Unit 3 — Schema Design & Normalization',
    shortTitle: 'Exp 06: Normalization (1NF → 2NF → 3NF)',
    title: 'Exp 06: Step-by-Step Normalization (1NF → 2NF → 3NF)',
    defaultSql: '-- Decomposing UNF(StudentID, Name, DeptID, DeptName, Building, Courses)',
    formulas: [
      '1NF: Eliminate repeating groups; every attribute holds atomic values',
      '2NF: 1NF + No Partial Dependency (Non-prime attribute → proper subset of CK)',
      '3NF: 2NF + No Transitive Dependency (A → B and B → C ⇒ decompose B → C)'
    ],
    howItWorks:
      'Normalization eliminates insertion, update, and deletion anomalies by decomposing relations along functional dependencies (FDs) while preserving lossless-join and dependency preservation.'
  },
  {
    id: 'exp07',
    unit: 'Unit 4 — ACID Properties & Concurrency Control',
    shortTitle: 'Exp 07: ACID Atomicity & WAL Recovery',
    title: 'Exp 07: ACID Atomicity & WAL Rollback Recovery',
    defaultSql: 'BEGIN; UPDATE Accounts SET bal = bal - 5000 WHERE id = "A"; -- Crash!',
    formulas: [
      'WAL Rule: Write <Ti, X, OldVal, NewVal> to stable log BEFORE flushing page',
      'Atomicity: All operations commit, or UNDO log restores OldVal on crash',
      'Consistency Invariant: bal(A) + bal(B) = ₹32,000 before & after'
    ],
    howItWorks:
      'Under Write-Ahead Logging (WAL), every modification records before-image and after-image log records on disk before dirty buffer pages flush. If a power failure occurs mid-transaction, Recovery replays UNDO records backward.'
  },
  {
    id: 'exp08',
    unit: 'Unit 4 — ACID Properties & Concurrency Control',
    shortTitle: 'Exp 08: 2PL & Deadlock Detection',
    title: 'Exp 08: Two-Phase Locking (2PL) & Deadlock Detection',
    defaultSql: '-- Concurrent T1 & T2 acquiring S-Locks and X-Locks under Strict 2PL',
    formulas: [
      'Lock Compatibility: S-Lock + S-Lock = OK; any X-Lock conflicts with S or X',
      'Strict 2PL: Hold all X-Locks until COMMIT / ABORT (prevents cascading abort)',
      'Deadlock Cycle: T1 → T2 and T2 → T1 in Wait-For Graph ⇒ Abort Victim'
    ],
    howItWorks:
      'Strict Two-Phase Locking guarantees conflict serializability by acquiring locks during the Growing Phase and releasing them at Commit. When T1 and T2 mutually wait for each other’s X-Lock, the Deadlock Detector aborts the younger victim.'
  }
];

// ============================================================================
// 4. WEB AUDIO SYNTHESIZER (MUTED BY DEFAULT)
// ============================================================================
function useDbmsAudio(isMuted) {
  const ctxRef = useRef(null);

  const playCue = useCallback(
    (type = 'step') => {
      if (isMuted) return;
      try {
        if (!ctxRef.current) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          ctxRef.current = new AudioCtx();
        }
        const ctx = ctxRef.current;
        if (ctx.state === 'suspended') ctx.resume();

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        if (type === 'error' || type === 'deadlock') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(175, now);
          osc.frequency.linearRampToValueAtTime(125, now + 0.14);
        } else if (type === 'success' || type === 'commit') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.06);
          osc.frequency.setValueAtTime(783.99, now + 0.12);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(420, now);
        }

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.055, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      } catch {
        // Ignore restricted audio contexts
      }
    },
    [isMuted]
  );

  return playCue;
}

// ============================================================================
// 5. SQL PARSER & RELATIONAL EXECUTION PIPELINE ENGINE
// ============================================================================
function evaluatePredicate(row, clause) {
  if (!clause) return true;
  const parts = clause.split(/\s+AND\s+/i);
  return parts.every((part) => {
    const m = part.trim().match(/^([a-zA-Z0-9_.]+)\s*(=|!=|<>|>=|<=|>|<|LIKE)\s*(.+)$/i);
    if (!m) return true;
    const rawCol = m[1].includes('.') ? m[1].split('.')[1] : m[1];
    const op = m[2].toUpperCase();
    let valStr = m[3].trim().replace(/^['"]|['"]$/g, '');

    const rowKey = Object.keys(row).find((k) => k.toLowerCase() === rawCol.toLowerCase());
    if (!rowKey) return true;
    const cell = row[rowKey];
    if (cell === null || cell === undefined) return false;

    const numVal = Number(valStr);
    const isNum = !Number.isNaN(numVal) && typeof cell === 'number';
    const lhs = isNum ? cell : String(cell).toLowerCase();
    const rhs = isNum ? numVal : valStr.toLowerCase();

    if (op === '=') return lhs === rhs;
    if (op === '!=' || op === '<>') return lhs !== rhs;
    if (op === '>') return lhs > rhs;
    if (op === '>=') return lhs >= rhs;
    if (op === '<') return lhs < rhs;
    if (op === '<=') return lhs <= rhs;
    if (op === 'LIKE') {
      const pattern = rhs.replace(/%/g, '');
      return String(lhs).includes(pattern);
    }
    return true;
  });
}

function buildSqlPipelineSteps(sqlText) {
  const cleanSql = sqlText.replace(/;+$/, '').trim();
  const steps = [];

  // Extract SQL clauses via resilient regex
  const selectMatch = cleanSql.match(/SELECT\s+([\s\S]+?)\s+FROM\s+/i);
  const fromMatch = cleanSql.match(/FROM\s+([a-zA-Z0-9_]+)/i);
  const joinMatch = cleanSql.match(/(INNER\s+JOIN|LEFT\s+(?:OUTER\s+)?JOIN|JOIN)\s+([a-zA-Z0-9_]+)\s+ON\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)/i);
  const whereMatch = cleanSql.match(/WHERE\s+([\s\S]+?)(?=\s+GROUP\s+BY|\s+ORDER\s+BY|$)/i);
  const groupMatch = cleanSql.match(/GROUP\s+BY\s+([a-zA-Z0-9_.]+)/i);
  const havingMatch = cleanSql.match(/HAVING\s+([\s\S]+?)(?=\s+ORDER\s+BY|$)/i);
  const orderMatch = cleanSql.match(/ORDER\s+BY\s+([a-zA-Z0-9_.]+)(?:\s+(ASC|DESC))?/i);

  const baseTableName = (fromMatch ? fromMatch[1] : 'STUDENTS').toUpperCase();
  const baseRows = SAMPLE_DB[baseTableName] ? SAMPLE_DB[baseTableName].map((r) => ({ ...r })) : SAMPLE_DB.STUDENTS.map((r) => ({ ...r }));
  const joinType = joinMatch ? (joinMatch[1].toUpperCase().includes('LEFT') ? 'LEFT JOIN' : 'INNER JOIN') : null;
  const rightTableName = joinMatch ? joinMatch[2].toUpperCase() : null;
  const rightRows = rightTableName && SAMPLE_DB[rightTableName] ? SAMPLE_DB[rightTableName].map((r) => ({ ...r })) : [];
  const whereClause = whereMatch ? whereMatch[1].trim() : null;
  const groupCol = groupMatch ? (groupMatch[1].includes('.') ? groupMatch[1].split('.')[1] : groupMatch[1]) : null;
  const havingClause = havingMatch ? havingMatch[1].trim() : null;
  const orderCol = orderMatch ? (orderMatch[1].includes('.') ? orderMatch[1].split('.')[1] : orderMatch[1]) : null;
  const orderDir = orderMatch && orderMatch[2] ? orderMatch[2].toUpperCase() : 'ASC';
  const selectRaw = selectMatch ? selectMatch[1].trim() : '*';

  // Build Relational Algebra Formula & Plan Tree
  let relAlg = baseTableName;
  if (joinType && rightTableName) {
    const sym = joinType === 'LEFT JOIN' ? '⟕' : '⋈';
    relAlg = `(${baseTableName} ${sym} ${rightTableName})`;
  }
  if (whereClause) {
    relAlg = `σ_{${whereClause}} (${relAlg})`;
  }
  if (groupCol) {
    relAlg = `γ_{${groupCol}; ${selectRaw}} (${relAlg})`;
  } else if (selectRaw !== '*') {
    relAlg = `π_{${selectRaw}} (${relAlg})`;
  }

  const planNodes = [
    { id: 'scan', label: `Seq Scan: ${baseTableName}`, cost: `${baseRows.length} rows` },
    ...(joinType ? [{ id: 'join', label: `${joinType}: ${rightTableName}`, cost: `${baseRows.length * rightRows.length} probes` }] : []),
    ...(whereClause ? [{ id: 'filter', label: `Filter σ (${whereClause})`, cost: 'CPU O(N)' }] : []),
    ...(groupCol ? [{ id: 'group', label: `Hash Group γ (${groupCol})`, cost: 'O(N) buckets' }] : []),
    ...(orderCol ? [{ id: 'sort', label: `Sort τ (${orderCol} ${orderDir})`, cost: 'O(N log N)' }] : []),
    { id: 'project', label: `Project π (${selectRaw === '*' ? 'ALL' : selectRaw.slice(0, 22)})`, cost: 'Output' }
  ];

  let rowsScanned = baseRows.length;
  let diskPages = Math.ceil(baseRows.length / 2);

  // Step 1: Table Scan
  steps.push({
    activeStage: 'scan',
    tag: 'TABLE SCAN',
    explanation: `Full Table Scan on ${baseTableName}: Loaded ${baseRows.length} tuples from ${diskPages} disk buffer pages.`,
    relAlg,
    planNodes,
    metrics: { scanned: rowsScanned, diskIo: diskPages, output: baseRows.length, costMs: '0.42 ms' },
    resultTable: { title: `${baseTableName} (Scanned Buffer)`, rows: baseRows },
    visual: {
      type: 'sql_pipeline',
      stages: planNodes,
      activeStageId: 'scan',
      leftTable: { name: baseTableName, rows: baseRows, activeIdx: 0 },
      rightTable: joinType ? { name: rightTableName, rows: rightRows, activeIdx: -1 } : null,
      matchedPairs: [],
      outputPreview: baseRows.slice(0, 4)
    }
  });

  // Step 2: Join Execution (if present)
  let workingRows = [...baseRows];
  if (joinType && rightRows.length > 0) {
    const leftKeyRaw = joinMatch[3].includes('.') ? joinMatch[3].split('.')[1] : joinMatch[3];
    const rightKeyRaw = joinMatch[4].includes('.') ? joinMatch[4].split('.')[1] : joinMatch[4];
    rowsScanned += rightRows.length;
    diskPages += Math.ceil(rightRows.length / 2);

    const joinedRows = [];
    const matchedPairs = [];

    workingRows.forEach((lRow, lIdx) => {
      const lKey = Object.keys(lRow).find((k) => k.toLowerCase() === leftKeyRaw.toLowerCase());
      const lVal = lKey ? lRow[lKey] : null;
      let matched = false;

      rightRows.forEach((rRow, rIdx) => {
        const rKey = Object.keys(rRow).find((k) => k.toLowerCase() === rightKeyRaw.toLowerCase());
        const rVal = rKey ? rRow[rKey] : null;
        if (lVal !== null && lVal === rVal) {
          matched = true;
          matchedPairs.push({ lIdx, rIdx, isNullPad: false });
          joinedRows.push({ ...rRow, ...lRow });
        }
      });

      if (!matched && joinType === 'LEFT JOIN') {
        const nullRight = {};
        Object.keys(rightRows[0]).forEach((rk) => {
          if (!(rk in lRow)) nullRight[rk] = null;
        });
        matchedPairs.push({ lIdx, rIdx: -1, isNullPad: true });
        joinedRows.push({ ...nullRight, ...lRow });
      }
    });

    steps.push({
      activeStage: 'join',
      tag: joinType,
      explanation: `${joinType} on ${leftKeyRaw} = ${rightKeyRaw}: Matched ${
        matchedPairs.filter((p) => !p.isNullPad).length
      } pairs${joinType === 'LEFT JOIN' ? ' + preserved unmatched left tuples with NULLs' : ' (dropped unmatched NULL foreign keys)'}.`,
      relAlg,
      planNodes,
      metrics: { scanned: rowsScanned, diskIo: diskPages, output: joinedRows.length, costMs: '0.88 ms' },
      resultTable: { title: `${joinType} Intermediate Relation`, rows: joinedRows },
      visual: {
        type: 'sql_pipeline',
        stages: planNodes,
        activeStageId: 'join',
        leftTable: { name: baseTableName, rows: baseRows, activeIdx: -1 },
        rightTable: { name: rightTableName, rows: rightRows, activeIdx: -1 },
        matchedPairs,
        outputPreview: joinedRows.slice(0, 4)
      }
    });

    workingRows = joinedRows;
  }

  // Step 3: Filter σ (WHERE)
  if (whereClause) {
    const filtered = workingRows.filter((r) => evaluatePredicate(r, whereClause));
    steps.push({
      activeStage: 'filter',
      tag: 'FILTER σ',
      explanation: `Selection σ(${whereClause}): Evaluated ${workingRows.length} tuples → ${filtered.length} tuples satisfied predicate.`,
      relAlg,
      planNodes,
      metrics: { scanned: rowsScanned, diskIo: diskPages, output: filtered.length, costMs: '1.05 ms' },
      resultTable: { title: `Filtered Tuples (σ ${whereClause})`, rows: filtered },
      visual: {
        type: 'sql_pipeline',
        stages: planNodes,
        activeStageId: 'filter',
        leftTable: { name: baseTableName, rows: baseRows, activeIdx: -1 },
        rightTable: joinType ? { name: rightTableName, rows: rightRows, activeIdx: -1 } : null,
        matchedPairs: [],
        filterPassedCount: filtered.length,
        filterTotalCount: workingRows.length,
        outputPreview: filtered.slice(0, 4)
      }
    });
    workingRows = filtered;
  }

  // Step 4: Group By γ & Aggregates
  if (groupCol) {
    const actualGroupKey =
      workingRows.length > 0
        ? Object.keys(workingRows[0]).find((k) => k.toLowerCase() === groupCol.toLowerCase()) || groupCol
        : groupCol;

    const buckets = new Map();
    workingRows.forEach((row) => {
      const gVal = row[actualGroupKey] ?? 'NULL';
      if (!buckets.has(gVal)) buckets.set(gVal, []);
      buckets.get(gVal).push(row);
    });

    const selectItems = selectRaw.split(',').map((s) => s.trim());
    let groupedRows = [];

    buckets.forEach((groupTuples, gVal) => {
      const outObj = {};
      selectItems.forEach((item) => {
        const aliasMatch = item.match(/(.+?)\s+AS\s+([a-zA-Z0-9_]+)/i);
        const expr = aliasMatch ? aliasMatch[1].trim() : item;
        const alias = aliasMatch ? aliasMatch[2].trim() : expr;

        const aggMatch = expr.match(/^(COUNT|AVG|MAX|MIN|SUM)\s*\(\s*([a-zA-Z0-9_*]+)\s*\)$/i);
        if (aggMatch) {
          const fn = aggMatch[1].toUpperCase();
          const targetCol = aggMatch[2];
          if (fn === 'COUNT') {
            outObj[alias] = groupTuples.length;
          } else {
            const nums = groupTuples.map((t) => Number(t[targetCol])).filter((v) => !Number.isNaN(v));
            if (nums.length === 0) outObj[alias] = null;
            else if (fn === 'SUM') outObj[alias] = nums.reduce((a, b) => a + b, 0);
            else if (fn === 'AVG') outObj[alias] = Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1));
            else if (fn === 'MAX') outObj[alias] = Math.max(...nums);
            else if (fn === 'MIN') outObj[alias] = Math.min(...nums);
          }
        } else {
          outObj[alias] = gVal;
        }
      });
      groupedRows.push(outObj);
    });

    if (havingClause) {
      groupedRows = groupedRows.filter((gr) => {
        const m = havingClause.match(/(AVG|COUNT|MAX|MIN|SUM)\s*\(\s*([a-zA-Z0-9_*]+)\s*\)\s*(>=|<=|>|<|=)\s*(\d+(?:\.\d+)?)/i);
        if (!m) return evaluatePredicate(gr, havingClause);
        const fn = m[1].toLowerCase();
        const op = m[3];
        const threshold = Number(m[4]);
        const matchingCol = Object.keys(gr).find((k) => k.toLowerCase().includes(fn));
        if (!matchingCol) return true;
        const val = Number(gr[matchingCol]);
        if (op === '>') return val > threshold;
        if (op === '>=') return val >= threshold;
        if (op === '<') return val < threshold;
        if (op === '<=') return val <= threshold;
        if (op === '=') return val === threshold;
        return true;
      });
    }

    steps.push({
      activeStage: 'group',
      tag: 'GROUP BY γ',
      explanation: `Hash Aggregation γ(${actualGroupKey}): Partitioned rows into ${buckets.size} group buckets${
        havingClause ? ` and applied HAVING ${havingClause}` : ''
      }.`,
      relAlg,
      planNodes,
      metrics: { scanned: rowsScanned, diskIo: diskPages, output: groupedRows.length, costMs: '1.24 ms' },
      resultTable: { title: `Grouped Aggregate Result (γ ${actualGroupKey})`, rows: groupedRows },
      visual: {
        type: 'sql_pipeline',
        stages: planNodes,
        activeStageId: 'group',
        leftTable: { name: baseTableName, rows: baseRows, activeIdx: -1 },
        rightTable: joinType ? { name: rightTableName, rows: rightRows, activeIdx: -1 } : null,
        matchedPairs: [],
        outputPreview: groupedRows.slice(0, 4)
      }
    });

    workingRows = groupedRows;
  }

  // Step 5: Order By τ
  if (orderCol && workingRows.length > 0) {
    const actualOrderCol = Object.keys(workingRows[0]).find((k) => k.toLowerCase() === orderCol.toLowerCase());
    if (actualOrderCol) {
      workingRows = [...workingRows].sort((a, b) => {
        const va = a[actualOrderCol];
        const vb = b[actualOrderCol];
        if (va === vb) return 0;
        if (va === null) return 1;
        if (vb === null) return -1;
        const cmp = va > vb ? 1 : -1;
        return orderDir === 'DESC' ? -cmp : cmp;
      });

      steps.push({
        activeStage: 'sort',
        tag: `SORT ${orderDir}`,
        explanation: `Order By τ(${actualOrderCol} ${orderDir}): Sorted ${workingRows.length} output tuples in memory.`,
        relAlg,
        planNodes,
        metrics: { scanned: rowsScanned, diskIo: diskPages, output: workingRows.length, costMs: '1.36 ms' },
        resultTable: { title: `Sorted Relation (${actualOrderCol} ${orderDir})`, rows: workingRows },
        visual: {
          type: 'sql_pipeline',
          stages: planNodes,
          activeStageId: 'sort',
          leftTable: { name: baseTableName, rows: baseRows, activeIdx: -1 },
          rightTable: joinType ? { name: rightTableName, rows: rightRows, activeIdx: -1 } : null,
          matchedPairs: [],
          outputPreview: workingRows.slice(0, 4)
        }
      });
    }
  }

  // Step 6: Final Projection π
  let projectedRows = workingRows;
  if (!groupCol && selectRaw !== '*' && workingRows.length > 0) {
    const cols = selectRaw.split(',').map((c) => {
      const m = c.trim().match(/(.+?)\s+AS\s+([a-zA-Z0-9_]+)/i);
      const src = m ? m[1].trim() : c.trim();
      const cleanSrc = src.includes('.') ? src.split('.')[1] : src;
      const alias = m ? m[2].trim() : cleanSrc;
      return { src: cleanSrc, alias };
    });

    projectedRows = workingRows.map((row) => {
      const out = {};
      cols.forEach(({ src, alias }) => {
        const foundKey = Object.keys(row).find((k) => k.toLowerCase() === src.toLowerCase());
        out[alias] = foundKey ? row[foundKey] : null;
      });
      return out;
    });
  }

  steps.push({
    activeStage: 'project',
    tag: 'PROJECT π',
    toneMode: 'success',
    explanation: `Projection π(${selectRaw}): Query execution complete! Returned ${projectedRows.length} final result tuples.`,
    relAlg,
    planNodes,
    metrics: { scanned: rowsScanned, diskIo: diskPages, output: projectedRows.length, costMs: '1.42 ms' },
    resultTable: { title: `Final SQL Query Result (${projectedRows.length} rows)`, rows: projectedRows },
    visual: {
      type: 'sql_pipeline',
      stages: planNodes,
      activeStageId: 'project',
      leftTable: { name: baseTableName, rows: baseRows, activeIdx: -1 },
      rightTable: joinType ? { name: rightTableName, rows: rightRows, activeIdx: -1 } : null,
      matchedPairs: [],
      outputPreview: projectedRows.slice(0, 4)
    }
  });

  return steps;
}

// ============================================================================
// 6. ORDER-4 B+ TREE ENGINE (INSERTION, SPLITTING & INDEX SEEK)
// ============================================================================
function createInitialBPlusTree() {
  // Pre-populated Order-4 B+ Tree with keys [10, 20, 30, 40, 50, 60, 70]
  const leaf1 = { id: 'L1', isLeaf: true, keys: [10, 20], next: 'L2' };
  const leaf2 = { id: 'L2', isLeaf: true, keys: [30, 40], next: 'L3' };
  const leaf3 = { id: 'L3', isLeaf: true, keys: [50, 60, 70], next: null };
  const root = {
    id: 'R0',
    isLeaf: false,
    keys: [30, 50],
    children: [leaf1, leaf2, leaf3]
  };
  return root;
}

function cloneBTree(node) {
  if (!node) return null;
  if (node.isLeaf) {
    return { id: node.id, isLeaf: true, keys: [...node.keys], next: node.next };
  }
  return {
    id: node.id,
    isLeaf: false,
    keys: [...node.keys],
    children: node.children.map(cloneBTree)
  };
}

function collectAllLeafKeys(node) {
  if (!node) return [];
  if (node.isLeaf) return [...node.keys];
  return node.children.flatMap(collectAllLeafKeys);
}

function buildBPlusInsertSteps(rootNode, newKey) {
  const steps = [];
  const tree = cloneBTree(rootNode);
  const relAlg = `B+Tree_Insert(Order=4, Key=${newKey})`;
  const planNodes = [
    { id: 'root', label: 'Root Router Seek', cost: '1 Page I/O' },
    { id: 'leaf', label: 'Leaf Bucket Insert', cost: 'Sorted Insert' },
    { id: 'split', label: 'Overflow Split (≥4 keys)', cost: 'Promote Middle' }
  ];

  if (newKey === null || newKey === undefined) {
    const allKeys = collectAllLeafKeys(tree);
    steps.push({
      tag: 'READY',
      explanation: `Order-4 B+ Tree loaded with ${allKeys.length} sorted leaf keys. Insert a key (e.g. 45 or 80) to trigger node splitting!`,
      relAlg,
      planNodes,
      metrics: { scanned: 0, diskIo: 2, output: allKeys.length, costMs: '0.18 ms' },
      resultTable: {
        title: 'B+ Tree Leaf Data Blocks (Sorted Linked Chain)',
        rows: allKeys.map((k, idx) => ({ rid: `RID_${100 + idx}`, index_key: k, disk_page: `Page_${Math.floor(idx / 2) + 1}` }))
      },
      visual: { type: 'btree', root: cloneBTree(tree), activeIds: [], splitIds: [], foundKey: null, banner: null }
    });
    return steps;
  }

  // Step 1: Root-to-leaf traversal
  const path = [];
  let curr = tree;
  while (!curr.isLeaf) {
    path.push(curr);
    let idx = 0;
    while (idx < curr.keys.length && newKey >= curr.keys[idx]) idx++;
    steps.push({
      tag: 'INDEX SEEK',
      explanation: `At Internal Node [${curr.keys.join(' | ')}]: Key ${newKey} routes via child pointer P${idx}.`,
      relAlg,
      planNodes,
      metrics: { scanned: path.length, diskIo: path.length, output: 1, costMs: '0.25 ms' },
      resultTable: {
        title: 'B+ Tree Traversal Path',
        rows: path.map((p, i) => ({ level: i, node_id: p.id, routing_keys: p.keys.join(' | ') }))
      },
      visual: { type: 'btree', root: cloneBTree(tree), activeIds: [curr.id], splitIds: [], foundKey: null, banner: null }
    });
    curr = curr.children[idx];
  }

  // Check duplicate
  if (curr.keys.includes(newKey)) {
    steps.push({
      tag: 'EXISTS',
      explanation: `Key ${newKey} already exists in Leaf Block ${curr.id} [${curr.keys.join(', ')}].`,
      relAlg,
      planNodes,
      metrics: { scanned: path.length + 1, diskIo: path.length + 1, output: 1, costMs: '0.30 ms' },
      resultTable: {
        title: `Leaf Block ${curr.id}`,
        rows: curr.keys.map((k) => ({ leaf_id: curr.id, key: k }))
      },
      visual: { type: 'btree', root: cloneBTree(tree), activeIds: [curr.id], splitIds: [], foundKey: newKey, banner: null }
    });
    return steps;
  }

  // Insert into leaf in sorted order
  curr.keys.push(newKey);
  curr.keys.sort((a, b) => a - b);

  if (curr.keys.length <= 3) {
    const allKeys = collectAllLeafKeys(tree);
    steps.push({
      tag: 'INSERTED',
      toneMode: 'success',
      explanation: `Inserted key ${newKey} into Leaf ${curr.id} → [${curr.keys.join(', ')}]. No overflow (≤ 3 keys).`,
      relAlg,
      planNodes,
      metrics: { scanned: path.length + 1, diskIo: path.length + 2, output: allKeys.length, costMs: '0.34 ms' },
      resultTable: {
        title: 'Updated B+ Tree Leaf Entries',
        rows: allKeys.map((k, idx) => ({ rid: `RID_${100 + idx}`, index_key: k, status: k === newKey ? 'NEWLY INSERTED' : 'INDEXED' }))
      },
      visual: {
        type: 'btree',
        root: cloneBTree(tree),
        activeIds: [curr.id],
        splitIds: [],
        foundKey: newKey,
        banner: null,
        nextRoot: cloneBTree(tree)
      }
    });
    return steps;
  }

  // Leaf Overflow (4 keys) -> Split!
  steps.push({
    tag: 'LEAF OVERFLOW!',
    toneMode: 'error',
    explanation: `OVERFLOW in Leaf ${curr.id}: [${curr.keys.join(', ')}] has 4 keys (> Max 3). Splitting leaf & copying middle key ${curr.keys[2]} upward!`,
    relAlg,
    planNodes,
    metrics: { scanned: path.length + 1, diskIo: path.length + 3, output: collectAllLeafKeys(tree).length, costMs: '0.52 ms' },
    resultTable: {
      title: `Overflowing Leaf ${curr.id}`,
      rows: curr.keys.map((k, idx) => ({ slot: idx, key: k, role: idx === 2 ? 'PROMOTE COPY-UP' : idx < 2 ? 'LEFT LEAF' : 'RIGHT LEAF' }))
    },
    visual: {
      type: 'btree',
      root: cloneBTree(tree),
      activeIds: [],
      splitIds: [curr.id],
      foundKey: newKey,
      banner: `LEAF OVERFLOW (${curr.keys.join(', ')}): Splitting & Promoting Key ${curr.keys[2]}`
    }
  });

  // Perform recursive bottom-up split
  const midIdx = 2;
  const promotedKey = curr.keys[midIdx];
  const rightLeaf = {
    id: `L${Math.floor(Math.random() * 89) + 10}`,
    isLeaf: true,
    keys: curr.keys.slice(midIdx),
    next: curr.next
  };
  curr.keys = curr.keys.slice(0, midIdx);
  curr.next = rightLeaf.id;

  let keyToPush = promotedKey;
  let rightChild = rightLeaf;
  let finalRoot = tree;

  for (let i = path.length - 1; i >= 0; i--) {
    const parent = path[i];
    const insertPos = parent.children.indexOf(i === path.length - 1 ? curr : path[i + 1]) + 1;
    parent.keys.splice(insertPos - 1, 0, keyToPush);
    parent.children.splice(insertPos, 0, rightChild);

    if (parent.keys.length <= 3) {
      keyToPush = null;
      break;
    }

    // Internal node overflow (4 keys, 5 children)
    const intMid = 2;
    const upKey = parent.keys[intMid];
    const newRightInternal = {
      id: `I${Math.floor(Math.random() * 89) + 10}`,
      isLeaf: false,
      keys: parent.keys.slice(intMid + 1),
      children: parent.children.slice(intMid + 1)
    };
    parent.keys = parent.keys.slice(0, intMid);
    parent.children = parent.children.slice(0, intMid + 1);
    keyToPush = upKey;
    rightChild = newRightInternal;
  }

  if (keyToPush !== null) {
    finalRoot = {
      id: `R${Math.floor(Math.random() * 89) + 10}`,
      isLeaf: false,
      keys: [keyToPush],
      children: [tree, rightChild]
    };
  }

  const finalKeys = collectAllLeafKeys(finalRoot);
  steps.push({
    tag: 'SPLIT COMPLETE',
    toneMode: 'success',
    explanation: `Split complete! Key ${promotedKey} promoted into parent index; leaf sibling pointers updated cleanly.`,
    relAlg,
    planNodes,
    metrics: { scanned: path.length + 1, diskIo: path.length + 4, output: finalKeys.length, costMs: '0.68 ms' },
    resultTable: {
      title: 'Balanced B+ Tree Leaf Chain',
      rows: finalKeys.map((k, idx) => ({ rid: `RID_${100 + idx}`, index_key: k, status: k === newKey ? 'NEWLY INSERTED' : 'BALANCED' }))
    },
    visual: {
      type: 'btree',
      root: cloneBTree(finalRoot),
      activeIds: [curr.id, rightLeaf.id],
      splitIds: [],
      foundKey: newKey,
      banner: null,
      nextRoot: cloneBTree(finalRoot)
    }
  });

  return steps;
}

// ============================================================================
// 7. EXP 05: FULL TABLE SCAN O(N) VS B+ TREE INDEX SEEK O(log N)
// ============================================================================
function buildIndexVsScanSteps(targetId) {
  const pages = [
    { page: 0, ids: [101, 102] },
    { page: 1, ids: [103, 104] },
    { page: 2, ids: [105, 106] },
    { page: 3, ids: [107, 108] },
    { page: 4, ids: [109, 110] },
    { page: 5, ids: [111, 112] },
    { page: 6, ids: [113, 114] },
    { page: 7, ids: [115, 116] }
  ];
  const targetPage = Math.max(0, Math.min(7, Math.floor((targetId - 101) / 2)));
  const relAlg = `IndexSeek_{id=${targetId}}(STUDENTS) vs SeqScan(STUDENTS)`;
  const planNodes = [
    { id: 'btree', label: 'B+ Index Seek: 3 I/Os', cost: 'O(log N)' },
    { id: 'scan', label: `Seq Table Scan: ${targetPage + 1}–8 I/Os`, cost: 'O(N)' }
  ];

  const steps = [];
  for (let p = 0; p <= Math.max(targetPage, 4); p++) {
    const idxStep = Math.min(2, p); // 0: Root, 1: Leaf, 2: Direct Page Fetch
    const idxDone = p >= 2;
    const scanFound = p === targetPage;

    steps.push({
      tag: idxDone ? 'INDEX HIT!' : 'SEEKING...',
      toneMode: idxDone && scanFound ? 'success' : 'step',
      explanation: idxDone
        ? `B+ Index already fetched Page ${targetPage} in just 3 I/Os! Meanwhile Full Table Scan is still sequentially reading Page ${p}...`
        : `Step ${p + 1}: B+ Index traverses ${p === 0 ? 'Root Node' : 'Leaf Block'} while Seq Scan reads Disk Page ${p}.`,
      relAlg,
      planNodes,
      metrics: {
        scanned: (p + 1) * 2,
        diskIo: idxDone ? 3 : idxStep + 1,
        output: idxDone ? 1 : 0,
        costMs: idxDone ? '0.19 ms (Index)' : '0.85 ms (Scan)'
      },
      resultTable: {
        title: 'I/O Cost Benchmark: B+ Tree Index vs Full Table Scan',
        rows: [
          {
            access_method: 'B+ Tree Index Seek (O(log N))',
            pages_read: idxDone ? 3 : idxStep + 1,
            target_page: `Page_${targetPage}`,
            status: idxDone ? 'FOUND (62.5% Fewer I/Os)' : 'TRAVERSING INDEX'
          },
          {
            access_method: 'Full Table Scan (O(N))',
            pages_read: p + 1,
            target_page: `Page_${targetPage}`,
            status: p >= targetPage ? `FOUND AT PAGE ${targetPage}` : `SCANNING PAGE ${p}...`
          }
        ]
      },
      visual: {
        type: 'scan_vs_index',
        pages,
        targetId,
        targetPage,
        scanCurrentPage: p,
        indexPhase: idxStep
      }
    });
  }

  return steps;
}

// ============================================================================
// 8. EXP 06: STEP-BY-STEP NORMALIZATION (UNF -> 1NF -> 2NF -> 3NF)
// ============================================================================
function buildNormalizationSteps(targetStage = '3NF') {
  const allStages = [
    {
      stage: 'UNF',
      tag: 'UNF (RAW)',
      title: 'Unnormalized Form (UNF) — Repeating Groups Anomaly',
      explanation:
        'UNF violates atomicity: Courses_List stores multiple comma-separated values ("CS301, CS305") inside a single cell, causing update and query anomalies.',
      relAlg: 'UNF(StudentID, Name, DeptID, DeptName, Building, {Courses})',
      planNodes: [
        { id: 'unf', label: 'UNF: Repeating Groups', cost: 'Non-Atomic' },
        { id: '1nf', label: '1NF: Atomic Tuples', cost: 'Composite PK' }
      ],
      metrics: { scanned: 3, diskIo: 2, output: 1, costMs: 'Anomaly Risk: HIGH' },
      tables: [
        {
          name: 'Student_Courses_UNF (Unnormalized)',
          pk: ['StudentID'],
          fk: [],
          rows: [
            { StudentID: 101, Name: 'Aarav', DeptID: 10, DeptName: 'CSE', Building: 'Turing', Courses: 'CS301, CS305' },
            { StudentID: 102, Name: 'Diya', DeptID: 20, DeptName: 'ECE', Building: 'Tesla', Courses: 'EC204' },
            { StudentID: 104, Name: 'Meera', DeptID: 30, DeptName: 'AI & DS', Building: 'Shannon', Courses: 'AI402, CS301' }
          ]
        }
      ],
      fdNote: 'Repeating Group: {Courses} contains multi-valued sets.'
    },
    {
      stage: '1NF',
      tag: '1NF (ATOMIC)',
      title: 'First Normal Form (1NF) — Atomic Values & Composite Key',
      explanation:
        '1NF achieved: Flattened repeating course lists into atomic single-valued rows with Composite Primary Key (StudentID, CourseID). Partial dependency (StudentID → Name) remains.',
      relAlg: '1NF(PK: StudentID, CourseID | Name, DeptID, DeptName, Building)',
      planNodes: [
        { id: '1nf', label: '1NF: Atomic Rows', cost: 'PK=(SID, CID)' },
        { id: '2nf', label: '2NF: Split Partial FD', cost: 'StudentID → Name' }
      ],
      metrics: { scanned: 5, diskIo: 2, output: 1, costMs: 'Partial FD Exists' },
      tables: [
        {
          name: 'Student_Courses_1NF (Composite PK: StudentID + CourseID)',
          pk: ['StudentID', 'CourseID'],
          fk: [],
          rows: [
            { StudentID: 101, CourseID: 'CS301', Name: 'Aarav', DeptID: 10, DeptName: 'CSE', Building: 'Turing' },
            { StudentID: 101, CourseID: 'CS305', Name: 'Aarav', DeptID: 10, DeptName: 'CSE', Building: 'Turing' },
            { StudentID: 102, CourseID: 'EC204', Name: 'Diya', DeptID: 20, DeptName: 'ECE', Building: 'Tesla' },
            { StudentID: 104, CourseID: 'AI402', Name: 'Meera', DeptID: 30, DeptName: 'AI & DS', Building: 'Shannon' }
          ]
        }
      ],
      fdNote: 'Partial Dependency: StudentID → {Name, DeptID, DeptName, Building}'
    },
    {
      stage: '2NF',
      tag: '2NF (NO PARTIAL)',
      title: 'Second Normal Form (2NF) — Partial Dependencies Removed',
      explanation:
        '2NF achieved: Decomposed into STUDENTS(PK: StudentID) and ENROLLMENTS(PK: StudentID, CourseID). Transitive dependency (StudentID → DeptID → DeptName, Building) still exists!',
      relAlg: 'STUDENTS(StudentID, Name, DeptID, DeptName, Building) ⋈ ENROLLMENTS(StudentID, CourseID)',
      planNodes: [
        { id: '2nf', label: '2NF: 2 Relations', cost: 'No Partial FD' },
        { id: '3nf', label: '3NF: Split Transitive FD', cost: 'DeptID → DeptName' }
      ],
      metrics: { scanned: 5, diskIo: 2, output: 2, costMs: 'Transitive FD Exists' },
      tables: [
        {
          name: 'STUDENTS_2NF (PK: StudentID)',
          pk: ['StudentID'],
          fk: [],
          rows: [
            { StudentID: 101, Name: 'Aarav', DeptID: 10, DeptName: 'CSE', Building: 'Turing' },
            { StudentID: 102, Name: 'Diya', DeptID: 20, DeptName: 'ECE', Building: 'Tesla' },
            { StudentID: 104, Name: 'Meera', DeptID: 30, DeptName: 'AI & DS', Building: 'Shannon' }
          ]
        },
        {
          name: 'ENROLLMENTS_2NF (PK: StudentID, CourseID | FK: StudentID)',
          pk: ['StudentID', 'CourseID'],
          fk: ['StudentID'],
          rows: [
            { StudentID: 101, CourseID: 'CS301' },
            { StudentID: 101, CourseID: 'CS305' },
            { StudentID: 102, CourseID: 'EC204' },
            { StudentID: 104, CourseID: 'AI402' }
          ]
        }
      ],
      fdNote: 'Transitive Dependency: StudentID → DeptID → {DeptName, Building}'
    },
    {
      stage: '3NF',
      tag: '3NF (CLEAN)',
      toneMode: 'success',
      title: 'Third Normal Form (3NF) — Zero Redundancy & Lossless Join',
      explanation:
        '3NF achieved! Extracted DEPARTMENTS(PK: DeptID, DeptName, Building). Every non-key attribute depends ONLY on the key, the whole key, and nothing but the key.',
      relAlg: 'STUDENTS(PK: StudentID, FK: DeptID) ⋈ DEPARTMENTS(PK: DeptID) ⋈ ENROLLMENTS',
      planNodes: [
        { id: '3nf', label: '3NF: 3 Clean Tables', cost: 'BCNF / 3NF Verified' }
      ],
      metrics: { scanned: 5, diskIo: 3, output: 3, costMs: '0 Anomalies (3NF)' },
      tables: [
        {
          name: 'STUDENTS_3NF (PK: StudentID | FK: DeptID)',
          pk: ['StudentID'],
          fk: ['DeptID'],
          rows: [
            { StudentID: 101, Name: 'Aarav', DeptID: 10 },
            { StudentID: 102, Name: 'Diya', DeptID: 20 },
            { StudentID: 104, Name: 'Meera', DeptID: 30 }
          ]
        },
        {
          name: 'DEPARTMENTS_3NF (PK: DeptID)',
          pk: ['DeptID'],
          fk: [],
          rows: [
            { DeptID: 10, DeptName: 'CSE', Building: 'Turing' },
            { DeptID: 20, DeptName: 'ECE', Building: 'Tesla' },
            { DeptID: 30, DeptName: 'AI & DS', Building: 'Shannon' }
          ]
        },
        {
          name: 'ENROLLMENTS_3NF (PK: StudentID, CourseID | FK: StudentID)',
          pk: ['StudentID', 'CourseID'],
          fk: ['StudentID'],
          rows: [
            { StudentID: 101, CourseID: 'CS301' },
            { StudentID: 101, CourseID: 'CS305' },
            { StudentID: 102, CourseID: 'EC204' },
            { StudentID: 104, CourseID: 'AI402' }
          ]
        }
      ],
      fdNote: '3NF Verified: Every determinant is a Superkey!'
    }
  ];

  const targetIdx = allStages.findIndex((s) => s.stage === targetStage);
  const slice = targetIdx >= 0 ? allStages.slice(0, targetIdx + 1) : allStages;

  return slice.map((item) => ({
    tag: item.tag,
    toneMode: item.toneMode || 'step',
    explanation: item.explanation,
    relAlg: item.relAlg,
    planNodes: item.planNodes,
    metrics: item.metrics,
    resultTable: {
      title: item.tables[0].name,
      rows: item.tables[0].rows,
      multiTables: item.tables
    },
    visual: {
      type: 'normalization',
      stage: item.stage,
      title: item.title,
      tables: item.tables,
      fdNote: item.fdNote
    }
  }));
}

// ============================================================================
// 9. EXP 07: ACID ATOMICITY & WAL ROLLBACK RECOVERY
// ============================================================================
function buildAcidWalSteps(simulateCrash = true) {
  const relAlg = 'T1: Transfer(₹5000, Account_A → Account_B) with WAL';
  const planNodes = [
    { id: 'begin', label: 'WAL: <T1, START>', cost: 'LSN 101' },
    { id: 'debit', label: 'WRITE A = 15,000', cost: 'LSN 102' },
    { id: 'outcome', label: simulateCrash ? 'CRASH → UNDO WAL' : 'CREDIT B → COMMIT', cost: 'Atomicity' }
  ];

  const steps = [
    {
      tag: 'BEGIN T1',
      explanation: 'Transaction T1 started. Initial consistent state: Account_A = ₹20,000, Account_B = ₹12,000 (Sum = ₹32,000).',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 1, output: 1, costMs: 'Sum: ₹32,000' },
      resultTable: {
        title: 'Write-Ahead Log (WAL) & Buffer Pool',
        rows: [{ lsn: 101, txn: 'T1', record: '<T1, START>', account_a: '₹20,000', account_b: '₹12,000', status: 'ACTIVE' }]
      },
      visual: {
        type: 'acid_wal',
        accA: 20000,
        accB: 12000,
        txnState: 'ACTIVE',
        wal: ['LSN 101: <T1, START>'],
        alert: null
      }
    },
    {
      tag: 'WAL + DEBIT',
      explanation: 'WAL Rule: Appended Undo/Redo record <T1, A, Old=20000, New=15000> to disk log BEFORE updating Account_A in buffer pool.',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 2, output: 2, costMs: 'Uncommitted' },
      resultTable: {
        title: 'Write-Ahead Log (WAL) & Buffer Pool',
        rows: [
          { lsn: 101, txn: 'T1', record: '<T1, START>', account_a: '₹20,000', account_b: '₹12,000', status: 'LOGGED' },
          { lsn: 102, txn: 'T1', record: '<T1, A, 20000, 15000>', account_a: '₹15,000 (Dirty)', account_b: '₹12,000', status: 'DIRTY PAGE' }
        ]
      },
      visual: {
        type: 'acid_wal',
        accA: 15000,
        accB: 12000,
        txnState: 'UPDATING',
        wal: ['LSN 101: <T1, START>', 'LSN 102: <T1, A, Old: 20000, New: 15000>'],
        alert: null
      }
    }
  ];

  if (simulateCrash) {
    steps.push({
      tag: 'SYSTEM CRASH!',
      toneMode: 'error',
      explanation: 'POWER FAILURE before Account_B could be credited! Without recovery, ₹5,000 would vanish (Sum = ₹27,000 ≠ ₹32,000).',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 2, output: 2, costMs: 'FAULT DETECTED' },
      resultTable: {
        title: 'Crash Analysis: Uncommitted T1 Found in WAL',
        rows: [
          { lsn: 102, txn: 'T1', record: '<T1, A, 20000, 15000>', account_a: '₹15,000', account_b: '₹12,000', status: 'NEEDS UNDO' }
        ]
      },
      visual: {
        type: 'acid_wal',
        accA: 15000,
        accB: 12000,
        txnState: 'CRASHED',
        wal: ['LSN 101: <T1, START>', 'LSN 102: <T1, A, Old: 20000, New: 15000>', '--- POWER LOSS / CRASH ---'],
        alert: 'CRASH DETECTED: T1 has no <COMMIT> record → Initiating WAL UNDO!'
      }
    });

    steps.push({
      tag: 'WAL ROLLBACK',
      toneMode: 'success',
      explanation: 'ACID Atomicity Restored! Recovery manager replayed LSN 102 UNDO image (A ← ₹20,000) and wrote <T1, ABORT>. Sum = ₹32,000.',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 3, output: 3, costMs: 'Sum: ₹32,000' },
      resultTable: {
        title: 'Post-Recovery Consistent Database State',
        rows: [
          { lsn: 103, txn: 'T1', record: '<T1, ABORT (UNDO A→20000)>', account_a: '₹20,000', account_b: '₹12,000', status: 'ROLLED BACK' }
        ]
      },
      visual: {
        type: 'acid_wal',
        accA: 20000,
        accB: 12000,
        txnState: 'ROLLED BACK',
        wal: [
          'LSN 101: <T1, START>',
          'LSN 102: <T1, A, Old: 20000, New: 15000>',
          'LSN 103: <T1, CLR UNDO A ← 20000>',
          'LSN 104: <T1, ABORT>'
        ],
        alert: null
      }
    });
  } else {
    steps.push({
      tag: 'WAL + CREDIT',
      explanation: 'Appended <T1, B, Old=12000, New=17000> and credited Account_B = ₹17,000.',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 3, output: 3, costMs: 'Sum: ₹32,000' },
      resultTable: {
        title: 'Write-Ahead Log (WAL) & Buffer Pool',
        rows: [
          { lsn: 102, txn: 'T1', record: '<T1, A, 20000, 15000>', account_a: '₹15,000', account_b: '₹12,000', status: 'LOGGED' },
          { lsn: 103, txn: 'T1', record: '<T1, B, 12000, 17000>', account_a: '₹15,000', account_b: '₹17,000', status: 'LOGGED' }
        ]
      },
      visual: {
        type: 'acid_wal',
        accA: 15000,
        accB: 17000,
        txnState: 'UPDATING',
        wal: [
          'LSN 101: <T1, START>',
          'LSN 102: <T1, A, Old: 20000, New: 15000>',
          'LSN 103: <T1, B, Old: 12000, New: 17000>'
        ],
        alert: null
      }
    });

    steps.push({
      tag: 'COMMITTED',
      toneMode: 'success',
      explanation: 'Flushed <T1, COMMIT> to durable WAL! Durability & Consistency guaranteed: Account_A = ₹15,000, Account_B = ₹17,000 (Sum = ₹32,000).',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 4, output: 4, costMs: 'DURABLE COMMIT' },
      resultTable: {
        title: 'Committed Durable Database State',
        rows: [
          { lsn: 104, txn: 'T1', record: '<T1, COMMIT>', account_a: '₹15,000', account_b: '₹17,000', status: 'COMMITTED' }
        ]
      },
      visual: {
        type: 'acid_wal',
        accA: 15000,
        accB: 17000,
        txnState: 'COMMITTED',
        wal: [
          'LSN 101: <T1, START>',
          'LSN 102: <T1, A, Old: 20000, New: 15000>',
          'LSN 103: <T1, B, Old: 12000, New: 17000>',
          'LSN 104: <T1, COMMIT> (Synced to Disk)'
        ],
        alert: null
      }
    });
  }

  return steps;
}

// ============================================================================
// 10. EXP 08: TWO-PHASE LOCKING (2PL) & DEADLOCK DETECTION
// ============================================================================
function buildTwoPhaseLockSteps(deadlockMode = true) {
  const relAlg = deadlockMode
    ? 'Schedule S1: X1(A) → X2(B) → X1(B)[Wait] → X2(A)[DEADLOCK!]'
    : 'Schedule S2 (Ordered Lock Acquisition): X1(A) → X1(B) → Commit T1 → X2(A) → X2(B)';

  const planNodes = [
    { id: 'grow', label: '2PL Growing Phase', cost: 'Acquire Locks' },
    { id: 'wfg', label: 'Wait-For Graph Check', cost: 'Cycle Detection' },
    { id: 'shrink', label: 'Strict 2PL Release', cost: 'At Commit/Abort' }
  ];

  if (!deadlockMode) {
    return [
      {
        tag: 'X-LOCK(A)',
        explanation: 'T1 acquires Exclusive Lock X-Lock(Account_A) in Growing Phase.',
        relAlg,
        planNodes,
        metrics: { scanned: 1, diskIo: 1, output: 1, costMs: '0 Wait Cycles' },
        resultTable: {
          title: 'Lock Manager Table',
          rows: [
            { data_item: 'Account_A', lock_mode: 'X-LOCK', holder: 'T1', wait_queue: 'None' },
            { data_item: 'Account_B', lock_mode: 'UNLOCKED', holder: 'None', wait_queue: 'None' }
          ]
        },
        visual: {
          type: 'locking_2pl',
          lockA: { mode: 'X-LOCK', holder: 'T1', waiting: [] },
          lockB: { mode: 'FREE', holder: null, waiting: [] },
          t1State: 'HOLDING X(A)',
          t2State: 'IDLE',
          waitEdges: [],
          deadlockCycle: false
        }
      },
      {
        tag: 'X-LOCK(B)',
        explanation: 'T1 acquires X-Lock(Account_B) in canonical order (A before B) — preventing circular waits!',
        relAlg,
        planNodes,
        metrics: { scanned: 2, diskIo: 2, output: 2, costMs: '0 Wait Cycles' },
        resultTable: {
          title: 'Lock Manager Table',
          rows: [
            { data_item: 'Account_A', lock_mode: 'X-LOCK', holder: 'T1', wait_queue: 'None' },
            { data_item: 'Account_B', lock_mode: 'X-LOCK', holder: 'T1', wait_queue: 'None' }
          ]
        },
        visual: {
          type: 'locking_2pl',
          lockA: { mode: 'X-LOCK', holder: 'T1', waiting: [] },
          lockB: { mode: 'X-LOCK', holder: 'T1', waiting: [] },
          t1State: 'HOLDING X(A), X(B)',
          t2State: 'WAITING FOR X(A)',
          waitEdges: [['T2', 'T1']],
          deadlockCycle: false
        }
      },
      {
        tag: 'T1 COMMIT',
        toneMode: 'success',
        explanation: 'T1 commits and releases X(A) and X(B) (Shrinking Phase). T2 immediately acquires locks and commits without deadlock!',
        relAlg,
        planNodes,
        metrics: { scanned: 4, diskIo: 4, output: 2, costMs: 'SERIALIZABLE' },
        resultTable: {
          title: 'Strict 2PL Conflict-Serializable Schedule Complete',
          rows: [
            { txn: 'T1', locks_used: 'X(A), X(B)', outcome: 'COMMITTED' },
            { txn: 'T2', locks_used: 'X(A), X(B)', outcome: 'COMMITTED' }
          ]
        },
        visual: {
          type: 'locking_2pl',
          lockA: { mode: 'FREE', holder: null, waiting: [] },
          lockB: { mode: 'FREE', holder: null, waiting: [] },
          t1State: 'COMMITTED',
          t2State: 'COMMITTED',
          waitEdges: [],
          deadlockCycle: false
        }
      }
    ];
  }

  // Deadlock Schedule
  return [
    {
      tag: 'T1: X(A)',
      explanation: 'Step 1: Transaction T1 acquires Exclusive Lock X-Lock(Account_A).',
      relAlg,
      planNodes,
      metrics: { scanned: 1, diskIo: 1, output: 1, costMs: 'Growing Phase' },
      resultTable: {
        title: 'Lock Manager Table',
        rows: [
          { data_item: 'Account_A', lock_mode: 'X-LOCK', holder: 'T1', wait_queue: 'Empty' },
          { data_item: 'Account_B', lock_mode: 'UNLOCKED', holder: 'None', wait_queue: 'Empty' }
        ]
      },
      visual: {
        type: 'locking_2pl',
        lockA: { mode: 'X-LOCK', holder: 'T1', waiting: [] },
        lockB: { mode: 'FREE', holder: null, waiting: [] },
        t1State: 'HOLDING X(A)',
        t2State: 'ACTIVE',
        waitEdges: [],
        deadlockCycle: false
      }
    },
    {
      tag: 'T2: X(B)',
      explanation: 'Step 2: Concurrent Transaction T2 acquires Exclusive Lock X-Lock(Account_B).',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 2, output: 2, costMs: 'Growing Phase' },
      resultTable: {
        title: 'Lock Manager Table',
        rows: [
          { data_item: 'Account_A', lock_mode: 'X-LOCK', holder: 'T1', wait_queue: 'Empty' },
          { data_item: 'Account_B', lock_mode: 'X-LOCK', holder: 'T2', wait_queue: 'Empty' }
        ]
      },
      visual: {
        type: 'locking_2pl',
        lockA: { mode: 'X-LOCK', holder: 'T1', waiting: [] },
        lockB: { mode: 'X-LOCK', holder: 'T2', waiting: [] },
        t1State: 'HOLDING X(A)',
        t2State: 'HOLDING X(B)',
        waitEdges: [],
        deadlockCycle: false
      }
    },
    {
      tag: 'T1 WAITS B',
      explanation: 'Step 3: T1 requests X-Lock(Account_B), which is held by T2! T1 enters BLOCKED state; Wait-For edge T1 → T2 added.',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 2, output: 2, costMs: '1 Wait Edge' },
      resultTable: {
        title: 'Lock Manager Table (T1 Blocked)',
        rows: [
          { data_item: 'Account_A', lock_mode: 'X-LOCK', holder: 'T1', wait_queue: 'Empty' },
          { data_item: 'Account_B', lock_mode: 'X-LOCK', holder: 'T2', wait_queue: '[T1]' }
        ]
      },
      visual: {
        type: 'locking_2pl',
        lockA: { mode: 'X-LOCK', holder: 'T1', waiting: [] },
        lockB: { mode: 'X-LOCK', holder: 'T2', waiting: ['T1'] },
        t1State: 'WAITING FOR X(B)',
        t2State: 'HOLDING X(B)',
        waitEdges: [['T1', 'T2']],
        deadlockCycle: false
      }
    },
    {
      tag: 'DEADLOCK!',
      toneMode: 'error',
      explanation: 'DEADLOCK CYCLE DETECTED! T2 requests X-Lock(Account_A) held by T1 → Wait-For Graph forms cycle T1 ⇄ T2!',
      relAlg,
      planNodes,
      metrics: { scanned: 2, diskIo: 2, output: 2, costMs: 'CYCLE: T1 ⇄ T2' },
      resultTable: {
        title: 'Deadlock Wait-For Cycle Detected!',
        rows: [
          { data_item: 'Account_A', lock_mode: 'X-LOCK', holder: 'T1', wait_queue: '[T2] ← CYCLE!' },
          { data_item: 'Account_B', lock_mode: 'X-LOCK', holder: 'T2', wait_queue: '[T1] ← CYCLE!' }
        ]
      },
      visual: {
        type: 'locking_2pl',
        lockA: { mode: 'X-LOCK', holder: 'T1', waiting: ['T2'] },
        lockB: { mode: 'X-LOCK', holder: 'T2', waiting: ['T1'] },
        t1State: 'WAITING FOR X(B)',
        t2State: 'WAITING FOR X(A)',
        waitEdges: [
          ['T1', 'T2'],
          ['T2', 'T1']
        ],
        deadlockCycle: true
      }
    },
    {
      tag: 'VICTIM ABORT',
      toneMode: 'success',
      explanation: 'Deadlock Victim Selection: DBMS aborts younger transaction T2, releases X-Lock(B), allowing T1 to acquire X(B) and COMMIT!',
      relAlg,
      planNodes,
      metrics: { scanned: 4, diskIo: 4, output: 2, costMs: 'T1 COMMITTED' },
      resultTable: {
        title: 'Deadlock Resolution Result',
        rows: [
          { txn: 'T1', status: 'COMMITTED', action: 'Acquired X(A) & X(B), flushed WAL' },
          { txn: 'T2', status: 'ABORTED (VICTIM)', action: 'Rolled back & queued for retry' }
        ]
      },
      visual: {
        type: 'locking_2pl',
        lockA: { mode: 'FREE', holder: null, waiting: [] },
        lockB: { mode: 'FREE', holder: null, waiting: [] },
        t1State: 'COMMITTED',
        t2State: 'ABORTED (VICTIM)',
        waitEdges: [],
        deadlockCycle: false
      }
    }
  ];
}

// ============================================================================
// 11. HIGH-DPI 60FPS HTML5 CANVAS ENGINE FOR DBMS INTERNALS
// ============================================================================
function DBMSCanvas({ step, theme, smartboard }) {
  const canvasRef = useRef(null);
  const pulseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let lastTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const drawRoundRect = (x, y, w, h, r) => {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    };

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      pulseRef.current += dt * 3.2;

      const rect = canvas.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      const pal = theme.canvas;
      const scale = smartboard ? 1.28 : 1.0;

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      // Architectural grid dots
      ctx.fillStyle = pal.grid;
      const gStep = smartboard ? 34 : 26;
      for (let gx = gStep; gx < W; gx += gStep) {
        for (let gy = gStep; gy < H; gy += gStep) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      const vis = step?.visual;
      if (!vis) {
        rafId = requestAnimationFrame(render);
        return;
      }

      // ----------------------------------------------------------------------
      // RENDERER 1: SQL QUERY & JOIN EXECUTION PIPELINE
      // ----------------------------------------------------------------------
      if (vis.type === 'sql_pipeline') {
        const { stages = [], activeStageId, leftTable, rightTable, matchedPairs = [], outputPreview = [] } = vis;

        // Top Stage Pipeline Chain
        const topY = 18;
        const stageH = 38 * scale;
        const gap = Math.min(22, Math.max(8, (W - 40) * 0.02));
        const stageW = Math.max(66, (W - 36 - gap * (stages.length - 1)) / Math.max(1, stages.length));

        stages.forEach((st, idx) => {
          const sx = 18 + idx * (stageW + gap);
          const isActive = st.id === activeStageId;
          const activeIdx = stages.findIndex((s) => s.id === activeStageId);
          const isDone = idx < activeIdx;

          drawRoundRect(sx, topY, stageW, stageH, 8);
          ctx.fillStyle = isActive ? pal.accent : isDone ? pal.surface : pal.nodeFill;
          ctx.fill();
          ctx.lineWidth = isActive ? 2.5 : 1.4;
          ctx.strokeStyle = isActive ? '#FFFFFF' : isDone ? pal.success : pal.nodeStroke;
          ctx.stroke();

          ctx.fillStyle = isActive ? '#FFFFFF' : pal.textPrimary;
          ctx.font = `700 ${Math.round(Math.min(11 * scale, stageW * 0.13))}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(st.label, sx + stageW / 2, topY + stageH * 0.5, stageW - 10);

          if (idx < stages.length - 1) {
            const ax1 = sx + stageW;
            const ax2 = sx + stageW + gap;
            const ay = topY + stageH / 2;
            ctx.strokeStyle = isDone || isActive ? pal.success : pal.edgeDefault;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(ax1, ay);
            ctx.lineTo(ax2, ay);
            ctx.stroke();

            // Animated flowing tuple dot
            if (isActive) {
              const t = (pulseRef.current % 1);
              ctx.beginPath();
              ctx.arc(ax1 + (ax2 - ax1) * t, ay, 4, 0, Math.PI * 2);
              ctx.fillStyle = pal.warning;
              ctx.fill();
            }
          }
        });

        // Middle Visual: Left Relation, Join Connector Lines & Right Relation (or Output Stream)
        const bodyTop = topY + stageH + 18;
        const bodyH = H - bodyTop - 14;

        if (rightTable) {
          // Draw Left Table & Right Table side by side with animated Foreign Key Join Arrows!
          const colW = Math.min(W * 0.36, 250 * scale);
          const leftX = 22;
          const rightX = W - colW - 22;
          const rowH = Math.min(28 * scale, (bodyH - 34) / Math.max(leftTable.rows.length, rightTable.rows.length));

          // Left Table Header
          drawRoundRect(leftX, bodyTop, colW, 24 * scale, 6);
          ctx.fillStyle = pal.accent;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${leftTable.name} (Left)`, leftX + colW / 2, bodyTop + 12 * scale);

          const leftCenters = [];
          leftTable.rows.forEach((r, i) => {
            const ry = bodyTop + 28 * scale + i * rowH;
            const isMatched = matchedPairs.some((p) => p.lIdx === i && !p.isNullPad);
            const isNullPad = matchedPairs.some((p) => p.lIdx === i && p.isNullPad);
            drawRoundRect(leftX, ry, colW, rowH - 3, 5);
            ctx.fillStyle = isMatched ? 'rgba(16, 185, 129, 0.22)' : isNullPad ? 'rgba(245, 158, 11, 0.22)' : pal.surface;
            ctx.fill();
            ctx.strokeStyle = isMatched ? pal.success : isNullPad ? pal.warning : pal.edgeDefault;
            ctx.lineWidth = isMatched || isNullPad ? 1.8 : 1;
            ctx.stroke();

            ctx.fillStyle = pal.textPrimary;
            ctx.font = `600 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
            ctx.textAlign = 'left';
            ctx.fillText(
              `${r.id} | ${r.name} | dept:${r.dept_id ?? 'NULL'}`,
              leftX + 8,
              ry + (rowH - 3) / 2,
              colW - 14
            );
            leftCenters.push({ x: leftX + colW, y: ry + (rowH - 3) / 2 });
          });

          // Right Table Header
          drawRoundRect(rightX, bodyTop, colW, 24 * scale, 6);
          ctx.fillStyle = pal.purple;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(`${rightTable.name} (Right)`, rightX + colW / 2, bodyTop + 12 * scale);

          const rightCenters = [];
          rightTable.rows.forEach((r, i) => {
            const ry = bodyTop + 28 * scale + i * rowH;
            const isMatched = matchedPairs.some((p) => p.rIdx === i);
            drawRoundRect(rightX, ry, colW, rowH - 3, 5);
            ctx.fillStyle = isMatched ? 'rgba(16, 185, 129, 0.22)' : pal.surface;
            ctx.fill();
            ctx.strokeStyle = isMatched ? pal.success : pal.edgeDefault;
            ctx.lineWidth = isMatched ? 1.8 : 1;
            ctx.stroke();

            ctx.fillStyle = pal.textPrimary;
            ctx.font = `600 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
            ctx.textAlign = 'left';
            ctx.fillText(`dept:${r.dept_id} | ${r.dept_name}`, rightX + 8, ry + (rowH - 3) / 2, colW - 14);
            rightCenters.push({ x: rightX, y: ry + (rowH - 3) / 2 });
          });

          // Draw Join Lines between matching PK-FK tuples
          matchedPairs.forEach((pair) => {
            const p1 = leftCenters[pair.lIdx];
            if (!p1) return;
            if (pair.isNullPad) {
              ctx.fillStyle = pal.warning;
              ctx.font = `700 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
              ctx.textAlign = 'left';
              ctx.fillText('⇢ NULL PADDED (LEFT JOIN)', p1.x + 10, p1.y);
            } else if (rightCenters[pair.rIdx]) {
              const p2 = rightCenters[pair.rIdx];
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.bezierCurveTo((p1.x + p2.x) * 0.5, p1.y, (p1.x + p2.x) * 0.5, p2.y, p2.x, p2.y);
              ctx.strokeStyle = pal.success;
              ctx.lineWidth = 2.2;
              ctx.stroke();
            }
          });
        } else {
          // Single-table operator visualization (Scan -> Filter -> Sort -> Project)
          const leftW = Math.min(W * 0.44, 320 * scale);
          const rightW = Math.min(W * 0.44, 320 * scale);
          const lx = 24;
          const rx = W - rightW - 24;
          const rowH = Math.min(28 * scale, (bodyH - 34) / Math.max(1, leftTable.rows.length));

          // Source buffer block
          drawRoundRect(lx, bodyTop, leftW, 24 * scale, 6);
          ctx.fillStyle = pal.nodeFill;
          ctx.fill();
          ctx.strokeStyle = pal.nodeStroke;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = pal.textPrimary;
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`DISK BUFFER: ${leftTable.name}`, lx + leftW / 2, bodyTop + 12 * scale);

          leftTable.rows.forEach((r, i) => {
            const ry = bodyTop + 28 * scale + i * rowH;
            const inOut = outputPreview.some((o) => o.id === r.id || o.name === r.name);
            drawRoundRect(lx, ry, leftW, rowH - 3, 5);
            ctx.fillStyle = inOut ? 'rgba(16, 185, 129, 0.18)' : pal.surface;
            ctx.fill();
            ctx.strokeStyle = inOut ? pal.success : pal.edgeDefault;
            ctx.stroke();

            ctx.fillStyle = pal.textPrimary;
            ctx.font = `600 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
            ctx.textAlign = 'left';
            const summary = Object.entries(r)
              .slice(0, 4)
              .map(([k, v]) => `${k}:${v ?? 'NULL'}`)
              .join(' | ');
            ctx.fillText(summary, lx + 8, ry + (rowH - 3) / 2, leftW - 14);
          });

          // Output Pipeline Stream on Right
          drawRoundRect(rx, bodyTop, rightW, 24 * scale, 6);
          ctx.fillStyle = pal.success;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(`PIPELINE STREAM (${activeStageId.toUpperCase()})`, rx + rightW / 2, bodyTop + 12 * scale);

          outputPreview.forEach((r, i) => {
            const ry = bodyTop + 28 * scale + i * rowH;
            drawRoundRect(rx, ry, rightW, rowH - 3, 5);
            ctx.fillStyle = pal.nodeFill;
            ctx.fill();
            ctx.strokeStyle = pal.success;
            ctx.lineWidth = 1.6;
            ctx.stroke();

            ctx.fillStyle = pal.textPrimary;
            ctx.font = `700 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
            ctx.textAlign = 'left';
            const summary = Object.entries(r)
              .map(([k, v]) => `${k}:${v ?? 'NULL'}`)
              .join(' | ');
            ctx.fillText(summary, rx + 8, ry + (rowH - 3) / 2, rightW - 14);
          });

          // Center Operator Funnel Badge
          const midX = W * 0.5;
          const midY = bodyTop + bodyH * 0.45;
          ctx.strokeStyle = pal.accent;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(lx + leftW + 6, midY);
          ctx.lineTo(rx - 6, midY);
          ctx.stroke();

          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.moveTo(rx - 6, midY);
          ctx.lineTo(rx - 14, midY - 5);
          ctx.lineTo(rx - 14, midY + 5);
          ctx.closePath();
          ctx.fill();
        }
      }

      // ----------------------------------------------------------------------
      // RENDERER 2: ORDER-4 B+ TREE INDEX & LINKED LEAF CHAIN
      // ----------------------------------------------------------------------
      else if (vis.type === 'btree') {
        const { root, activeIds = [], splitIds = [], foundKey, banner } = vis;
        if (!root) {
          rafId = requestAnimationFrame(render);
          return;
        }

        if (banner) {
          drawRoundRect(W * 0.5 - Math.min(W * 0.46, 260), 10, Math.min(W * 0.92, 520), 26 * scale, 6);
          ctx.fillStyle = pal.danger;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(banner, W * 0.5, 10 + 13 * scale);
        }

        // Gather levels via BFS
        const levels = [];
        let queue = [root];
        while (queue.length > 0) {
          levels.push(queue);
          const nextQ = [];
          queue.forEach((n) => {
            if (!n.isLeaf && n.children) nextQ.push(...n.children);
          });
          queue = nextQ;
        }

        const posMap = {};
        const topStart = banner ? 52 : 34;
        const levelGap = Math.min(95 * scale, (H - topStart - 42) / Math.max(1, levels.length - 1 || 1));

        levels.forEach((lvlNodes, lIdx) => {
          const y = topStart + lIdx * levelGap;
          const slotW = W / lvlNodes.length;
          lvlNodes.forEach((node, nIdx) => {
            const boxW = Math.min(slotW - 22, Math.max(78 * scale, node.keys.length * 34 * scale));
            const boxH = 36 * scale;
            const x = slotW * (nIdx + 0.5) - boxW / 2;
            posMap[node.id] = { x, y, w: boxW, h: boxH, cx: x + boxW / 2, cy: y + boxH / 2, node };
          });
        });

        // Draw parent -> child edges
        levels.forEach((lvlNodes) => {
          lvlNodes.forEach((node) => {
            if (!node.isLeaf && node.children) {
              const pPos = posMap[node.id];
              node.children.forEach((child, cIdx) => {
                const cPos = posMap[child.id];
                if (!cPos) return;
                const portX = pPos.x + ((cIdx + 0.5) / node.children.length) * pPos.w;
                ctx.beginPath();
                ctx.moveTo(portX, pPos.y + pPos.h);
                ctx.lineTo(cPos.cx, cPos.y);
                ctx.strokeStyle = activeIds.includes(child.id) ? pal.warning : pal.edgeDefault;
                ctx.lineWidth = activeIds.includes(child.id) ? 2.5 : 1.8;
                ctx.stroke();
              });
            }
          });
        });

        // Draw horizontal Next-Leaf linked list arrows at leaf level
        const leafLevel = levels[levels.length - 1] || [];
        for (let i = 0; i < leafLevel.length - 1; i++) {
          const leftP = posMap[leafLevel[i].id];
          const rightP = posMap[leafLevel[i + 1].id];
          if (leftP && rightP) {
            const ay = leftP.cy;
            ctx.strokeStyle = pal.success;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(leftP.x + leftP.w + 2, ay);
            ctx.lineTo(rightP.x - 4, ay);
            ctx.stroke();

            ctx.fillStyle = pal.success;
            ctx.beginPath();
            ctx.moveTo(rightP.x - 2, ay);
            ctx.lineTo(rightP.x - 9, ay - 4);
            ctx.lineTo(rightP.x - 9, ay + 4);
            ctx.closePath();
            ctx.fill();
          }
        }

        // Draw B+ Tree Index & Leaf Blocks
        Object.values(posMap).forEach(({ x, y, w, h, node }) => {
          const isSplit = splitIds.includes(node.id);
          const isActive = activeIds.includes(node.id);

          drawRoundRect(x, y, w, h, 7);
          ctx.fillStyle = isSplit ? pal.danger : node.isLeaf ? pal.nodeFill : pal.surface;
          ctx.fill();
          ctx.lineWidth = isSplit || isActive ? 2.6 : 1.8;
          ctx.strokeStyle = isSplit ? '#FFFFFF' : isActive ? pal.warning : node.isLeaf ? pal.success : pal.accent;
          ctx.stroke();

          // Key cells inside block
          const cellW = w / Math.max(1, node.keys.length);
          node.keys.forEach((k, kIdx) => {
            const kx = x + kIdx * cellW;
            if (kIdx > 0) {
              ctx.beginPath();
              ctx.moveTo(kx, y);
              ctx.lineTo(kx, y + h);
              ctx.strokeStyle = pal.edgeDefault;
              ctx.lineWidth = 1.2;
              ctx.stroke();
            }
            const isTargetKey = k === foundKey;
            ctx.fillStyle = isTargetKey ? pal.warning : isSplit ? '#FFFFFF' : pal.textPrimary;
            ctx.font = `700 ${Math.round(13 * scale)}px ui-monospace, monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(k), kx + cellW / 2, y + h / 2);
          });

          // Node role label
          ctx.fillStyle = pal.textMuted;
          ctx.font = `600 ${Math.round(9.5 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(node.isLeaf ? `Leaf ${node.id}` : `Index ${node.id}`, x + w / 2, y + h + 11 * scale);
        });
      }

      // ----------------------------------------------------------------------
      // RENDERER 3: EXP 05 — FULL TABLE SCAN O(N) VS B+ TREE INDEX SEEK O(log N)
      // ----------------------------------------------------------------------
      else if (vis.type === 'scan_vs_index') {
        const { pages, targetId, targetPage, scanCurrentPage, indexPhase } = vis;
        const midY = H * 0.5;

        // Top Half: B+ Tree Index Seek O(log N)
        ctx.fillStyle = pal.success;
        ctx.font = `700 ${Math.round(12 * scale)}px ui-monospace, monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`1. B+ TREE INDEX SEEK (WHERE id = ${targetId}) — 3 Disk Page I/Os`, 18, 22);

        const idxBoxes = [
          { label: 'Root Index [105 | 111]', active: indexPhase >= 0 },
          { label: `Leaf Block [id=${targetId} → Page_${targetPage}]`, active: indexPhase >= 1 },
          { label: `Direct Fetch: Disk Page_${targetPage}`, active: indexPhase >= 2, hit: true }
        ];
        const bW = Math.min(200 * scale, (W - 90) / 3);
        const bH = 44 * scale;
        idxBoxes.forEach((b, i) => {
          const bx = 24 + i * (bW + 24);
          const by = 44;
          drawRoundRect(bx, by, bW, bH, 8);
          ctx.fillStyle = b.hit && b.active ? pal.success : b.active ? pal.nodeFill : pal.surface;
          ctx.fill();
          ctx.strokeStyle = b.active ? pal.success : pal.edgeDefault;
          ctx.lineWidth = b.active ? 2.2 : 1.2;
          ctx.stroke();

          ctx.fillStyle = b.hit && b.active ? '#FFFFFF' : pal.textPrimary;
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(b.label, bx + bW / 2, by + bH / 2, bW - 10);

          if (i < 2) {
            ctx.strokeStyle = idxBoxes[i + 1].active ? pal.success : pal.edgeDefault;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(bx + bW, by + bH / 2);
            ctx.lineTo(bx + bW + 24, by + bH / 2);
            ctx.stroke();
          }
        });

        // Divider
        ctx.strokeStyle = pal.edgeDefault;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(16, midY);
        ctx.lineTo(W - 16, midY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Bottom Half: Full Table Scan O(N)
        ctx.fillStyle = pal.warning;
        ctx.font = `700 ${Math.round(12 * scale)}px ui-monospace, monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(`2. FULL TABLE SCAN (Sequential Block Reads) — Reads Every Page`, 18, midY + 20);

        const pGap = 8;
        const pW = Math.max(36, (W - 36 - pGap * (pages.length - 1)) / pages.length);
        const pH = 56 * scale;
        pages.forEach((pg, idx) => {
          const px = 18 + idx * (pW + pGap);
          const py = midY + 40;
          const isRead = idx <= scanCurrentPage;
          const isTarget = idx === targetPage && isRead;

          drawRoundRect(px, py, pW, pH, 7);
          ctx.fillStyle = isTarget ? pal.success : isRead ? 'rgba(245, 158, 11, 0.25)' : pal.surface;
          ctx.fill();
          ctx.strokeStyle = isTarget ? '#FFFFFF' : isRead ? pal.warning : pal.edgeDefault;
          ctx.lineWidth = isTarget ? 2.5 : 1.4;
          ctx.stroke();

          ctx.fillStyle = isTarget ? '#FFFFFF' : pal.textPrimary;
          ctx.font = `700 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(`Page ${pg.page}`, px + pW / 2, py + pH * 0.35);
          ctx.font = `600 ${Math.round(9.5 * scale)}px ui-monospace, monospace`;
          ctx.fillText(`${pg.ids[0]},${pg.ids[1]}`, px + pW / 2, py + pH * 0.7);
        });
      }

      // ----------------------------------------------------------------------
      // RENDERER 4: EXP 06 — SCHEMA NORMALIZATION (UNF -> 1NF -> 2NF -> 3NF)
      // ----------------------------------------------------------------------
      else if (vis.type === 'normalization') {
        const { stage, title, tables = [], fdNote } = vis;

        ctx.fillStyle = pal.accent;
        ctx.font = `700 ${Math.round(13 * scale)}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, W * 0.5, 22);

        const count = tables.length;
        const gap = 16;
        const cardW = Math.min(340 * scale, (W - 32 - gap * (count - 1)) / count);
        const cardH = Math.min(165 * scale, H - 92);
        const totalW = count * cardW + (count - 1) * gap;
        const startX = (W - totalW) / 2;
        const startY = 44;

        tables.forEach((tbl, idx) => {
          const tx = startX + idx * (cardW + gap);
          drawRoundRect(tx, startY, cardW, cardH, 9);
          ctx.fillStyle = pal.surface;
          ctx.fill();
          ctx.strokeStyle = stage === '3NF' ? pal.success : pal.accent;
          ctx.lineWidth = 2;
          ctx.stroke();

          // Relation Header
          drawRoundRect(tx, startY, cardW, 28 * scale, 9);
          ctx.fillStyle = stage === '3NF' ? pal.success : pal.accent;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(tbl.name.split('(')[0].trim(), tx + cardW / 2, startY + 14 * scale);

          // Attributes list with PK / FK badges
          const cols = Object.keys(tbl.rows[0] || {});
          const attrH = Math.min(22 * scale, (cardH - 36 * scale) / Math.max(1, cols.length));
          cols.forEach((col, cIdx) => {
            const ay = startY + 34 * scale + cIdx * attrH;
            const isPk = tbl.pk.includes(col);
            const isFk = tbl.fk.includes(col);

            ctx.fillStyle = isPk ? pal.warning : isFk ? pal.accent : pal.textPrimary;
            ctx.font = `${isPk || isFk ? '700' : '500'} ${Math.round(11 * scale)}px ui-monospace, monospace`;
            ctx.textAlign = 'left';
            const badge = isPk ? '[PK] ' : isFk ? '[FK] ' : '     ';
            ctx.fillText(`${badge}${col}`, tx + 12, ay + attrH / 2);
          });
        });

        // Functional Dependency Footer Banner
        const footY = H - 36;
        drawRoundRect(18, footY, W - 36, 26 * scale, 6);
        ctx.fillStyle = pal.nodeFill;
        ctx.fill();
        ctx.strokeStyle = stage === '3NF' ? pal.success : pal.warning;
        ctx.stroke();
        ctx.fillStyle = stage === '3NF' ? pal.success : pal.warning;
        ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(fdNote, W * 0.5, footY + 13 * scale);
      }

      // ----------------------------------------------------------------------
      // RENDERER 5: EXP 07 — ACID ATOMICITY & WAL ROLLBACK RECOVERY
      // ----------------------------------------------------------------------
      else if (vis.type === 'acid_wal') {
        const { accA, accB, txnState, wal = [], alert } = vis;

        // Account A & Account B Disk Page Cards
        const boxW = Math.min(200 * scale, W * 0.36);
        const boxH = 74 * scale;
        const ax = W * 0.27 - boxW / 2;
        const bx = W * 0.73 - boxW / 2;
        const by = 24;

        [
          { label: 'Account_A (Disk Page 1)', val: accA, x: ax },
          { label: 'Account_B (Disk Page 2)', val: accB, x: bx }
        ].forEach((acc) => {
          drawRoundRect(acc.x, by, boxW, boxH, 10);
          ctx.fillStyle = pal.nodeFill;
          ctx.fill();
          ctx.strokeStyle = txnState === 'CRASHED' ? pal.danger : pal.success;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          ctx.fillStyle = pal.textMuted;
          ctx.font = `600 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(acc.label, acc.x + boxW / 2, by + 22 * scale);

          ctx.fillStyle = pal.textPrimary;
          ctx.font = `800 ${Math.round(18 * scale)}px ui-monospace, monospace`;
          ctx.fillText(`₹${acc.val.toLocaleString()}`, acc.x + boxW / 2, by + 50 * scale);
        });

        // Write-Ahead Log (WAL) Sequential File Panel
        const walY = by + boxH + 18;
        const walH = H - walY - (alert ? 44 : 16);
        drawRoundRect(20, walY, W - 40, walH, 8);
        ctx.fillStyle = pal.surface;
        ctx.fill();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = pal.accent;
        ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(`WRITE-AHEAD LOG (WAL)  •  T1 STATUS: ${txnState}`, 32, walY + 16 * scale);

        wal.forEach((entry, idx) => {
          ctx.fillStyle = entry.includes('CRASH') || entry.includes('ABORT') ? pal.danger : entry.includes('COMMIT') ? pal.success : pal.textPrimary;
          ctx.font = `600 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.fillText(entry, 32, walY + 36 * scale + idx * 18 * scale);
        });

        if (alert) {
          drawRoundRect(20, H - 34, W - 40, 26 * scale, 6);
          ctx.fillStyle = pal.danger;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(alert, W * 0.5, H - 34 + 13 * scale);
        }
      }

      // ----------------------------------------------------------------------
      // RENDERER 6: EXP 08 — TWO-PHASE LOCKING (2PL) & DEADLOCK GRAPH
      // ----------------------------------------------------------------------
      else if (vis.type === 'locking_2pl') {
        const { lockA, lockB, t1State, t2State, waitEdges = [], deadlockCycle } = vis;

        // Top: Transaction Nodes T1 & T2 + Wait-For Graph Arrows
        const txnW = Math.min(170 * scale, W * 0.34);
        const txnH = 54 * scale;
        const t1x = W * 0.25 - txnW / 2;
        const t2x = W * 0.75 - txnW / 2;
        const ty = 26;

        [
          { id: 'T1', state: t1State, x: t1x },
          { id: 'T2', state: t2State, x: t2x }
        ].forEach((tx) => {
          const isVictim = tx.state.includes('ABORTED');
          const isCommitted = tx.state === 'COMMITTED';
          drawRoundRect(tx.x, ty, txnW, txnH, 9);
          ctx.fillStyle = deadlockCycle ? 'rgba(244, 63, 94, 0.22)' : pal.nodeFill;
          ctx.fill();
          ctx.strokeStyle = isVictim || deadlockCycle ? pal.danger : isCommitted ? pal.success : pal.accent;
          ctx.lineWidth = 2.4;
          ctx.stroke();

          ctx.fillStyle = pal.textPrimary;
          ctx.font = `800 ${Math.round(14 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`Transaction ${tx.id}`, tx.x + txnW / 2, ty + 18 * scale);

          ctx.fillStyle = isVictim || deadlockCycle ? pal.danger : isCommitted ? pal.success : pal.warning;
          ctx.font = `700 ${Math.round(10.5 * scale)}px ui-monospace, monospace`;
          ctx.fillText(tx.state, tx.x + txnW / 2, ty + 38 * scale);
        });

        // Wait-For Edges between T1 and T2
        waitEdges.forEach(([from, to]) => {
          const isT1ToT2 = from === 'T1' && to === 'T2';
          const x1 = isT1ToT2 ? t1x + txnW : t2x;
          const x2 = isT1ToT2 ? t2x : t1x + txnW;
          const y = isT1ToT2 ? ty + 18 : ty + 38;

          ctx.strokeStyle = deadlockCycle ? pal.danger : pal.warning;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.stroke();

          ctx.fillStyle = deadlockCycle ? pal.danger : pal.warning;
          ctx.beginPath();
          if (isT1ToT2) {
            ctx.moveTo(x2, y);
            ctx.lineTo(x2 - 8, y - 4);
            ctx.lineTo(x2 - 8, y + 4);
          } else {
            ctx.moveTo(x2, y);
            ctx.lineTo(x2 + 8, y - 4);
            ctx.lineTo(x2 + 8, y + 4);
          }
          ctx.closePath();
          ctx.fill();
        });

        // Bottom: Lock Table Items Account_A & Account_B
        const itemY = ty + txnH + 34;
        const itemW = Math.min(210 * scale, W * 0.38);
        const itemH = 74 * scale;

        [
          { name: 'Account_A', info: lockA, x: W * 0.25 - itemW / 2 },
          { name: 'Account_B', info: lockB, x: W * 0.75 - itemW / 2 }
        ].forEach((it) => {
          drawRoundRect(it.x, itemY, itemW, itemH, 8);
          ctx.fillStyle = pal.surface;
          ctx.fill();
          ctx.strokeStyle = it.info.mode === 'X-LOCK' ? pal.warning : pal.edgeDefault;
          ctx.lineWidth = 1.8;
          ctx.stroke();

          ctx.fillStyle = pal.textPrimary;
          ctx.font = `700 ${Math.round(12 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(it.name, it.x + itemW / 2, itemY + 18 * scale);

          ctx.fillStyle = it.info.mode === 'X-LOCK' ? pal.warning : pal.success;
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.fillText(
            it.info.holder ? `${it.info.mode} by ${it.info.holder}` : 'UNLOCKED (FREE)',
            it.x + itemW / 2,
            itemY + 38 * scale
          );

          ctx.fillStyle = it.info.waiting.length > 0 ? pal.danger : pal.textMuted;
          ctx.font = `600 ${Math.round(10 * scale)}px ui-monospace, monospace`;
          ctx.fillText(
            `Wait Queue: ${it.info.waiting.length > 0 ? it.info.waiting.join(', ') : 'Empty'}`,
            it.x + itemW / 2,
            itemY + 56 * scale
          );
        });

        if (deadlockCycle) {
          drawRoundRect(20, H - 34, W - 40, 26 * scale, 6);
          ctx.fillStyle = pal.danger;
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(11 * scale)}px ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText('DEADLOCK CYCLE (T1 ⇄ T2) DETECTED IN WAIT-FOR GRAPH!', W * 0.5, H - 34 + 13 * scale);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [step, theme, smartboard]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}

// ============================================================================
// 12. MAIN APPLICATION COMPONENT (QUERYLAB DBMS VIRTUAL LAB)
// ============================================================================
export default function App() {
  // Persisted UI State (Theme, Smartboard Mode, Guide Modal)
  const [themeId, setThemeId] = useState(() => {
    try {
      return localStorage.getItem('querylab_theme') || 'db-cyan-dark';
    } catch {
      return 'db-cyan-dark';
    }
  });

  const [smartboard, setSmartboard] = useState(() => {
    try {
      return localStorage.getItem('querylab_smartboard') === 'true';
    } catch {
      return false;
    }
  });

  const [showGuide, setShowGuide] = useState(() => {
    try {
      return localStorage.getItem('querylab_guide_open') === 'true';
    } catch {
      return false;
    }
  });

  const [isMuted, setIsMuted] = useState(true);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [mobileTab, setMobileTab] = useState('visualizer'); // 'visualizer' | 'labs' | 'tables' | 'theory'

  useEffect(() => {
    try {
      localStorage.setItem('querylab_theme', themeId);
    } catch {}
  }, [themeId]);

  useEffect(() => {
    try {
      localStorage.setItem('querylab_smartboard', String(smartboard));
    } catch {}
  }, [smartboard]);

  useEffect(() => {
    try {
      localStorage.setItem('querylab_guide_open', String(showGuide));
    } catch {}
  }, [showGuide]);

  const theme = THEMES[themeId] || THEMES['db-cyan-dark'];
  const playCue = useDbmsAudio(isMuted);

  // Active Experiment (Load Exp 01 automatically on startup so canvas is alive immediately)
  const [activeExpId, setActiveExpId] = useState('exp01');
  const [sqlInput, setSqlInput] = useState(EXPERIMENTS[0].defaultSql);

  // B+ Tree State (Order 4)
  const [bTreeRoot, setBTreeRoot] = useState(() => createInitialBPlusTree());
  const [bTreeKeyInput, setBTreeKeyInput] = useState('45');
  const [seekTargetId, setSeekTargetId] = useState(113);

  // Normalization Stage State
  const [normStage, setNormStage] = useState('3NF');

  // ACID & 2PL Mode State
  const [simulateCrash, setSimulateCrash] = useState(true);
  const [deadlockMode, setDeadlockMode] = useState(true);

  // Step Playback Engine
  const [steps, setSteps] = useState(() => buildSqlPipelineSteps(EXPERIMENTS[0].defaultSql));
  const [stepIndex, setStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const currentStep = steps[stepIndex] || steps[0];

  const loadSequence = useCallback((newSteps, autoPlay = true) => {
    if (!newSteps || newSteps.length === 0) return;
    setSteps(newSteps);
    setStepIndex(0);
    setIsRunning(autoPlay);
  }, []);

  // Commit B+ Tree structural split when insert animation completes
  const commitBTreeMutation = useCallback((st) => {
    if (st?.visual?.type === 'btree' && st.visual.nextRoot) {
      setBTreeRoot(st.visual.nextRoot);
    }
  }, []);

  // Switch between the 8 DBMS Lab Experiments
  const selectExperiment = useCallback(
    (expId) => {
      const exp = EXPERIMENTS.find((e) => e.id === expId) || EXPERIMENTS[0];
      setActiveExpId(exp.id);
      setSqlInput(exp.defaultSql);
      setMobileTab('visualizer');

      if (exp.id === 'exp01' || exp.id === 'exp02' || exp.id === 'exp03') {
        loadSequence(buildSqlPipelineSteps(exp.defaultSql), true);
      } else if (exp.id === 'exp04') {
        loadSequence(buildBPlusInsertSteps(bTreeRoot, null), false);
      } else if (exp.id === 'exp05') {
        loadSequence(buildIndexVsScanSteps(seekTargetId), true);
      } else if (exp.id === 'exp06') {
        loadSequence(buildNormalizationSteps('3NF'), true);
      } else if (exp.id === 'exp07') {
        loadSequence(buildAcidWalSteps(true), true);
      } else if (exp.id === 'exp08') {
        loadSequence(buildTwoPhaseLockSteps(true), true);
      }
    },
    [bTreeRoot, seekTargetId, loadSequence]
  );

  // Playback Timer Loop
  useEffect(() => {
    if (!isRunning) return;
    if (stepIndex >= steps.length - 1) {
      setIsRunning(false);
      return;
    }
    const delay = Math.max(160, Math.round(900 / speed));
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next < steps.length) {
          const st = steps[next];
          playCue(st.toneMode || 'step');
          if (next === steps.length - 1) {
            commitBTreeMutation(st);
            setIsRunning(false);
          }
          return next;
        }
        setIsRunning(false);
        return prev;
      });
    }, delay);

    return () => clearInterval(timer);
  }, [isRunning, stepIndex, steps, speed, playCue, commitBTreeMutation]);

  const handleStepForward = () => {
    setIsRunning(false);
    if (stepIndex < steps.length - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      const st = steps[next];
      playCue(st.toneMode || 'step');
      if (next === steps.length - 1) {
        commitBTreeMutation(st);
      }
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setStepIndex(0);
  };

  // Run SQL Query Handler
  const handleRunSql = (overrideSql) => {
    const query = typeof overrideSql === 'string' ? overrideSql : sqlInput;
    if (typeof overrideSql === 'string') setSqlInput(overrideSql);
    loadSequence(buildSqlPipelineSteps(query), true);
  };

  // B+ Tree Key Insertion Handler
  const handleInsertBTreeKey = (keyOverride) => {
    const val = typeof keyOverride === 'number' ? keyOverride : parseInt(bTreeKeyInput, 10);
    if (Number.isNaN(val)) return;
    const clamped = Math.max(1, Math.min(999, val));
    loadSequence(buildBPlusInsertSteps(bTreeRoot, clamped), true);
    setBTreeKeyInput(String(Math.floor(Math.random() * 85) + 12));
  };

  const handleResetBTree = () => {
    const fresh = createInitialBPlusTree();
    setBTreeRoot(fresh);
    loadSequence(buildBPlusInsertSteps(fresh, null), false);
  };

  const activeExp = useMemo(() => EXPERIMENTS.find((e) => e.id === activeExpId) || EXPERIMENTS[0], [activeExpId]);

  const groupedUnits = useMemo(() => {
    const map = new Map();
    EXPERIMENTS.forEach((exp) => {
      if (!map.has(exp.unit)) map.set(exp.unit, []);
      map.get(exp.unit).push(exp);
    });
    return Array.from(map.entries());
  }, []);

  const metrics = currentStep?.metrics || { scanned: 0, diskIo: 0, output: 0, costMs: '0.0 ms' };

  // ==========================================================================
  // SUB-PANEL 1: SYLLABUS LABS & INTERACTIVE CONTROLS
  // ==========================================================================
  const renderSyllabusAndControls = () => (
    <div className="flex flex-col gap-3 p-3 overflow-y-auto h-full">
      {/* Syllabus Experiment List */}
      <div className={`rounded-xl border ${theme.border} ${theme.cardBg} p-2.5`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme.accentText}`}>
            <BookOpen className="w-3.5 h-3.5" />
            DBMS Syllabus Labs (8)
          </span>
          <span className={`text-[11px] font-mono ${theme.textSecondary}`}>4 Units</span>
        </div>

        <div className="space-y-2.5">
          {groupedUnits.map(([unitTitle, unitExps]) => (
            <div key={unitTitle}>
              <div className={`text-[10px] font-semibold uppercase tracking-wider px-1 mb-1 ${theme.textSecondary}`}>
                {unitTitle}
              </div>
              <div className="space-y-1">
                {unitExps.map((exp) => {
                  const selected = exp.id === activeExpId;
                  return (
                    <button
                      key={exp.id}
                      onClick={() => selectExperiment(exp.id)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg transition-all flex items-center justify-between gap-2 ${
                        smartboard ? 'text-sm' : 'text-xs'
                      } ${
                        selected
                          ? `${theme.accentBg} text-white font-semibold shadow-sm`
                          : `${theme.textPrimary} hover:bg-slate-500/10`
                      }`}
                    >
                      <span className="truncate">{exp.shortTitle}</span>
                      {selected && <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Experiment Controls */}
      <div className={`rounded-xl border ${theme.border} ${theme.cardBg} p-3 space-y-3`}>
        <div className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme.accentText}`}>
          <Sliders className="w-3.5 h-3.5" />
          Lab Interactive Controls
        </div>

        {/* UNIT 1: SQL QUERY PRESETS & MOBILE SQL EDITOR */}
        {(activeExpId === 'exp01' || activeExpId === 'exp02' || activeExpId === 'exp03') && (
          <div className="space-y-2.5">
            <div>
              <div className={`text-[11px] font-semibold mb-1 ${theme.textSecondary}`}>Editable SQL Query:</div>
              <textarea
                rows={3}
                value={sqlInput}
                onChange={(e) => setSqlInput(e.target.value)}
                className={`w-full p-2 rounded-lg border ${theme.border} ${theme.panelBg} ${theme.textPrimary} font-mono text-xs resize-none`}
              />
              <button
                onClick={() => handleRunSql()}
                className="mt-1.5 w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" /> Run SQL Query
              </button>
            </div>

            <div className={`text-[11px] font-semibold pt-1 ${theme.textSecondary}`}>Quick Classroom SQL Presets:</div>
            <div className="space-y-1.5">
              <button
                onClick={() =>
                  handleRunSql('SELECT id, name, marks FROM STUDENTS WHERE marks > 80 ORDER BY marks DESC')
                }
                className={`w-full text-left p-2 rounded-lg border ${theme.border} ${theme.panelBg} hover:bg-slate-500/10 text-[11px] font-mono`}
              >
                SELECT WHERE marks &gt; 80
              </button>
              <button
                onClick={() =>
                  handleRunSql(
                    'SELECT name, dept_name, marks FROM STUDENTS INNER JOIN DEPARTMENTS ON STUDENTS.dept_id = DEPARTMENTS.dept_id'
                  )
                }
                className={`w-full text-left p-2 rounded-lg border ${theme.border} ${theme.panelBg} hover:bg-slate-500/10 text-[11px] font-mono`}
              >
                INNER JOIN (Drops NULL dept)
              </button>
              <button
                onClick={() =>
                  handleRunSql(
                    'SELECT name, dept_name, marks FROM STUDENTS LEFT JOIN DEPARTMENTS ON STUDENTS.dept_id = DEPARTMENTS.dept_id'
                  )
                }
                className={`w-full text-left p-2 rounded-lg border ${theme.border} ${theme.panelBg} hover:bg-slate-500/10 text-[11px] font-mono`}
              >
                LEFT JOIN (Keeps Ananya = NULL)
              </button>
              <button
                onClick={() =>
                  handleRunSql(
                    'SELECT dept_name, COUNT(*) AS total, AVG(marks) AS avg_marks, MAX(marks) AS top_score FROM STUDENTS INNER JOIN DEPARTMENTS ON STUDENTS.dept_id = DEPARTMENTS.dept_id GROUP BY dept_name'
                  )
                }
                className={`w-full text-left p-2 rounded-lg border ${theme.border} ${theme.panelBg} hover:bg-slate-500/10 text-[11px] font-mono`}
              >
                GROUP BY dept_name + AVG/MAX
              </button>
            </div>
          </div>
        )}

        {/* EXP 04: B+ TREE INDEX INSERTION & SPLITTING */}
        {activeExpId === 'exp04' && (
          <div className="space-y-2.5">
            <div className="flex gap-1.5">
              <input
                type="number"
                min="1"
                max="999"
                value={bTreeKeyInput}
                onChange={(e) => setBTreeKeyInput(e.target.value)}
                className={`w-full px-2.5 py-2 rounded-lg border ${theme.border} ${theme.panelBg} ${theme.textPrimary} font-mono text-sm`}
                placeholder="Key (e.g. 45)"
              />
              <button
                onClick={() => handleInsertBTreeKey()}
                className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shrink-0 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Insert Key
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleInsertBTreeKey(45)}
                className="py-1.5 px-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold"
              >
                Insert 45 (Split Leaf)
              </button>
              <button
                onClick={() => handleInsertBTreeKey(25)}
                className="py-1.5 px-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
              >
                Insert 25 (Balanced)
              </button>
            </div>

            <button
              onClick={handleResetBTree}
              className={`w-full py-2 px-2.5 rounded-lg border ${theme.border} ${theme.panelBg} hover:bg-slate-500/10 text-xs font-bold flex items-center justify-center gap-1.5`}
            >
              <Trash2 className="w-3.5 h-3.5" /> Reset B+ Tree to Initial
            </button>
          </div>
        )}

        {/* EXP 05: TABLE SCAN VS INDEX SEEK */}
        {activeExpId === 'exp05' && (
          <div className="space-y-2.5">
            <div className={`text-[11px] font-semibold ${theme.textSecondary}`}>Select Student ID to Seek:</div>
            <div className="grid grid-cols-4 gap-1.5">
              {[102, 106, 110, 113, 114, 115, 116, 108].map((idVal) => (
                <button
                  key={idVal}
                  onClick={() => {
                    setSeekTargetId(idVal);
                    loadSequence(buildIndexVsScanSteps(idVal), true);
                  }}
                  className={`py-1.5 rounded-lg font-mono text-xs font-bold border ${
                    seekTargetId === idVal
                      ? `${theme.accentBg} text-white border-transparent`
                      : `${theme.border} ${theme.textPrimary} hover:bg-slate-500/10`
                  }`}
                >
                  {idVal}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* EXP 06: NORMALIZATION STAGE CONTROLS */}
        {activeExpId === 'exp06' && (
          <div className="space-y-2">
            <div className={`text-[11px] font-semibold ${theme.textSecondary}`}>Jump to Normal Form Stage:</div>
            <div className="grid grid-cols-2 gap-1.5">
              {['UNF', '1NF', '2NF', '3NF'].map((stg) => (
                <button
                  key={stg}
                  onClick={() => {
                    setNormStage(stg);
                    const seq = buildNormalizationSteps(stg);
                    setSteps(seq);
                    setStepIndex(seq.length - 1);
                    setIsRunning(false);
                  }}
                  className={`py-2 px-2 rounded-lg text-xs font-bold border ${
                    normStage === stg
                      ? `${theme.accentBg} text-white border-transparent`
                      : `${theme.border} ${theme.textPrimary} hover:bg-slate-500/10`
                  }`}
                >
                  {stg} Stage
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setNormStage('3NF');
                loadSequence(buildNormalizationSteps('3NF'), true);
              }}
              className="w-full py-2 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
            >
              Animate Full UNF → 3NF
            </button>
          </div>
        )}

        {/* EXP 07: ACID ATOMICITY & WAL RECOVERY */}
        {activeExpId === 'exp07' && (
          <div className="space-y-2">
            <button
              onClick={() => {
                setSimulateCrash(true);
                loadSequence(buildAcidWalSteps(true), true);
              }}
              className={`w-full py-2 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                simulateCrash ? 'bg-rose-600 text-white' : `border ${theme.border} ${theme.textPrimary}`
              }`}
            >
              Simulate Crash & WAL Rollback
            </button>
            <button
              onClick={() => {
                setSimulateCrash(false);
                loadSequence(buildAcidWalSteps(false), true);
              }}
              className={`w-full py-2 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                !simulateCrash ? 'bg-emerald-600 text-white' : `border ${theme.border} ${theme.textPrimary}`
              }`}
            >
              Run Valid Atomic COMMIT
            </button>
          </div>
        )}

        {/* EXP 08: TWO-PHASE LOCKING (2PL) & DEADLOCK */}
        {activeExpId === 'exp08' && (
          <div className="space-y-2">
            <button
              onClick={() => {
                setDeadlockMode(true);
                loadSequence(buildTwoPhaseLockSteps(true), true);
              }}
              className={`w-full py-2 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                deadlockMode ? 'bg-rose-600 text-white' : `border ${theme.border} ${theme.textPrimary}`
              }`}
            >
              <Lock className="w-3.5 h-3.5" /> Trigger T1/T2 Deadlock Cycle
            </button>
            <button
              onClick={() => {
                setDeadlockMode(false);
                loadSequence(buildTwoPhaseLockSteps(false), true);
              }}
              className={`w-full py-2 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                !deadlockMode ? 'bg-emerald-600 text-white' : `border ${theme.border} ${theme.textPrimary}`
              }`}
            >
              <Unlock className="w-3.5 h-3.5" /> Run Conflict-Free Strict 2PL
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // ==========================================================================
  // SUB-PANEL 2: LIVE RELATIONAL TABLE RESULT GRID
  // ==========================================================================
  const renderResultTables = () => {
    const res = currentStep?.resultTable;
    if (!res) return null;

    if (res.multiTables && res.multiTables.length > 0) {
      return (
        <div className="p-2.5 space-y-2.5 overflow-y-auto h-full">
          {res.multiTables.map((tbl, tIdx) => {
            const cols = Object.keys(tbl.rows[0] || {});
            return (
              <div key={tIdx} className={`rounded-lg border ${theme.border} ${theme.panelBg} overflow-hidden`}>
                <div className={`px-3 py-1.5 border-b ${theme.border} ${theme.cardBg} flex items-center justify-between`}>
                  <span className={`font-mono font-bold text-xs ${theme.accentText}`}>{tbl.name}</span>
                  <span className={`font-mono text-[10px] ${theme.textSecondary}`}>{tbl.rows.length} tuples</span>
                </div>
                <div className="overflow-x-auto">
                  <table className={`w-full text-left font-mono ${smartboard ? 'text-sm' : 'text-xs'}`}>
                    <thead>
                      <tr className={`border-b ${theme.border} ${theme.cardBg}`}>
                        {cols.map((c) => (
                          <th key={c} className="px-2.5 py-1.5 font-bold whitespace-nowrap">
                            {c}
                            {tbl.pk.includes(c) && (
                              <span className="ml-1 px-1 py-0.2 rounded bg-amber-500/20 text-amber-400 text-[9px]">PK</span>
                            )}
                            {tbl.fk.includes(c) && (
                              <span className="ml-1 px-1 py-0.2 rounded bg-sky-500/20 text-sky-400 text-[9px]">FK</span>
                            )}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${theme.border}`}>
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-500/5">
                          {cols.map((c) => (
                            <td key={c} className="px-2.5 py-1.5 whitespace-nowrap">
                              {row[c] === null ? <span className="text-amber-400 italic">NULL</span> : String(row[c])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    const rows = res.rows || [];
    const cols = rows.length > 0 ? Object.keys(rows[0]) : [];

    return (
      <div className="flex flex-col h-full overflow-hidden">
        <div className={`shrink-0 px-3 py-1.5 border-b ${theme.border} ${theme.cardBg} flex items-center justify-between`}>
          <span className={`text-xs font-bold flex items-center gap-1.5 ${theme.accentText}`}>
            <Table2 className="w-3.5 h-3.5" />
            {res.title}
          </span>
          <span className={`text-[11px] font-mono ${theme.textSecondary}`}>{rows.length} row(s)</span>
        </div>

        <div className="flex-1 overflow-auto">
          {rows.length === 0 ? (
            <div className={`p-4 text-center text-xs ${theme.textSecondary}`}>0 rows matched current operator predicate.</div>
          ) : (
            <table className={`w-full text-left font-mono ${smartboard ? 'text-sm' : 'text-xs'}`}>
              <thead className={`sticky top-0 ${theme.cardBg} border-b ${theme.border}`}>
                <tr>
                  {cols.map((col) => (
                    <th key={col} className={`px-3 py-1.5 font-bold uppercase tracking-wider ${theme.textSecondary} whitespace-nowrap`}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className={`divide-y ${theme.border}`}>
                {rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-500/10 transition-colors">
                    {cols.map((col) => (
                      <td key={col} className="px-3 py-1.5 whitespace-nowrap">
                        {row[col] === null || row[col] === undefined ? (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold">
                            NULL
                          </span>
                        ) : (
                          String(row[col])
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  };

  // ==========================================================================
  // SUB-PANEL 3: RELATIONAL ALGEBRA, QUERY PLAN & FORMULAS
  // ==========================================================================
  const renderAlgebraAndTheory = () => (
    <div className="flex flex-col gap-3 p-3 overflow-y-auto h-full">
      {/* Live Execution Commentary */}
      <div className={`rounded-xl border ${theme.accentBorder} ${theme.cardBg} p-3`}>
        <div className="flex items-center justify-between mb-1.5">
          <span className={`text-[11px] font-bold uppercase tracking-wider ${theme.accentText}`}>
            Execution Step ({stepIndex + 1}/{steps.length})
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400">
            {currentStep?.tag || 'READY'}
          </span>
        </div>
        <p className={`${smartboard ? 'text-base leading-relaxed' : 'text-xs leading-relaxed'} font-medium ${theme.textPrimary}`}>
          {currentStep?.explanation}
        </p>
      </div>

      {/* Relational Algebra Expression */}
      <div className={`rounded-xl border ${theme.border} ${theme.cardBg} p-3`}>
        <div className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 ${theme.accentText}`}>
          <Code2 className="w-3.5 h-3.5" />
          Relational Algebra & Formal Notation
        </div>
        <div
          className={`p-2.5 rounded-lg border ${theme.border} ${theme.panelBg} font-mono ${
            smartboard ? 'text-sm' : 'text-xs'
          } text-emerald-400 break-words`}
        >
          {currentStep?.relAlg}
        </div>
      </div>

      {/* Query Execution Plan Tree */}
      {currentStep?.planNodes && (
        <div className={`rounded-xl border ${theme.border} ${theme.cardBg} p-3`}>
          <div className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 ${theme.accentText}`}>
            <GitFork className="w-3.5 h-3.5" />
            Physical Execution Plan
          </div>
          <div className="space-y-1.5">
            {currentStep.planNodes.map((node, idx) => {
              const isActive = node.id === currentStep.activeStage;
              return (
                <div
                  key={node.id}
                  className={`px-2.5 py-1.5 rounded-lg border flex items-center justify-between font-mono text-xs ${
                    isActive ? theme.activeStepBg : `${theme.border} ${theme.panelBg} ${theme.textSecondary}`
                  }`}
                >
                  <span>
                    {idx + 1}. {node.label}
                  </span>
                  <span className="text-[10px] opacity-80">{node.cost}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* How It Works & DBMS Formulas */}
      <div className={`rounded-xl border ${theme.border} ${theme.cardBg} p-3 space-y-2.5`}>
        <div className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${theme.accentText}`}>
          <Layers className="w-3.5 h-3.5" />
          How It Works & DBMS Formulas
        </div>

        <p className={`${smartboard ? 'text-sm leading-relaxed' : 'text-xs leading-relaxed'} ${theme.textSecondary}`}>
          {activeExp.howItWorks}
        </p>

        <div className="space-y-1.5 pt-1">
          {activeExp.formulas.map((fm, i) => (
            <div
              key={i}
              className={`px-2.5 py-1.5 rounded-lg border ${theme.border} ${theme.panelBg} font-mono text-[11px] ${theme.textPrimary}`}
            >
              {fm}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ==========================================================================
  // MAIN RENDER
  // ==========================================================================
  return (
    <div className={`flex flex-col h-dvh w-full overflow-hidden ${theme.appBg} ${theme.textPrimary}`}>
      {/* TOP CLASSROOM HEADER BAR */}
      <header
        className={`shrink-0 border-b ${theme.border} ${theme.panelBg} px-3 sm:px-4 py-2 flex items-center justify-between gap-2 z-20`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => setLeftCollapsed((c) => !c)}
            title="Toggle Syllabus & Controls Sidebar"
            className={`hidden lg:flex p-2 rounded-lg border ${theme.border} ${theme.textPrimary} hover:bg-slate-500/10`}
          >
            <Table2 className={`w-4 h-4 ${theme.accentText}`} />
          </button>

          <div className={`p-1.5 rounded-lg ${theme.accentBg} text-white shrink-0`}>
            <Database className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold tracking-tight text-sm sm:text-base truncate">
                QueryLab <span className={theme.accentText}>DBMS</span>
              </h1>
              <span className="hidden md:inline-block text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-bold">
                SQL & Storage Engine Lab
              </span>
            </div>
            <p className={`text-[11px] truncate ${theme.textSecondary}`}>{activeExp.title}</p>
          </div>
        </div>

        {/* Right Controls: Smartboard Mode, 4 Themes, Web Audio, ? Lab Guide */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => setSmartboard((s) => !s)}
            title="Enlarge B+ tree blocks, join arrows, lock badges, and table text for smartboards"
            className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition ${
              smartboard
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                : `${theme.border} ${theme.textPrimary} hover:bg-slate-500/10`
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Smartboard</span>
          </button>

          <select
            aria-label="Select Lab Theme"
            value={themeId}
            onChange={(e) => setThemeId(e.target.value)}
            className={`px-2 py-1.5 rounded-lg border ${theme.border} ${theme.cardBg} ${theme.textPrimary} text-xs font-semibold cursor-pointer max-w-[125px] sm:max-w-none`}
          >
            {Object.values(THEMES).map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsMuted((m) => !m)}
            title={isMuted ? 'Unmute Query & Lock Audio Cues' : 'Mute Audio'}
            className={`p-2 rounded-lg border ${theme.border} ${theme.textPrimary} hover:bg-slate-500/10`}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            onClick={() => setShowGuide(true)}
            className={`px-2.5 py-1.5 rounded-lg border ${theme.accentBorder} ${theme.accentText} hover:bg-sky-500/10 text-xs font-bold flex items-center gap-1`}
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden md:inline">Lab Guide</span>
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT ZONE (DESKTOP `lg:`): COLLAPSIBLE SYLLABUS & CONTROLS */}
        {!leftCollapsed && (
          <aside
            className={`hidden lg:flex flex-col shrink-0 border-r ${theme.border} ${theme.panelBg} ${
              smartboard ? 'w-80 xl:w-96' : 'w-72 xl:w-80'
            }`}
          >
            {renderSyllabusAndControls()}
          </aside>
        )}

        {/* CENTER ZONE: METRICS STRIP + SQL BAR + 60FPS CANVAS + RESULT TABLE + TRANSPORT */}
        <section
          className={`flex-1 flex flex-col min-w-0 min-h-0 ${
            mobileTab !== 'visualizer' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Live Execution Cost Metrics Strip */}
          <div
            className={`shrink-0 grid grid-cols-4 border-b ${theme.border} ${theme.panelBg} divide-x ${theme.border}`}
          >
            <div className="px-2.5 py-1.5 text-center">
              <div className={`text-[10px] uppercase tracking-wider ${theme.textSecondary}`}>Rows / Keys</div>
              <div className={`font-mono font-extrabold ${smartboard ? 'text-lg' : 'text-sm'} text-amber-400`}>
                {metrics.scanned}
              </div>
            </div>
            <div className="px-2.5 py-1.5 text-center">
              <div className={`text-[10px] uppercase tracking-wider ${theme.textSecondary}`}>Disk Page I/O</div>
              <div className={`font-mono font-extrabold ${smartboard ? 'text-lg' : 'text-sm'} text-rose-400`}>
                {metrics.diskIo}
              </div>
            </div>
            <div className="px-2.5 py-1.5 text-center">
              <div className={`text-[10px] uppercase tracking-wider ${theme.textSecondary}`}>Result Tuples</div>
              <div className={`font-mono font-extrabold ${smartboard ? 'text-lg' : 'text-sm'} text-emerald-400`}>
                {metrics.output}
              </div>
            </div>
            <div className="px-2.5 py-1.5 text-center">
              <div className={`text-[10px] uppercase tracking-wider ${theme.textSecondary}`}>Planner Cost</div>
              <div className={`font-mono font-extrabold ${smartboard ? 'text-base' : 'text-xs'} ${theme.accentText} truncate`}>
                {metrics.costMs}
              </div>
            </div>
          </div>

          {/* Inline Editable SQL Bar (Desktop Quick Access for Exp 01 - Exp 03) */}
          {(activeExpId === 'exp01' || activeExpId === 'exp02' || activeExpId === 'exp03') && (
            <div className={`hidden sm:flex shrink-0 border-b ${theme.border} ${theme.cardBg} px-3 py-1.5 items-center gap-2`}>
              <span className={`font-mono text-xs font-bold ${theme.accentText} shrink-0`}>SQL&gt;</span>
              <input
                type="text"
                value={sqlInput}
                onChange={(e) => setSqlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleRunSql();
                }}
                className={`flex-1 bg-transparent font-mono ${
                  smartboard ? 'text-sm' : 'text-xs'
                } ${theme.textPrimary} focus:outline-none`}
              />
              <button
                onClick={() => handleRunSql()}
                className="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shrink-0"
              >
                Execute
              </button>
            </div>
          )}

          {/* High-DPI 60FPS DBMS Engine Canvas */}
          <div className="flex-1 relative min-h-[190px] overflow-hidden">
            <DBMSCanvas step={currentStep} theme={theme} smartboard={smartboard} />

            {/* Mobile Step Overlay Pill */}
            <div className="lg:hidden absolute bottom-2 left-2 right-2 pointer-events-none">
              <div className={`px-3 py-1.5 rounded-lg border ${theme.border} ${theme.panelBg}/95 backdrop-blur-sm shadow`}>
                <p className={`text-[11px] font-medium truncate ${theme.textPrimary}`}>
                  <span className={`font-mono font-bold mr-1.5 ${theme.accentText}`}>[{currentStep?.tag}]</span>
                  {currentStep?.explanation}
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Live Relational Result Table Grid (Below Canvas) */}
          <div className={`hidden lg:flex flex-col h-44 xl:h-52 shrink-0 border-t ${theme.border} ${theme.panelBg}`}>
            {renderResultTables()}
          </div>

          {/* Bottom Execution Transport Bar (RUN / PAUSE / STEP / RESET / SPEED) */}
          <div
            className={`shrink-0 border-t ${theme.border} ${theme.panelBg} px-3 py-2 flex flex-wrap items-center justify-between gap-2`}
          >
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  if (stepIndex >= steps.length - 1) {
                    setStepIndex(0);
                    setIsRunning(true);
                  } else {
                    setIsRunning((r) => !r);
                  }
                }}
                className={`px-3.5 py-2 rounded-lg font-bold text-xs flex items-center gap-1.5 text-white shadow-sm transition ${
                  isRunning ? 'bg-amber-600 hover:bg-amber-500' : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isRunning ? 'PAUSE' : 'RUN'}</span>
              </button>

              <button
                onClick={handleStepForward}
                disabled={stepIndex >= steps.length - 1}
                className={`px-3 py-2 rounded-lg border ${theme.border} ${theme.cardBg} ${theme.textPrimary} hover:bg-slate-500/10 disabled:opacity-40 font-bold text-xs flex items-center gap-1`}
              >
                <StepForward className="w-4 h-4" />
                <span>STEP</span>
              </button>

              <button
                onClick={handleReset}
                className={`px-3 py-2 rounded-lg border ${theme.border} ${theme.cardBg} ${theme.textPrimary} hover:bg-slate-500/10 font-bold text-xs flex items-center gap-1`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">RESET</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className={`text-[11px] font-semibold hidden sm:inline ${theme.textSecondary}`}>Speed:</span>
              {[0.5, 1, 2, 3].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setSpeed(spd)}
                  className={`px-2 py-1.5 rounded-md font-mono text-xs font-bold border transition ${
                    speed === spd
                      ? `${theme.accentBg} text-white border-transparent`
                      : `${theme.border} ${theme.textSecondary} hover:bg-slate-500/10`
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RIGHT ZONE (DESKTOP `lg:`): RELATIONAL ALGEBRA, QUERY PLAN & FORMULAS */}
        <aside
          className={`hidden lg:flex flex-col shrink-0 border-l ${theme.border} ${theme.panelBg} ${
            smartboard ? 'w-80 xl:w-96' : 'w-72 xl:w-80'
          }`}
        >
          {renderAlgebraAndTheory()}
        </aside>

        {/* MOBILE / TABLET (<lg) TAB VIEWS */}
        {mobileTab === 'labs' && (
          <div className={`flex-1 lg:hidden overflow-hidden ${theme.panelBg}`}>{renderSyllabusAndControls()}</div>
        )}
        {mobileTab === 'tables' && (
          <div className={`flex-1 lg:hidden overflow-hidden ${theme.panelBg}`}>{renderResultTables()}</div>
        )}
        {mobileTab === 'theory' && (
          <div className={`flex-1 lg:hidden overflow-hidden ${theme.panelBg}`}>{renderAlgebraAndTheory()}</div>
        )}
      </main>

      {/* MOBILE / TABLET (<lg) 4-TAB NAVIGATION BAR */}
      <nav className={`lg:hidden shrink-0 border-t ${theme.border} ${theme.panelBg} grid grid-cols-4`}>
        {[
          { id: 'visualizer', label: '1. Visualizer', icon: Smartphone },
          { id: 'labs', label: '2. Labs & SQL', icon: Sliders },
          { id: 'tables', label: '3. Result Tables', icon: Table2 },
          { id: 'theory', label: '4. Algebra & Info', icon: Activity }
        ].map((tab) => {
          const IconComp = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setMobileTab(tab.id)}
              className={`py-2.5 px-1 flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition ${
                active ? theme.accentText : theme.textSecondary
              }`}
            >
              <IconComp className="w-4 h-4" />
              <span className="truncate max-w-full">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* BUILT-IN ? INSTRUCTIONS / LAB GUIDE MODAL */}
      {showGuide && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className={`w-full max-w-2xl max-h-[88dvh] flex flex-col rounded-2xl border ${theme.border} ${theme.panelBg} shadow-2xl overflow-hidden`}
          >
            <div className={`px-5 py-4 border-b ${theme.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <HelpCircle className={`w-5 h-5 ${theme.accentText}`} />
                <h2 className="font-extrabold text-base sm:text-lg">QueryLab DBMS — Classroom & Student Lab Guide</h2>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className={`p-1.5 rounded-lg border ${theme.border} hover:bg-slate-500/10`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3.5 text-xs sm:text-sm leading-relaxed">
              <div className={`p-3.5 rounded-xl border ${theme.border} ${theme.cardBg}`}>
                <h3 className={`font-bold mb-1 ${theme.accentText}`}>1. Interactive SQL & Join Execution (Exp 01 – Exp 03)</h3>
                <p className={theme.textSecondary}>
                  Edit queries in the <strong>SQL&gt;</strong> bar (supporting <code>SELECT</code>, <code>WHERE</code>,{' '}
                  <code>INNER JOIN</code>, <code>LEFT JOIN</code>, <code>GROUP BY</code>, <code>HAVING</code>, and{' '}
                  <code>ORDER BY</code>) and watch tuples flow through Relational Algebra operators (<code>σ</code>,{' '}
                  <code>⋈</code>, <code>γ</code>, <code>π</code>) into the live Result Table below.
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border ${theme.border} ${theme.cardBg}`}>
                <h3 className={`font-bold mb-1 ${theme.accentText}`}>2. Order-4 B+ Tree Indexing & Page I/O (Exp 04 – Exp 05)</h3>
                <p className={theme.textSecondary}>
                  Insert custom keys (such as <strong>45</strong>) into the Order-4 B+ Tree to observe leaf overflow
                  splitting and middle-key promotion while preserving linked leaf pointers. Compare <code>O(N)</code> Full
                  Table Scans against <code>O(log N)</code> Index Seeks in Exp 05.
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border ${theme.border} ${theme.cardBg}`}>
                <h3 className={`font-bold mb-1 ${theme.accentText}`}>3. Schema Normalization (Exp 06: 1NF → 2NF → 3NF)</h3>
                <p className={theme.textSecondary}>
                  Use <strong>STEP</strong> or stage buttons to eliminate multi-valued repeating groups, partial
                  dependencies, and transitive dependencies into clean Primary Key (<code>PK</code>) and Foreign Key (
                  <code>FK</code>) relations.
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border ${theme.border} ${theme.cardBg}`}>
                <h3 className={`font-bold mb-1 ${theme.accentText}`}>4. ACID WAL Recovery & 2PL Deadlocks (Exp 07 – Exp 08)</h3>
                <p className={theme.textSecondary}>
                  Simulate mid-transaction crashes with Write-Ahead Log (<code>WAL</code>) UNDO recovery, or step through
                  concurrent transactions <code>T1</code> and <code>T2</code> acquiring Exclusive Locks (<code>X-Lock</code>)
                  to inspect Wait-For Graph deadlock detection and victim rollback.
                </p>
              </div>
            </div>

            <div className={`px-5 py-3 border-t ${theme.border} flex justify-end`}>
              <button
                onClick={() => setShowGuide(false)}
                className={`px-4 py-2 rounded-lg ${theme.accentBg} text-white font-bold text-xs flex items-center gap-1.5`}
              >
                <Check className="w-4 h-4" /> Ready for Lab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}