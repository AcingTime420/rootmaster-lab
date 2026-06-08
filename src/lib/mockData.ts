export const stats = {
  projects: 24,
  devices: 187,
  firmwareRecords: 1342,
  openTasks: 58,
  compliance: 94,
  testRuns: 312,
};

export const projects = [
  { id: "p1", name: "Galaxy S24 Diagnostics Suite", status: "Active", progress: 72, owner: "A. Chen", devices: 14, updated: "2h ago" },
  { id: "p2", name: "One UI Research Concepts", status: "Active", progress: 45, owner: "M. Park", devices: 8, updated: "1d ago" },
  { id: "p3", name: "Firmware Metadata Indexing", status: "Review", progress: 88, owner: "J. Singh", devices: 22, updated: "3h ago" },
  { id: "p4", name: "AI Troubleshooting Knowledge Base", status: "Active", progress: 60, owner: "L. Rossi", devices: 5, updated: "5h ago" },
  { id: "p5", name: "Compliance Audit Q3", status: "Planning", progress: 18, owner: "K. Yoo", devices: 0, updated: "2d ago" },
  { id: "p6", name: "Log Analysis Workspace v2", status: "Active", progress: 54, owner: "T. Nakamura", devices: 11, updated: "6h ago" },
];

export const devices = [
  { id: "d1", model: "Galaxy S24 Ultra", codename: "e3q", android: "14", oneui: "6.1", status: "Available", serial: "RZ8...A12" },
  { id: "d2", model: "Galaxy Z Fold5", codename: "q5q", android: "14", oneui: "6.0", status: "In Use", serial: "RFC...77B" },
  { id: "d3", model: "Galaxy A54", codename: "a54x", android: "14", oneui: "6.1", status: "Available", serial: "R9X...3K2" },
  { id: "d4", model: "Galaxy Tab S9", codename: "gts9", android: "14", oneui: "6.1", status: "Maintenance", serial: "RFA...90M" },
  { id: "d5", model: "Pixel 8 Pro", codename: "husky", android: "14", oneui: "—", status: "Available", serial: "27...09P" },
  { id: "d6", model: "Galaxy S23", codename: "dm3q", android: "14", oneui: "6.1", status: "In Use", serial: "RZ8...B44" },
];

export const firmware = [
  { id: "f1", device: "Galaxy S24 Ultra", version: "UP1A.231005.007", build: "S928BXXU2AXJ3", region: "EUX", size: "7.8 GB", date: "2024-10-12" },
  { id: "f2", device: "Galaxy Z Fold5", version: "UP1A.231005.007", build: "F946BXXU1BWKE", region: "INS", size: "6.4 GB", date: "2024-09-30" },
  { id: "f3", device: "Galaxy A54", version: "UP1A.231005.007", build: "A546BXXU8CXJ1", region: "XSP", size: "5.1 GB", date: "2024-10-05" },
  { id: "f4", device: "Galaxy Tab S9", version: "UP1A.231005.007", build: "X716BXXU1BWL2", region: "XAR", size: "6.9 GB", date: "2024-08-22" },
  { id: "f5", device: "Galaxy S23", version: "UP1A.231005.007", build: "S911BXXSEEXJ5", region: "DBT", size: "6.2 GB", date: "2024-10-01" },
];

export const milestones = [
  { id: "m1", title: "Knowledge Base v1.0 Launch", project: "AI Troubleshooting", due: "Jun 25, 2026", progress: 78, status: "On Track" },
  { id: "m2", title: "Compliance Audit Submission", project: "Compliance Q3", due: "Jul 02, 2026", progress: 35, status: "At Risk" },
  { id: "m3", title: "One UI Concept Review", project: "UI Research", due: "Jun 18, 2026", progress: 92, status: "On Track" },
  { id: "m4", title: "Firmware Index Beta", project: "Metadata Indexing", due: "Jul 12, 2026", progress: 60, status: "On Track" },
];

export const tasks = [
  { id: "t1", title: "Document S24 boot sequence analysis", assignee: "A. Chen", priority: "High", status: "In Progress" },
  { id: "t2", title: "Catalog Tab S9 firmware variants", assignee: "J. Singh", priority: "Medium", status: "Todo" },
  { id: "t3", title: "Review compliance checklist GDPR-12", assignee: "K. Yoo", priority: "High", status: "Review" },
  { id: "t4", title: "Onboard new lab device: Galaxy A35", assignee: "M. Park", priority: "Low", status: "Todo" },
  { id: "t5", title: "Update KB article: Boot loop diagnostics", assignee: "L. Rossi", priority: "Medium", status: "Done" },
];

export const releases = [
  { id: "r1", name: "Platform v2.4.0", channel: "Stable", date: "Jun 02, 2026", notes: "Dashboard widgets, AI assistant v2" },
  { id: "r2", name: "Platform v2.5.0-beta", channel: "Beta", date: "Jun 14, 2026", notes: "Plugin framework, new log parser" },
  { id: "r3", name: "Platform v2.3.2", channel: "Stable", date: "May 18, 2026", notes: "Bug fixes, perf improvements" },
];

export const kbArticles = [
  { id: "k1", title: "Diagnosing Android boot loops", category: "Diagnostics", views: 1240 },
  { id: "k2", title: "Reading dmesg and logcat efficiently", category: "Log Analysis", views: 980 },
  { id: "k3", title: "Firmware metadata schema reference", category: "Firmware", views: 1670 },
  { id: "k4", title: "One UI spacing & motion guidelines", category: "Design", views: 540 },
  { id: "k5", title: "Lab device intake checklist", category: "Operations", views: 420 },
  { id: "k6", title: "Compliance: data retention policies", category: "Compliance", views: 310 },
];

export const testRuns = [
  { id: "tr1", suite: "Diagnostics Smoke", device: "Galaxy S24 Ultra", result: "Passed", pass: 142, fail: 2, duration: "8m 12s" },
  { id: "tr2", suite: "Firmware Parser", device: "—", result: "Passed", pass: 88, fail: 0, duration: "3m 04s" },
  { id: "tr3", suite: "Log Analyzer Regression", device: "Galaxy Z Fold5", result: "Failed", pass: 71, fail: 4, duration: "11m 50s" },
  { id: "tr4", suite: "KB Search Relevance", device: "—", result: "Passed", pass: 56, fail: 1, duration: "1m 22s" },
];

export const compliance = [
  { id: "c1", control: "Data retention policy review", area: "GDPR", status: "Compliant", due: "Jul 1" },
  { id: "c2", control: "Access logs quarterly audit", area: "SOC 2", status: "In Review", due: "Jun 28" },
  { id: "c3", control: "Encryption-at-rest verification", area: "ISO 27001", status: "Compliant", due: "Aug 14" },
  { id: "c4", control: "Vendor risk assessment", area: "Internal", status: "Action Needed", due: "Jun 20" },
];

export const plugins = [
  { id: "pl1", name: "Logcat Pretty Printer", author: "core-team", version: "1.4.0", installed: true },
  { id: "pl2", name: "Firmware Diff Viewer", author: "core-team", version: "0.9.2", installed: true },
  { id: "pl3", name: "Markdown KB Importer", author: "community", version: "2.1.0", installed: false },
  { id: "pl4", name: "Jira Sync", author: "integrations", version: "1.0.3", installed: false },
];

export const activity = [
  { id: "a1", who: "A. Chen", what: "uploaded log bundle to", target: "Galaxy S24 Diagnostics Suite", when: "12m ago" },
  { id: "a2", who: "AI Assistant", what: "suggested 3 fixes in", target: "Boot loop investigation #218", when: "32m ago" },
  { id: "a3", who: "J. Singh", what: "indexed 24 firmware records for", target: "Tab S9 family", when: "1h ago" },
  { id: "a4", who: "K. Yoo", what: "updated compliance control", target: "GDPR-12", when: "3h ago" },
  { id: "a5", who: "M. Park", what: "published KB article", target: "One UI spacing guidelines", when: "5h ago" },
];

export const chartData = [
  { day: "Mon", logs: 24, tests: 12 },
  { day: "Tue", logs: 31, tests: 18 },
  { day: "Wed", logs: 28, tests: 14 },
  { day: "Thu", logs: 42, tests: 22 },
  { day: "Fri", logs: 38, tests: 28 },
  { day: "Sat", logs: 18, tests: 8 },
  { day: "Sun", logs: 14, tests: 5 },
];
