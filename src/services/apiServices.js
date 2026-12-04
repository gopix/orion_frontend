
// const BASE_URL = import.meta.env.VITE_API_URL;

// // ── Auth ─────────────────────────────────────────────────────

// export const registerUser = async (userName, email, password, organizationId) => {
//   const response = await fetch(`${BASE_URL}/auth/register`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       user_name: userName,
//       email,
//       password,
//       organization_id: Number(organizationId)
//     })
//   });
//   return response.json();
// };

// export const loginUser = async (email, password) => {
//   const response = await fetch(`${BASE_URL}/auth/login`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ email, password })
//   });
//   return response.json();
// };



// // ── Template ─────────────────────────────────────────────────

// // GET all checks from master table
// export const getMasterAccessibilityChecks = async () => {
//   const response = await fetch(`${BASE_URL}/accessibility/master_accessibility_check`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // POST save master template rows
// export const saveMasterTemplate = async (rows) => {
//   const response = await fetch(`${BASE_URL}/accessibility/master_accessibility_check`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ rows })
//   });
//   return response;
// };

// // POST clone master template to organization
// export const cloneMasterTemplate = async (organizationId, projectId) => {
//   const response = await fetch(`${BASE_URL}/accessibility/master_accessibility_check/clone`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ organization_id: Number(organizationId), project_id: projectId })
//   });
//   return response;
// };

// // GET organization-wise cloned template entries
// export const getOrganizationWiseTemplate = async (organizationId) => {
//   const response = await fetch(
//     `${BASE_URL}/accessibility/master_accessibility_check/OrganizationWiseTemplate/${organizationId}`,
//     {
//       method: "GET",
//       headers: { "Content-Type": "application/json" }
//     }
//   );
//   return response.json();
// };

// // POST run accessibility checks
// export const runAccessibilityChecks = async (organizationId, projectId) => {
//   const response = await fetch(`${BASE_URL}/accessibility/run-checks`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       organization_id: Number(organizationId),
//       project_id: projectId,
//       context: {},
//       include_org_level_fallback: true
//     })
//   });
//   return response;
// };


// // ── Validate PDF ──────────────────────────────────────────────
// // POST /api/v1/accessibility/validate-pdf
// // Swagger: multipart/form-data — only field is "file" (required, binary)
// export const validatePdf = async (pdfFile) => {
//   const formData = new FormData();
//   formData.append("file", pdfFile, pdfFile.name);

//   const response = await fetch(`${BASE_URL}/accessibility/validate-pdf`, {
//     method: "POST",
//     body: formData,
//     // Do NOT set Content-Type header — browser sets it with boundary automatically
//   });
//   return response;
// };

// // ── Orion Validate PDF (new API) ──────────────────────────────
// // POST /api/v1/accessibility/orion-validate-pdf
// // Query params: organization_id, project_id
// // Body: multipart/form-data with "file"
// export const orionValidatePdf = async (pdfFile, organizationId = 1, projectId = 1) => {
//   const formData = new FormData();
//   formData.append("file", pdfFile, pdfFile.name);

//   const url = `${BASE_URL}/accessibility/orion-validate-pdf?organization_id=${organizationId}&project_id=${projectId}`;

//   const response = await fetch(url, {
//     method: "POST",
//     body: formData,
//     // Do NOT set Content-Type — browser sets it with boundary automatically
//   });
//   return response;
// };

// // ── Orion Validate PPT (new API) ────────────────────────────────
// // POST /api/v1/ppt-accessibility/orion-validate-ppt
// // Query params: organization_id, project_id
// // Body: multipart/form-data with "file"
// export const orionValidatePpt = async (pptFile, organizationId = 1, projectId = 1) => {
//   const formData = new FormData();
//   formData.append("file", pptFile, pptFile.name);

//   const url = `${BASE_URL}/ppt-accessibility/orion-validate-ppt?organization_id=${organizationId}&project_id=${projectId}`;

//   const response = await fetch(url, {
//     method: "POST",
//     body: formData,
//     // Do NOT set Content-Type — browser sets it with boundary automatically
//   });
//   return response;
// };

// // ── Orion Validate Word (new API) ───────────────────────────────
// // POST /api/v1/word-accessibility/orion-validate-word
// // Query params: organization_id, project_id
// // Body: multipart/form-data with "file"
// export const orionValidateWord = async (wordFile, organizationId = 1, projectId = 1) => {
//   const formData = new FormData();
//   formData.append("file", wordFile, wordFile.name);

//   const url = `${BASE_URL}/word-accessibility/orion-validate-word?organization_id=${organizationId}&project_id=${projectId}`;

//   const response = await fetch(url, {
//     method: "POST",
//     body: formData,
//     // Do NOT set Content-Type — browser sets it with boundary automatically
//   });
//   return response;
// };

// // ── Orion Remediate Word ────────────────────────────────────────
// // POST /api/v1/word-accessibility/orion-remediate-word
// // Query params: organization_id, project_id, user_id
// // Body: multipart/form-data with "file"
// // Returns: response_code 202, message, data { job_id, status, status_url, download_url, report_url }, errors
// export const orionRemediateWord = async (wordFile, organizationId = 1, projectId = 1, userId = 1) => {
//   const formData = new FormData();
//   formData.append("file", wordFile, wordFile.name);

//   const url = `${BASE_URL}/word-accessibility/orion-remediate-word?organization_id=${organizationId}&project_id=${projectId}&user_id=${userId}`;

//   const response = await fetch(url, {
//     method: "POST",
//     body: formData,
//     // Do NOT set Content-Type — browser sets it with boundary automatically
//   });
//   return response;
// };

// // ── Word Remediation Status ─────────────────────────────────────
// // GET /api/v1/word-accessibility/word-remediation-status/{job_id}
// // Path param: job_id (string, required)
// // pending / running -> job_id, status, status_url, hint
// // completed -> document, summary, issues_fixed, issues_failed, remediation_results, download_url
// // failed -> job_id, status, error, status_url
// export const getWordRemediationStatus = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/word-accessibility/word-remediation-status/${jobId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" },
//   });
//   return response;
// };

// // ── Download Remediated Word ────────────────────────────────────
// // GET /api/v1/word-accessibility/download-remediated-word/{job_id}
// // Path param: job_id (string, required)
// // Returns: the remediated Word file (binary)
// export const downloadRemediatedWord = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/word-accessibility/download-remediated-word/${jobId}`, {
//     method: "GET",
//   });
//   return response;
// };

// // ── Word Accessibility Dashboard ────────────────────────────────
// // GET /api/v1/word-accessibility/dashboard/word/{job_id}
// // Path param: job_id (string, required)
// // Returns: response_code, message, data { job_id, status, created_at, document, dashboard, summary }
// export const getWordAccessibilityDashboard = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/word-accessibility/dashboard/word/${jobId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" },
//   });
//   return response;
// };

// // ── Orion Remediate PPT ────────────────────────────────────────
// // POST /api/v1/ppt-accessibility/orion-remediate-ppt
// // Query params: organization_id, project_id
// // Body: multipart/form-data with "file"
// // Returns: response_code 202, message, data { job_id, status, status_url, download_url, report_url }, errors
// export const orionRemediatePpt = async (pptFile, organizationId = 1, projectId = 1) => {
//   const formData = new FormData();
//   formData.append("file", pptFile, pptFile.name);

//   const url = `${BASE_URL}/ppt-accessibility/orion-remediate-ppt?organization_id=${organizationId}&project_id=${projectId}`;

//   const response = await fetch(url, {
//     method: "POST",
//     body: formData,
//     // Do NOT set Content-Type — browser sets it with boundary automatically
//   });
//   return response;
// };

// // ── PPT Remediation Status ──────────────────────────────────────
// // GET /api/v1/ppt-accessibility/ppt-remediation-status/{job_id}
// // Path param: job_id (string, required)
// export const getPptRemediationStatus = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/ppt-accessibility/ppt-remediation-status/${jobId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" },
//   });
//   return response;
// };

// // ── Download Remediated PPT ─────────────────────────────────────
// // GET /api/v1/ppt-accessibility/download-remediated-ppt/{job_id}
// // Path param: job_id (string, required)
// // Returns: the remediated PPT file (binary)
// export const downloadRemediatedPpt = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/ppt-accessibility/download-remediated-ppt/${jobId}`, {
//     method: "GET",
//   });
//   return response;
// };

// // ── PPT Remediation Report ──────────────────────────────────────
// // GET /api/v1/ppt-accessibility/remediation-report/{job_id}
// // Path param: job_id (string, required)
// export const getPptRemediationReport = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/ppt-accessibility/remediation-report/${jobId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" },
//   });
//   return response;
// };

// // ── PPT Accessibility Dashboard ─────────────────────────────────
// // GET /api/v1/ppt-accessibility/dashboard/ppt/{job_id}
// // Path param: job_id (string, required)
// // Returns: four headline KPIs for a completed remediation job
// export const getPptAccessibilityDashboard = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/ppt-accessibility/dashboard/ppt/${jobId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" },
//   });
//   return response;
// };

// // ── Orion Remediate PDF ───────────────────────────────────────
// // POST /api/v1/accessibility/orion-remediate-pdf
// // Query params: organization_id, project_id
// // Body: multipart/form-data with "file"
// // Returns: job_id, status, issues_detected, issues_fixed, issues_remaining,
// //          auto_fixable_count, download_url, report_url
// export const orionRemediatePdf = async (pdfFile, organizationId = 1, projectId = 1) => {
//   const formData = new FormData();
//   formData.append("file", pdfFile, pdfFile.name);

//   const url = `${BASE_URL}/accessibility/orion-remediate-pdf?organization_id=${organizationId}&project_id=${projectId}`;

//   const response = await fetch(url, {
//     method: "POST",
//     body: formData,
//     // Do NOT set Content-Type — browser sets it with boundary automatically
//   });
//   return response;
// };

// // ── Remediation Status ────────────────────────────────────────
// // GET /api/v1/accessibility/remediation-status/{job_id}
// // Path param: job_id (string, required)
// // Returns: response_code, message, data, errors
// export const getRemediationStatus = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/accessibility/remediation-status/${jobId}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" },
//   });
//   return response;
// };

// // ── Remediation Report (NEW) ──────────────────────────────────
// // GET /api/v1/accessibility/remediation-report/{job_id}
// // Path param: job_id (string, required)
// // Returns: response_code, message, data (full validation + remediation + re-validation report), errors
// export const getRemediationReport = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/accessibility/remediation-report/${jobId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" },
//   });
//   return response;
// };

// // ── Download Remediated PDF ────────────────────────────────────
// // GET /api/v1/accessibility/download-remediated-pdf/{job_id}
// // Path param: job_id (string, required)
// // Returns: the remediated PDF file (binary)
// export const downloadRemediatedPdf = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/accessibility/download-remediated-pdf/${jobId}`, {
//     method: "GET",
//   });
//   return response;
// };

// // ── Accessibility Dashboard (NEW) ───────────────────────────────
// // GET /api/v1/accessibility/dashboard/{job_id}
// // Path param: job_id (string, required)
// // Returns: response_code, message, data (dashboard: accessibility_score, pdfua_compliance, wcag_risk, critical_issues, ...)
// export const getAccessibilityDashboard = async (jobId) => {
//   const response = await fetch(`${BASE_URL}/accessibility/dashboard/${jobId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" },
//   });
//   return response;
// };

// // ── MIS — Accessibility Audit Template (NEW) ────────────────────
// // GET /api/v1/accessibility/accessibility-audit-template/{organization_id}
// // Path param: organization_id (integer, required)
// // Returns: accessibility MIS rows for an organization with user/role/org metadata
// export const getAccessibilityAuditTemplate = async (organizationId) => {
//   const response = await fetch(
//     `${BASE_URL}/accessibility/accessibility-audit-template/${organizationId}`,
//     {
//       method: "GET",
//       headers: { "Accept": "application/json" },
//     }
//   );
//   return response;
// };

// // GET /api/v1/accessibility/accessibility-audit-template/{organization_id}/csv
// // Path param: organization_id (integer, required)
// // Returns: a CSV file (binary) of accessibility MIS rows for the organization
// export const exportAccessibilityAuditTemplateCsv = async (organizationId) => {
//   const response = await fetch(
//     `${BASE_URL}/accessibility/accessibility-audit-template/${organizationId}/csv`,
//     {
//       method: "GET",
//       headers: { "Accept": "application/octet-stream" },
//     }
//   );
//   return response;
// };


// // GET all organizations  (GET /api/v1/master-setup/organizations)
// export const getOrganizations = async () => {
//   const response = await fetch(`${BASE_URL}/master-setup/organizations`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // ── Book Forge ───────────────────────────────────────────────

// // POST /api/v1/book-forge/projects  (Create Project)
// export const createBookForgeProject = async (payload) => {
//   const response = await fetch(`${BASE_URL}/book-forge/projects`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // GET /api/v1/book-forge/projects  (List Projects, paginated)
// export const getBookForgeProjects = async (skip = 0, limit = 100, bookStatus) => {
//   const params = new URLSearchParams({ skip, limit });
//   if (bookStatus) params.append("book_status", bookStatus);
//   const response = await fetch(`${BASE_URL}/book-forge/projects?${params.toString()}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/book-forge/projects/{project_id}  (Get Project)
// export const getBookForgeProjectById = async (projectId) => {
//   const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // PUT /api/v1/book-forge/projects/{project_id}  (Update Project)
// export const updateBookForgeProject = async (projectId, payload) => {
//   const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // DELETE /api/v1/book-forge/projects/{project_id}  (Soft-delete Project)
// export const deleteBookForgeProject = async (projectId) => {
//   const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}`, {
//     method: "DELETE",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // POST /api/v1/book-forge/projects/{project_id}/documents  (Upload Document)
// export const uploadBookForgeDocument = async (projectId, file, createdBy, documentType = "") => {
//   const formData = new FormData();
//   // Backend expects the multipart field named "files" (see Swagger: POST
//   // /book-forge/projects/{project_id}/documents) — sending it as "file" is
//   // what was silently failing against the real API.
//   formData.append("files", file);
//   formData.append("created_by", createdBy);
//   formData.append("document_type", documentType);
//   const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/documents`, {
//     method: "POST",
//     body: formData
//   });
//   return response.json();
// };

// // GET /api/v1/book-forge/projects/{project_id}/documents  (List Documents, paginated)
// export const getBookForgeDocuments = async (projectId, skip = 0, limit = 100) => {
//   const params = new URLSearchParams({ skip, limit });
//   const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/documents?${params.toString()}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/book-forge/documents/{document_id}  (Get Document Metadata)
// export const getBookForgeDocumentMetadata = async (documentId) => {
//   const response = await fetch(`${BASE_URL}/book-forge/documents/${documentId}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // DELETE /api/v1/book-forge/documents/{document_id}  (Delete Document)
// export const deleteBookForgeDocument = async (documentId) => {
//   const response = await fetch(`${BASE_URL}/book-forge/documents/${documentId}`, {
//     method: "DELETE",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/book-forge/documents/{document_id}/download  (Download Document)
// export const downloadBookForgeDocument = async (documentId) => {
//   const response = await fetch(`${BASE_URL}/book-forge/documents/${documentId}/download`, {
//     method: "GET",
//     headers: { accept: "application/json" }
//   });
//   if (!response.ok) {
//     throw new Error(`Download failed with status ${response.status}`);
//   }

//   const disposition = response.headers.get("content-disposition") || "";
//   let filename = "document";
//   const utf8Match = disposition.match(/filename\*=utf-8''([^;]+)/i);
//   const plainMatch = disposition.match(/filename="?([^";]+)"?/i);
//   if (utf8Match && utf8Match[1]) {
//     filename = decodeURIComponent(utf8Match[1]);
//   } else if (plainMatch && plainMatch[1]) {
//     filename = plainMatch[1];
//   }

//   const blob = await response.blob();
//   return { blob, filename };
// };

// // POST /api/v1/book-forge/projects/{project_id}/interview  (Submit SME Interview)
// // Pass either `text` (typed Q&A — the backend renders it to a PDF) or a
// // `file` (an existing PDF, stored as-is). If a file is given, it takes
// // priority over text. Either way it's stored under document_type
// // "sme_interview" and shows up in the project's Documents list.
// export const submitBookForgeInterview = async (projectId, createdBy, { text, file } = {}) => {
//   const formData = new FormData();
//   formData.append("created_by", createdBy);
//   if (file) {
//     formData.append("file", file);
//   } else {
//     formData.append("text", text || "");
//   }
//   const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/interview`, {
//     method: "POST",
//     body: formData
//   });
//   return response.json();
// };

// // ── Book Forge — SME Interview Capture ─────────────────────────
// // ⚠️ PLACEHOLDER / MOCK — the backend does not have SME Q&A entry
// // endpoints yet. Everything below is kept in localStorage so the
// // SME Capture screen is fully usable today. Final submission
// // (submitSmeQaSession) is REAL — it calls submitBookForgeInterview
// // above.
// //
// // When Gopal Sir ships the real entry endpoints, replace the body of
// // each function below with the matching fetch() call. Function
// // names, params, and the { response_code, message, data, errors }
// // return shape are already written to match the rest of this file,
// // so nothing in the UI should need to change.

// const smeQaStorageKey = (projectId) => `bf_sme_qa_${projectId}`;

// const readSmeQaStore = (projectId) => {
//   try {
//     const raw = localStorage.getItem(smeQaStorageKey(projectId));
//     return raw ? JSON.parse(raw) : [];
//   } catch {
//     return [];
//   }
// };

// const writeSmeQaStore = (projectId, entries) => {
//   localStorage.setItem(smeQaStorageKey(projectId), JSON.stringify(entries));
// };

// // GET-equivalent — list Q&A entries captured so far for a project.
// // TODO(backend): replace with GET /api/v1/book-forge/projects/{project_id}/sme-qa
// export const getSmeQaEntries = async (projectId) => {
//   const data = readSmeQaStore(projectId);
//   return { response_code: 200, message: "OK (mock)", data, errors: [] };
// };

// // POST-equivalent — create one Q&A entry.
// // TODO(backend): replace with POST /api/v1/book-forge/projects/{project_id}/sme-qa
// export const createSmeQaEntry = async (projectId, { question, answer }, createdBy) => {
//   const entries = readSmeQaStore(projectId);
//   const entry = {
//     id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
//     project_id: projectId,
//     question: (question || "").trim(),
//     answer: (answer || "").trim(),
//     created_by: createdBy,
//     created_at: new Date().toISOString(),
//     updated_at: new Date().toISOString(),
//   };
//   entries.push(entry);
//   writeSmeQaStore(projectId, entries);
//   return { response_code: 201, message: "Question added (mock)", data: entry, errors: [] };
// };

// // PUT-equivalent — update one Q&A entry's question/answer text.
// // TODO(backend): replace with PUT /api/v1/book-forge/sme-qa/{entry_id}
// export const updateSmeQaEntry = async (projectId, entryId, { question, answer }) => {
//   const entries = readSmeQaStore(projectId);
//   const idx = entries.findIndex((e) => e.id === entryId);
//   if (idx === -1) {
//     return { response_code: 404, message: "Not found (mock)", data: null, errors: [{ message: "Entry not found" }] };
//   }
//   entries[idx] = { ...entries[idx], question, answer, updated_at: new Date().toISOString() };
//   writeSmeQaStore(projectId, entries);
//   return { response_code: 200, message: "Updated (mock)", data: entries[idx], errors: [] };
// };

// // DELETE-equivalent — remove one Q&A entry.
// // TODO(backend): replace with DELETE /api/v1/book-forge/sme-qa/{entry_id}
// export const deleteSmeQaEntry = async (projectId, entryId) => {
//   const entries = readSmeQaStore(projectId).filter((e) => e.id !== entryId);
//   writeSmeQaStore(projectId, entries);
//   return { response_code: 200, message: "Deleted (mock)", data: null, errors: [] };
// };

// // Clears every draft Q&A entry for a project — called after the
// // draft has been converted into a PDF, since those questions now
// // live in the submitted document instead of the draft list.
// // TODO(backend): once sme-qa entries live server-side, this should
// // likely just be a side effect of the submit endpoint rather than a
// // separate bulk-delete call.
// export const clearSmeQaEntries = async (projectId) => {
//   writeSmeQaStore(projectId, []);
//   return { response_code: 200, message: "Cleared (mock)", data: null, errors: [] };
// };

// // Which projects should an SME see when they open SME Capture?
// // TODO(backend): replace with a real filtered endpoint, e.g.
// //   GET /api/v1/book-forge/projects?assigned_sme={sme_id}
// // For now this calls the REAL "list projects" API and returns every
// // non-deleted project, since the backend can't yet tell us which
// // ones are actually assigned to this SME.
// export const getAssignedBookForgeProjectsForSme = async (skip = 0, limit = 100) => {
//   const res = await getBookForgeProjects(skip, limit);
//   const rows = Array.isArray(res?.data) ? res.data.filter((p) => !p.is_deleted) : [];
//   return { ...res, data: rows };
// };

// // Turns the captured Q&A entries into a single readable text block —
// // this is what the backend renders into the sme_interview PDF.
// const formatSmeQaAsText = (project, qaEntries, smeLabel) => {
//   const lines = [
//     `SME Interview — ${project.title || "Untitled Project"}`,
//     smeLabel ? `Captured by: ${smeLabel}` : null,
//     `Date: ${new Date().toLocaleString()}`,
//     ""
//   ].filter(Boolean);

//   qaEntries.forEach((qa, i) => {
//     lines.push(`Q${i + 1}: ${qa.question}`);
//     lines.push(`A${i + 1}: ${qa.answer}`);
//     lines.push("");
//   });

//   return lines.join("\n");
// };

// // Submit a project's Q&A session: sends the captured questions and
// // answers as text to the REAL interview API, which stores it as a
// // PDF under that project's documents — so it shows up immediately
// // in the project's Documents list. If an interview file is passed
// // instead (e.g. a PDF the SME already has), that's uploaded as-is.
// export const submitSmeQaSession = async (project, qaEntries, createdBy, smeLabel = "", file = null) => {
//   if (!file && (!qaEntries || qaEntries.length === 0)) {
//     return { response_code: 400, message: "Nothing to submit.", data: null, errors: [{ message: "Add at least one question, or attach a file, before submitting." }] };
//   }
//   const text = file ? "" : formatSmeQaAsText(project, qaEntries, smeLabel);
//   const res = await submitBookForgeInterview(project.id, createdBy, { text, file });
//   return res;
// };

// // ── User & Role Management (BookForge, Admin only) ─────────────

// // GET /api/v1/auth/users  (List Users)
// export const getUsers = async () => {
//   const response = await fetch(`${BASE_URL}/auth/users`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/auth/roles  (List Roles)
// export const getRoles = async () => {
//   const response = await fetch(`${BASE_URL}/auth/roles`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // POST /api/v1/auth/roles  (Create Role)
// export const createRole = async (roleName, roleDescription, isActive = 1) => {
//   const response = await fetch(`${BASE_URL}/auth/roles`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       role_name: roleName,
//       role_description: roleDescription,
//       is_active: isActive
//     })
//   });
//   return response.json();
// };

// // ── Book Forge: Categories ──────────────────────────────────────

// // POST /api/v1/book-forge/categories  (Create Category)
// // Idempotent on normalized category name; returns the created category's id.
// export const createBookForgeCategory = async (categoryName, categoryDescription) => {
//   const response = await fetch(`${BASE_URL}/book-forge/categories`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       category: categoryName,
//       category_description: categoryDescription
//     })
//   });
//   return response.json();
// };

// // GET /api/v1/book-forge/categories  (List Categories)
// export const getBookForgeCategories = async () => {
//   const response = await fetch(`${BASE_URL}/book-forge/categories`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // ── Book Forge: Guidelines ───────────────────────────────────────

// // GET /api/v1/book-forge/prompts/book-types/{category_id}  (Get Guidance)
// // Returns the current plain-English guidance for a book type/category.
// export const getBookForgeGuidance = async (categoryId) => {
//   const response = await fetch(`${BASE_URL}/book-forge/prompts/book-types/${categoryId}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // PUT /api/v1/book-forge/prompts/book-types/{category_id}  (Save Guidance)
// // Saves new guidance for a book type/category — composes, versions, and
// // activates it. Returns { category, active_version, model, guidance }.
// export const saveBookForgeGuidance = async (categoryId, guidance, createdBy, model) => {
//   const response = await fetch(`${BASE_URL}/book-forge/prompts/book-types/${categoryId}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       guidance,
//       created_by: createdBy,
//       model
//     })
//   });
//   return response.json();
// };

// // POST /api/v1/book-forge/prompts/book-types/{category_id}/preview  (Preview Guidance)
// // Previews the composed prompt for some guidance — no LLM call, no tokens spent.
// export const previewBookForgeGuidance = async (categoryId, guidance) => {
//   const response = await fetch(`${BASE_URL}/book-forge/prompts/book-types/${categoryId}/preview`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ guidance })
//   });
//   return response.json();
// };

// // ── Book Forge: AI Pipeline (Knowledge Base) ────────────────────

// // POST /api/v1/book-forge/projects/{project_id}/process  (Process Project)
// // Fetches every document belonging to the project and runs it through
// // the AI pipeline (parse -> chunk -> knowledge graph), returning a
// // per-document and aggregate summary.
// export const processBookForgeProject = async (projectId) => {
//   const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/process`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // ── Web Accessibility: Websites ─────────────────────────────────

// // POST /api/v1/web-accessibility/websites  (Create Website)
// // Registers a new website for accessibility scanning.
// export const createWebsite = async (payload) => {
//   const response = await fetch(`${BASE_URL}/web-accessibility/websites`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // GET /api/v1/web-accessibility/websites  (Get All Websites)
// export const getAllWebsites = async () => {
//   const response = await fetch(`${BASE_URL}/web-accessibility/websites`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/web-accessibility/websites/{website_id}  (Get Website)
// export const getWebsiteById = async (websiteId) => {
//   const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // PUT /api/v1/web-accessibility/websites/{website_id}  (Update Website)
// // Only fields present in the payload are changed.
// export const updateWebsite = async (websiteId, payload) => {
//   const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // DELETE /api/v1/web-accessibility/websites/{website_id}  (Delete Website)
// // NOTE: endpoint follows the same REST convention as the other CRUD
// // routes above (GET/PUT already use /websites/{website_id}). Update
// // the path here once the real Delete Website endpoint is confirmed.
// export const deleteWebsite = async (websiteId) => {
//   const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}`, {
//     method: "DELETE",
//     headers: { "Content-Type": "application/json" }
//   });
//   return response.json();
// };

// // POST /api/v1/web-accessibility/websites/{website_id}/scan  (Create Scan)
// // Queues scan(s) for a website and kicks off the fetch(es) in the background.
// // Returns 202 immediately.
// //   - all_pages false/omitted: queues exactly the one page at payload.url.
// //   - all_pages true: discovers every page on the site and queues a scan
// //     for each; payload.url is ignored in this mode and max_pages caps
// //     how many discovered pages are queued.
// export const scanWebsite = async (websiteId, payload) => {
//   const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}/scan`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // GET /api/v1/web-accessibility/websites/{website_id}/crawls  (Get Website Crawls)
// // Lists a website's crawl runs (each one an all_pages=true request),
// // most recent first. Trimmed summary per crawl, not the page-wise detail.
// export const getWebsiteCrawls = async (websiteId) => {
//   const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}/crawls`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/web-accessibility/websites/{website_id}/crawls/{crawl_id}  (Get Website Crawl)
// // Get one crawl run's page-wise detail, scoped to this website — every page that
// // crawl discovered, each with its own embedded "issues" list. status/severity/rule_code
// // optionally filter those embedded issues the same way GET /scans/{scan_id} does.
// export const getWebsiteCrawlDetail = async (websiteId, crawlId, filters = {}) => {
//   const params = new URLSearchParams();
//   if (filters.status) params.append("status", filters.status);
//   if (filters.severity) params.append("severity", filters.severity);
//   if (filters.rule_code) params.append("rule_code", filters.rule_code);
//   const query = params.toString();
//   const response = await fetch(
//     `${BASE_URL}/web-accessibility/websites/${websiteId}/crawls/${crawlId}${query ? `?${query}` : ""}`,
//     {
//       method: "GET",
//       headers: { "Accept": "application/json" }
//     }
//   );
//   return response.json();
// };

// // GET /api/v1/web-accessibility/scans/{scan_id}  (Get Scan)
// // Returns one page's own scan — status/results, with its issues embedded
// // inline (there is no separate .../issues endpoint). status/severity/rule_code
// // optionally filter the embedded issues the same way the old .../issues
// // endpoint did.
// export const getScan = async (scanId, filters = {}) => {
//   const params = new URLSearchParams();
//   if (filters.status) params.append("status", filters.status);
//   if (filters.severity) params.append("severity", filters.severity);
//   if (filters.rule_code) params.append("rule_code", filters.rule_code);
//   const query = params.toString();
//   const response = await fetch(
//     `${BASE_URL}/web-accessibility/scans/${scanId}${query ? `?${query}` : ""}`,
//     {
//       method: "GET",
//       headers: { "Accept": "application/json" }
//     }
//   );
//   return response.json();
// };

// // ── Editor+: Customers ──────────────────────────────────────────

// // POST /api/v1/editor/customers  (Create Customer)
// // Body: { customer_name, customer_address, phone_no, email_id }
// // Returns: response_code 201, message, data { id, customer_name, customer_address,
// //          phone_no, email_id, created_at, updated_at }, errors
// export const createCustomer = async (payload) => {
//   const response = await fetch(`${BASE_URL}/editor/customers`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // GET /api/v1/editor/customers  (Get All Customers)
// // Query params: search (name, email or phone), skip (min 0), limit (1-500)
// // Returns: response_code 200, message, data { total, skip, limit, items: [...] }, errors
// export const getCustomers = async (skip = 0, limit = 100, search = "") => {
//   const params = new URLSearchParams({ skip, limit });
//   if (search) params.append("search", search);
//   const response = await fetch(`${BASE_URL}/editor/customers?${params.toString()}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };
 

// // PUT /api/v1/editor/customers/{customer_id}  (Update Customer)
// // Body: any of { customer_name, customer_address, phone_no, email_id } — only fields sent are changed
// // Returns: response_code 200, message, data { id, customer_name, ... , updated_at }, errors
// export const updateCustomer = async (customerId, payload) => {
//   const response = await fetch(`${BASE_URL}/editor/customers/${customerId}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // DELETE /api/v1/editor/customers/{customer_id}  (Delete Customer)
// // Returns: response_code, message, data, errors
// export const deleteCustomer = async (customerId) => {
//   const response = await fetch(`${BASE_URL}/editor/customers/${customerId}`, {
//     method: "DELETE",
//     headers: { "Accept": "application/json" }
//   });
//   const text = await response.text();
//   try {
//     return text ? JSON.parse(text) : { response_code: response.status };
//   } catch {
//     return { response_code: response.status, message: text };
//   }
// };

// // ── Editor+: Projects ───────────────────────────────────────────

// // POST /api/v1/editor/projects  (Create Project)
// // Body: { project_name, customer_id, project_description, project_manager, created_by }
// // Returns: response_code 201, message, data { project_id, project_name, customer_id, customer_name,
// //          project_description, project_manager, created_at, created_by }, errors
// export const createProject = async (payload) => {
//   const response = await fetch(`${BASE_URL}/editor/projects`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // GET /api/v1/editor/projects  (Get All Projects)
// // Query params: customer_id, search (project name or manager), skip (min 0), limit (1-500)
// // Returns: response_code 200, message, data { total, skip, limit, items: [...] }, errors
// export const getProjects = async (skip = 0, limit = 100, search = "", customerId = "") => {
//   const params = new URLSearchParams({ skip, limit });
//   if (search) params.append("search", search);
//   if (customerId) params.append("customer_id", customerId);
//   const response = await fetch(`${BASE_URL}/editor/projects?${params.toString()}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // PUT /api/v1/editor/projects/{project_id}  (Update Project)
// // Body: any of { project_name, customer_id, project_description, project_manager } — only fields sent are changed
// // Returns: response_code 200, message, data { project_id, project_name, customer_id, customer_name, ... }, errors
// export const updateProject = async (projectId, payload) => {
//   const response = await fetch(`${BASE_URL}/editor/projects/${projectId}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // DELETE /api/v1/editor/projects/{project_id}  (Delete Project)
// // Returns: response_code, message, data, errors
// export const deleteProject = async (projectId) => {
//   const response = await fetch(`${BASE_URL}/editor/projects/${projectId}`, {
//     method: "DELETE",
//     headers: { "Accept": "application/json" }
//   });
//   const text = await response.text();
//   try {
//     return text ? JSON.parse(text) : { response_code: response.status };
//   } catch {
//     return { response_code: response.status, message: text };
//   }
// };

// // ── Editor+: Templates ──────────────────────────────────────────

// // POST /api/v1/editor/templates  (Create Template)
// // Body: { template_name, project_id, template_design (JSON string), template_description, template_status }
// // Returns: response_code 201, message, data { ...created template }, errors
// export const createTemplate = async (payload) => {
//   const response = await fetch(`${BASE_URL}/editor/templates`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // GET /api/v1/editor/templates  (Get All Templates)
// // Query params: project_id, template_status, search (template name), skip (min 0), limit (1-500)
// // Returns: response_code 200, message, data { total, skip, limit, items: [...] }, errors
// export const getTemplates = async (skip = 0, limit = 100, search = "", projectId = "", status = "") => {
//   const params = new URLSearchParams({ skip, limit });
//   if (search) params.append("search", search);
//   if (projectId) params.append("project_id", projectId);
//   if (status) params.append("template_status", status);
//   const response = await fetch(`${BASE_URL}/editor/templates?${params.toString()}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // PUT /api/v1/editor/templates/{template_id}  (Update Template)
// // Body: any of { template_name, project_id, template_design, template_description, template_status } — only fields sent are changed
// // Returns: response_code 200, message, data { ...updated template }, errors
// export const updateTemplate = async (templateId, payload) => {
//   const response = await fetch(`${BASE_URL}/editor/templates/${templateId}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // DELETE /api/v1/editor/templates/{template_id}  (Delete Template)
// // Returns: response_code, message, errors
// export const deleteTemplate = async (templateId) => {
//   const response = await fetch(`${BASE_URL}/editor/templates/${templateId}`, {
//     method: "DELETE",
//     headers: { "Accept": "application/json" }
//   });
//   const text = await response.text();
//   try {
//     return text ? JSON.parse(text) : { response_code: response.status };
//   } catch {
//     return { response_code: response.status, message: text };
//   }
// };

// // ── Editor+: Feature Groups ─────────────────────────────────────

// // GET /api/v1/editor/feature-groups  (List Feature Groups, ordered by group_code)
// // Query params: search (group name), skip (min 0), limit (1-500)
// // Returns: response_code 200, message, data { total, skip, limit, items: [{ feature_group_id,
// //          group_name, group_code, group_description, created_by, updated_by, created_at,
// //          updated_at }] }, errors
// export const getFeatureGroups = async (skip = 0, limit = 100, search = "") => {
//   const params = new URLSearchParams({ skip, limit });
//   if (search) params.append("search", search);
//   const response = await fetch(`${BASE_URL}/editor/feature-groups?${params.toString()}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/editor/feature-groups/{feature_group_id}  (Get Feature Group)
// // Returns: response_code 200, message, data { feature_group_id, group_name, group_code,
// //          group_description, created_by, updated_by, created_at, updated_at }, errors
// export const getFeatureGroupById = async (featureGroupId) => {
//   const response = await fetch(`${BASE_URL}/editor/feature-groups/${featureGroupId}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // PUT /api/v1/editor/feature-groups/{feature_group_id}  (Update Feature Group)
// // Body: any of { group_name, group_description, updated_by } — only fields sent are changed
// // Returns: response_code 200, message, data { feature_group_id, group_name, group_code,
// //          group_description, created_by, updated_by, created_at, updated_at }, errors
// export const updateFeatureGroup = async (featureGroupId, payload) => {
//   const response = await fetch(`${BASE_URL}/editor/feature-groups/${featureGroupId}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };

// // ── Editor+: Features ───────────────────────────────────────────

// // GET /api/v1/editor/features  (List Features, ordered by feature_code)
// // Query params: group_code, search (feature name), skip (min 0), limit (1-500)
// // Returns: response_code 200, message, data { total, skip, limit, items: [{ feature_id,
// //          feature_name, feature_code, group_code, group_name, feature_description,
// //          created_by, updated_by, created_at, updated_at }] }, errors
// export const getFeatures = async (skip = 0, limit = 100, search = "", groupCode = "") => {
//   const params = new URLSearchParams({ skip, limit });
//   if (search) params.append("search", search);
//   if (groupCode !== "") params.append("group_code", groupCode);
//   const response = await fetch(`${BASE_URL}/editor/features?${params.toString()}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // GET /api/v1/editor/feature-groups-features/{group_code}  (List Group Features For Template)
// // Query params: template_id (optional — omit / empty -> every feature has status 1)
// // Returns: response_code 200, message, data { feature_group_id, group_code, group_name, template_id,
// //          template_mapped, total, features: [{ feature_id, feature_name, feature_code, status (1/0) }] }, errors
// export const getGroupFeaturesForTemplate = async (groupCode, templateId = "") => {
//   const params = new URLSearchParams();
//   if (templateId !== "" && templateId !== null && templateId !== undefined) params.append("template_id", templateId);
//   const query = params.toString();
//   const response = await fetch(`${BASE_URL}/editor/feature-groups-features/${groupCode}${query ? `?${query}` : ""}`, {
//     method: "GET",
//     headers: { "Accept": "application/json" }
//   });
//   return response.json();
// };

// // PUT /api/v1/editor/template-features  (Upsert Template Feature)
// // Body: { template_id, features: [{ feature_id, status (1/0) }] }
// // Bulk upsert for one template: inserts new (feature_id, status) pairs, updates status on existing ones.
// // All-or-nothing (single transaction).
// export const upsertTemplateFeatures = async (payload) => {
//   const response = await fetch(`${BASE_URL}/editor/template-features`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload)
//   });
//   return response.json();
// };


const BASE_URL = import.meta.env.VITE_API_URL;

// ── Auth ─────────────────────────────────────────────────────

export const registerUser = async (userName, email, password, organizationId) => {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_name: userName,
      email,
      password,
      organization_id: Number(organizationId)
    })
  });
  return response.json();
};

export const loginUser = async (email, password) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};



// ── Template ─────────────────────────────────────────────────

// GET all checks from master table
export const getMasterAccessibilityChecks = async () => {
  const response = await fetch(`${BASE_URL}/accessibility/master_accessibility_check`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// POST save master template rows
export const saveMasterTemplate = async (rows) => {
  const response = await fetch(`${BASE_URL}/accessibility/master_accessibility_check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rows })
  });
  return response;
};

// POST clone master template to organization
export const cloneMasterTemplate = async (organizationId, projectId) => {
  const response = await fetch(`${BASE_URL}/accessibility/master_accessibility_check/clone`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ organization_id: Number(organizationId), project_id: projectId })
  });
  return response;
};

// GET organization-wise cloned template entries
export const getOrganizationWiseTemplate = async (organizationId) => {
  const response = await fetch(
    `${BASE_URL}/accessibility/master_accessibility_check/OrganizationWiseTemplate/${organizationId}`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    }
  );
  return response.json();
};

// POST run accessibility checks
export const runAccessibilityChecks = async (organizationId, projectId) => {
  const response = await fetch(`${BASE_URL}/accessibility/run-checks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      organization_id: Number(organizationId),
      project_id: projectId,
      context: {},
      include_org_level_fallback: true
    })
  });
  return response;
};


// ── Validate PDF ──────────────────────────────────────────────
// POST /api/v1/accessibility/validate-pdf
// Swagger: multipart/form-data — only field is "file" (required, binary)
export const validatePdf = async (pdfFile) => {
  const formData = new FormData();
  formData.append("file", pdfFile, pdfFile.name);

  const response = await fetch(`${BASE_URL}/accessibility/validate-pdf`, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type header — browser sets it with boundary automatically
  });
  return response;
};

// ── Orion Validate PDF (new API) ──────────────────────────────
// POST /api/v1/accessibility/orion-validate-pdf
// Query params: organization_id, project_id
// Body: multipart/form-data with "file"
export const orionValidatePdf = async (pdfFile, organizationId = 1, projectId = 1) => {
  const formData = new FormData();
  formData.append("file", pdfFile, pdfFile.name);

  const url = `${BASE_URL}/accessibility/orion-validate-pdf?organization_id=${organizationId}&project_id=${projectId}`;

  const response = await fetch(url, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type — browser sets it with boundary automatically
  });
  return response;
};

// ── Orion Validate PPT (new API) ────────────────────────────────
// POST /api/v1/ppt-accessibility/orion-validate-ppt
// Query params: organization_id, project_id
// Body: multipart/form-data with "file"
export const orionValidatePpt = async (pptFile, organizationId = 1, projectId = 1) => {
  const formData = new FormData();
  formData.append("file", pptFile, pptFile.name);

  const url = `${BASE_URL}/ppt-accessibility/orion-validate-ppt?organization_id=${organizationId}&project_id=${projectId}`;

  const response = await fetch(url, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type — browser sets it with boundary automatically
  });
  return response;
};

// ── Orion Validate Word (new API) ───────────────────────────────
// POST /api/v1/word-accessibility/orion-validate-word
// Query params: organization_id, project_id
// Body: multipart/form-data with "file"
export const orionValidateWord = async (wordFile, organizationId = 1, projectId = 1) => {
  const formData = new FormData();
  formData.append("file", wordFile, wordFile.name);

  const url = `${BASE_URL}/word-accessibility/orion-validate-word?organization_id=${organizationId}&project_id=${projectId}`;

  const response = await fetch(url, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type — browser sets it with boundary automatically
  });
  return response;
};

// ── Orion Remediate Word ────────────────────────────────────────
// POST /api/v1/word-accessibility/orion-remediate-word
// Query params: organization_id, project_id, user_id
// Body: multipart/form-data with "file"
// Returns: response_code 202, message, data { job_id, status, status_url, download_url, report_url }, errors
export const orionRemediateWord = async (wordFile, organizationId = 1, projectId = 1, userId = 1) => {
  const formData = new FormData();
  formData.append("file", wordFile, wordFile.name);

  const url = `${BASE_URL}/word-accessibility/orion-remediate-word?organization_id=${organizationId}&project_id=${projectId}&user_id=${userId}`;

  const response = await fetch(url, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type — browser sets it with boundary automatically
  });
  return response;
};

// ── Word Remediation Status ─────────────────────────────────────
// GET /api/v1/word-accessibility/word-remediation-status/{job_id}
// Path param: job_id (string, required)
// pending / running -> job_id, status, status_url, hint
// completed -> document, summary, issues_fixed, issues_failed, remediation_results, download_url
// failed -> job_id, status, error, status_url
export const getWordRemediationStatus = async (jobId) => {
  const response = await fetch(`${BASE_URL}/word-accessibility/word-remediation-status/${jobId}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
  });
  return response;
};

// ── Download Remediated Word ────────────────────────────────────
// GET /api/v1/word-accessibility/download-remediated-word/{job_id}
// Path param: job_id (string, required)
// Returns: the remediated Word file (binary)
export const downloadRemediatedWord = async (jobId) => {
  const response = await fetch(`${BASE_URL}/word-accessibility/download-remediated-word/${jobId}`, {
    method: "GET",
  });
  return response;
};

// ── Word Accessibility Dashboard ────────────────────────────────
// GET /api/v1/word-accessibility/dashboard/word/{job_id}
// Path param: job_id (string, required)
// Returns: response_code, message, data { job_id, status, created_at, document, dashboard, summary }
export const getWordAccessibilityDashboard = async (jobId) => {
  const response = await fetch(`${BASE_URL}/word-accessibility/dashboard/word/${jobId}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
  });
  return response;
};

// ── Orion Remediate PPT ────────────────────────────────────────
// POST /api/v1/ppt-accessibility/orion-remediate-ppt
// Query params: organization_id, project_id
// Body: multipart/form-data with "file"
// Returns: response_code 202, message, data { job_id, status, status_url, download_url, report_url }, errors
export const orionRemediatePpt = async (pptFile, organizationId = 1, projectId = 1) => {
  const formData = new FormData();
  formData.append("file", pptFile, pptFile.name);

  const url = `${BASE_URL}/ppt-accessibility/orion-remediate-ppt?organization_id=${organizationId}&project_id=${projectId}`;

  const response = await fetch(url, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type — browser sets it with boundary automatically
  });
  return response;
};

// ── PPT Remediation Status ──────────────────────────────────────
// GET /api/v1/ppt-accessibility/ppt-remediation-status/{job_id}
// Path param: job_id (string, required)
export const getPptRemediationStatus = async (jobId) => {
  const response = await fetch(`${BASE_URL}/ppt-accessibility/ppt-remediation-status/${jobId}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
  });
  return response;
};

// ── Download Remediated PPT ─────────────────────────────────────
// GET /api/v1/ppt-accessibility/download-remediated-ppt/{job_id}
// Path param: job_id (string, required)
// Returns: the remediated PPT file (binary)
export const downloadRemediatedPpt = async (jobId) => {
  const response = await fetch(`${BASE_URL}/ppt-accessibility/download-remediated-ppt/${jobId}`, {
    method: "GET",
  });
  return response;
};

// ── PPT Remediation Report ──────────────────────────────────────
// GET /api/v1/ppt-accessibility/remediation-report/{job_id}
// Path param: job_id (string, required)
export const getPptRemediationReport = async (jobId) => {
  const response = await fetch(`${BASE_URL}/ppt-accessibility/remediation-report/${jobId}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
  });
  return response;
};

// ── PPT Accessibility Dashboard ─────────────────────────────────
// GET /api/v1/ppt-accessibility/dashboard/ppt/{job_id}
// Path param: job_id (string, required)
// Returns: four headline KPIs for a completed remediation job
export const getPptAccessibilityDashboard = async (jobId) => {
  const response = await fetch(`${BASE_URL}/ppt-accessibility/dashboard/ppt/${jobId}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
  });
  return response;
};

// ── Orion Remediate PDF ───────────────────────────────────────
// POST /api/v1/accessibility/orion-remediate-pdf
// Query params: organization_id, project_id
// Body: multipart/form-data with "file"
// Returns: job_id, status, issues_detected, issues_fixed, issues_remaining,
//          auto_fixable_count, download_url, report_url
export const orionRemediatePdf = async (pdfFile, organizationId = 1, projectId = 1) => {
  const formData = new FormData();
  formData.append("file", pdfFile, pdfFile.name);

  const url = `${BASE_URL}/accessibility/orion-remediate-pdf?organization_id=${organizationId}&project_id=${projectId}`;

  const response = await fetch(url, {
    method: "POST",
    body: formData,
    // Do NOT set Content-Type — browser sets it with boundary automatically
  });
  return response;
};

// ── Remediation Status ────────────────────────────────────────
// GET /api/v1/accessibility/remediation-status/{job_id}
// Path param: job_id (string, required)
// Returns: response_code, message, data, errors
export const getRemediationStatus = async (jobId) => {
  const response = await fetch(`${BASE_URL}/accessibility/remediation-status/${jobId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  return response;
};

// ── Remediation Report (NEW) ──────────────────────────────────
// GET /api/v1/accessibility/remediation-report/{job_id}
// Path param: job_id (string, required)
// Returns: response_code, message, data (full validation + remediation + re-validation report), errors
export const getRemediationReport = async (jobId) => {
  const response = await fetch(`${BASE_URL}/accessibility/remediation-report/${jobId}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
  });
  return response;
};

// ── Download Remediated PDF ────────────────────────────────────
// GET /api/v1/accessibility/download-remediated-pdf/{job_id}
// Path param: job_id (string, required)
// Returns: the remediated PDF file (binary)
export const downloadRemediatedPdf = async (jobId) => {
  const response = await fetch(`${BASE_URL}/accessibility/download-remediated-pdf/${jobId}`, {
    method: "GET",
  });
  return response;
};

// ── Accessibility Dashboard (NEW) ───────────────────────────────
// GET /api/v1/accessibility/dashboard/{job_id}
// Path param: job_id (string, required)
// Returns: response_code, message, data (dashboard: accessibility_score, pdfua_compliance, wcag_risk, critical_issues, ...)
export const getAccessibilityDashboard = async (jobId) => {
  const response = await fetch(`${BASE_URL}/accessibility/dashboard/${jobId}`, {
    method: "GET",
    headers: { "Accept": "application/json" },
  });
  return response;
};

// ── MIS — Accessibility Audit Template (NEW) ────────────────────
// GET /api/v1/accessibility/accessibility-audit-template/{organization_id}
// Path param: organization_id (integer, required)
// Returns: accessibility MIS rows for an organization with user/role/org metadata
export const getAccessibilityAuditTemplate = async (organizationId) => {
  const response = await fetch(
    `${BASE_URL}/accessibility/accessibility-audit-template/${organizationId}`,
    {
      method: "GET",
      headers: { "Accept": "application/json" },
    }
  );
  return response;
};

// GET /api/v1/accessibility/accessibility-audit-template/{organization_id}/csv
// Path param: organization_id (integer, required)
// Returns: a CSV file (binary) of accessibility MIS rows for the organization
export const exportAccessibilityAuditTemplateCsv = async (organizationId) => {
  const response = await fetch(
    `${BASE_URL}/accessibility/accessibility-audit-template/${organizationId}/csv`,
    {
      method: "GET",
      headers: { "Accept": "application/octet-stream" },
    }
  );
  return response;
};


// GET all organizations  (GET /api/v1/master-setup/organizations)
export const getOrganizations = async () => {
  const response = await fetch(`${BASE_URL}/master-setup/organizations`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// ── Book Forge ───────────────────────────────────────────────

// POST /api/v1/book-forge/projects  (Create Project)
export const createBookForgeProject = async (payload) => {
  const response = await fetch(`${BASE_URL}/book-forge/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// GET /api/v1/book-forge/projects  (List Projects, paginated)
export const getBookForgeProjects = async (skip = 0, limit = 100, bookStatus) => {
  const params = new URLSearchParams({ skip, limit });
  if (bookStatus) params.append("book_status", bookStatus);
  const response = await fetch(`${BASE_URL}/book-forge/projects?${params.toString()}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// GET /api/v1/book-forge/projects/{project_id}  (Get Project)
export const getBookForgeProjectById = async (projectId) => {
  const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// PUT /api/v1/book-forge/projects/{project_id}  (Update Project)
export const updateBookForgeProject = async (projectId, payload) => {
  const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// DELETE /api/v1/book-forge/projects/{project_id}  (Soft-delete Project)
export const deleteBookForgeProject = async (projectId) => {
  const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// POST /api/v1/book-forge/projects/{project_id}/documents  (Upload Document)
export const uploadBookForgeDocument = async (projectId, file, createdBy, documentType = "") => {
  const formData = new FormData();
  // Backend expects the multipart field named "files" (see Swagger: POST
  // /book-forge/projects/{project_id}/documents) — sending it as "file" is
  // what was silently failing against the real API.
  formData.append("files", file);
  formData.append("created_by", createdBy);
  formData.append("document_type", documentType);
  const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/documents`, {
    method: "POST",
    body: formData
  });
  return response.json();
};

// GET /api/v1/book-forge/projects/{project_id}/documents  (List Documents, paginated)
export const getBookForgeDocuments = async (projectId, skip = 0, limit = 100) => {
  const params = new URLSearchParams({ skip, limit });
  const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/documents?${params.toString()}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// GET /api/v1/book-forge/documents/{document_id}  (Get Document Metadata)
export const getBookForgeDocumentMetadata = async (documentId) => {
  const response = await fetch(`${BASE_URL}/book-forge/documents/${documentId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// DELETE /api/v1/book-forge/documents/{document_id}  (Delete Document)
export const deleteBookForgeDocument = async (documentId) => {
  const response = await fetch(`${BASE_URL}/book-forge/documents/${documentId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// GET /api/v1/book-forge/documents/{document_id}/download  (Download Document)
export const downloadBookForgeDocument = async (documentId) => {
  const response = await fetch(`${BASE_URL}/book-forge/documents/${documentId}/download`, {
    method: "GET",
    headers: { accept: "application/json" }
  });
  if (!response.ok) {
    throw new Error(`Download failed with status ${response.status}`);
  }

  const disposition = response.headers.get("content-disposition") || "";
  let filename = "document";
  const utf8Match = disposition.match(/filename\*=utf-8''([^;]+)/i);
  const plainMatch = disposition.match(/filename="?([^";]+)"?/i);
  if (utf8Match && utf8Match[1]) {
    filename = decodeURIComponent(utf8Match[1]);
  } else if (plainMatch && plainMatch[1]) {
    filename = plainMatch[1];
  }

  const blob = await response.blob();
  return { blob, filename };
};

// POST /api/v1/book-forge/projects/{project_id}/interview  (Submit SME Interview)
// Pass either `text` (typed Q&A — the backend renders it to a PDF) or a
// `file` (an existing PDF, stored as-is). If a file is given, it takes
// priority over text. Either way it's stored under document_type
// "sme_interview" and shows up in the project's Documents list.
export const submitBookForgeInterview = async (projectId, createdBy, { text, file } = {}) => {
  const formData = new FormData();
  formData.append("created_by", createdBy);
  if (file) {
    formData.append("file", file);
  } else {
    formData.append("text", text || "");
  }
  const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/interview`, {
    method: "POST",
    body: formData
  });
  return response.json();
};

// ── Book Forge — SME Interview Capture ─────────────────────────
// ⚠️ PLACEHOLDER / MOCK — the backend does not have SME Q&A entry
// endpoints yet. Everything below is kept in localStorage so the
// SME Capture screen is fully usable today. Final submission
// (submitSmeQaSession) is REAL — it calls submitBookForgeInterview
// above.
//
// When Gopal Sir ships the real entry endpoints, replace the body of
// each function below with the matching fetch() call. Function
// names, params, and the { response_code, message, data, errors }
// return shape are already written to match the rest of this file,
// so nothing in the UI should need to change.

const smeQaStorageKey = (projectId) => `bf_sme_qa_${projectId}`;

const readSmeQaStore = (projectId) => {
  try {
    const raw = localStorage.getItem(smeQaStorageKey(projectId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeSmeQaStore = (projectId, entries) => {
  localStorage.setItem(smeQaStorageKey(projectId), JSON.stringify(entries));
};

// GET-equivalent — list Q&A entries captured so far for a project.
// TODO(backend): replace with GET /api/v1/book-forge/projects/{project_id}/sme-qa
export const getSmeQaEntries = async (projectId) => {
  const data = readSmeQaStore(projectId);
  return { response_code: 200, message: "OK (mock)", data, errors: [] };
};

// POST-equivalent — create one Q&A entry.
// TODO(backend): replace with POST /api/v1/book-forge/projects/{project_id}/sme-qa
export const createSmeQaEntry = async (projectId, { question, answer }, createdBy) => {
  const entries = readSmeQaStore(projectId);
  const entry = {
    id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    project_id: projectId,
    question: (question || "").trim(),
    answer: (answer || "").trim(),
    created_by: createdBy,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  entries.push(entry);
  writeSmeQaStore(projectId, entries);
  return { response_code: 201, message: "Question added (mock)", data: entry, errors: [] };
};

// PUT-equivalent — update one Q&A entry's question/answer text.
// TODO(backend): replace with PUT /api/v1/book-forge/sme-qa/{entry_id}
export const updateSmeQaEntry = async (projectId, entryId, { question, answer }) => {
  const entries = readSmeQaStore(projectId);
  const idx = entries.findIndex((e) => e.id === entryId);
  if (idx === -1) {
    return { response_code: 404, message: "Not found (mock)", data: null, errors: [{ message: "Entry not found" }] };
  }
  entries[idx] = { ...entries[idx], question, answer, updated_at: new Date().toISOString() };
  writeSmeQaStore(projectId, entries);
  return { response_code: 200, message: "Updated (mock)", data: entries[idx], errors: [] };
};

// DELETE-equivalent — remove one Q&A entry.
// TODO(backend): replace with DELETE /api/v1/book-forge/sme-qa/{entry_id}
export const deleteSmeQaEntry = async (projectId, entryId) => {
  const entries = readSmeQaStore(projectId).filter((e) => e.id !== entryId);
  writeSmeQaStore(projectId, entries);
  return { response_code: 200, message: "Deleted (mock)", data: null, errors: [] };
};

// Clears every draft Q&A entry for a project — called after the
// draft has been converted into a PDF, since those questions now
// live in the submitted document instead of the draft list.
// TODO(backend): once sme-qa entries live server-side, this should
// likely just be a side effect of the submit endpoint rather than a
// separate bulk-delete call.
export const clearSmeQaEntries = async (projectId) => {
  writeSmeQaStore(projectId, []);
  return { response_code: 200, message: "Cleared (mock)", data: null, errors: [] };
};

// Which projects should an SME see when they open SME Capture?
// TODO(backend): replace with a real filtered endpoint, e.g.
//   GET /api/v1/book-forge/projects?assigned_sme={sme_id}
// For now this calls the REAL "list projects" API and returns every
// non-deleted project, since the backend can't yet tell us which
// ones are actually assigned to this SME.
export const getAssignedBookForgeProjectsForSme = async (skip = 0, limit = 100) => {
  const res = await getBookForgeProjects(skip, limit);
  const rows = Array.isArray(res?.data) ? res.data.filter((p) => !p.is_deleted) : [];
  return { ...res, data: rows };
};

// Turns the captured Q&A entries into a single readable text block —
// this is what the backend renders into the sme_interview PDF.
const formatSmeQaAsText = (project, qaEntries, smeLabel) => {
  const lines = [
    `SME Interview — ${project.title || "Untitled Project"}`,
    smeLabel ? `Captured by: ${smeLabel}` : null,
    `Date: ${new Date().toLocaleString()}`,
    ""
  ].filter(Boolean);

  qaEntries.forEach((qa, i) => {
    lines.push(`Q${i + 1}: ${qa.question}`);
    lines.push(`A${i + 1}: ${qa.answer}`);
    lines.push("");
  });

  return lines.join("\n");
};

// Submit a project's Q&A session: sends the captured questions and
// answers as text to the REAL interview API, which stores it as a
// PDF under that project's documents — so it shows up immediately
// in the project's Documents list. If an interview file is passed
// instead (e.g. a PDF the SME already has), that's uploaded as-is.
export const submitSmeQaSession = async (project, qaEntries, createdBy, smeLabel = "", file = null) => {
  if (!file && (!qaEntries || qaEntries.length === 0)) {
    return { response_code: 400, message: "Nothing to submit.", data: null, errors: [{ message: "Add at least one question, or attach a file, before submitting." }] };
  }
  const text = file ? "" : formatSmeQaAsText(project, qaEntries, smeLabel);
  const res = await submitBookForgeInterview(project.id, createdBy, { text, file });
  return res;
};

// ── User & Role Management (BookForge, Admin only) ─────────────

// GET /api/v1/auth/users  (List Users)
export const getUsers = async () => {
  const response = await fetch(`${BASE_URL}/auth/users`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// GET /api/v1/auth/roles  (List Roles)
export const getRoles = async () => {
  const response = await fetch(`${BASE_URL}/auth/roles`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// POST /api/v1/auth/roles  (Create Role)
export const createRole = async (roleName, roleDescription, isActive = 1) => {
  const response = await fetch(`${BASE_URL}/auth/roles`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      role_name: roleName,
      role_description: roleDescription,
      is_active: isActive
    })
  });
  return response.json();
};

// ── Book Forge: Categories ──────────────────────────────────────

// POST /api/v1/book-forge/categories  (Create Category)
// Idempotent on normalized category name; returns the created category's id.
export const createBookForgeCategory = async (categoryName, categoryDescription) => {
  const response = await fetch(`${BASE_URL}/book-forge/categories`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      category: categoryName,
      category_description: categoryDescription
    })
  });
  return response.json();
};

// GET /api/v1/book-forge/categories  (List Categories)
export const getBookForgeCategories = async () => {
  const response = await fetch(`${BASE_URL}/book-forge/categories`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// ── Book Forge: Guidelines ───────────────────────────────────────

// GET /api/v1/book-forge/prompts/book-types/{category_id}  (Get Guidance)
// Returns the current plain-English guidance for a book type/category.
export const getBookForgeGuidance = async (categoryId) => {
  const response = await fetch(`${BASE_URL}/book-forge/prompts/book-types/${categoryId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// PUT /api/v1/book-forge/prompts/book-types/{category_id}  (Save Guidance)
// Saves new guidance for a book type/category — composes, versions, and
// activates it. Returns { category, active_version, model, guidance }.
export const saveBookForgeGuidance = async (categoryId, guidance, createdBy, model) => {
  const response = await fetch(`${BASE_URL}/book-forge/prompts/book-types/${categoryId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      guidance,
      created_by: createdBy,
      model
    })
  });
  return response.json();
};

// POST /api/v1/book-forge/prompts/book-types/{category_id}/preview  (Preview Guidance)
// Previews the composed prompt for some guidance — no LLM call, no tokens spent.
export const previewBookForgeGuidance = async (categoryId, guidance) => {
  const response = await fetch(`${BASE_URL}/book-forge/prompts/book-types/${categoryId}/preview`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guidance })
  });
  return response.json();
};

// ── Book Forge: AI Pipeline (Knowledge Base) ────────────────────

// POST /api/v1/book-forge/projects/{project_id}/process  (Process Project)
// Fetches every document belonging to the project and runs it through
// the AI pipeline (parse -> chunk -> knowledge graph), returning a
// per-document and aggregate summary.
export const processBookForgeProject = async (projectId) => {
  const response = await fetch(`${BASE_URL}/book-forge/projects/${projectId}/process`, {
    method: "POST",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// ── Web Accessibility: Websites ─────────────────────────────────

// POST /api/v1/web-accessibility/websites  (Create Website)
// Registers a new website for accessibility scanning.
export const createWebsite = async (payload) => {
  const response = await fetch(`${BASE_URL}/web-accessibility/websites`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// GET /api/v1/web-accessibility/websites  (Get All Websites)
export const getAllWebsites = async () => {
  const response = await fetch(`${BASE_URL}/web-accessibility/websites`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// GET /api/v1/web-accessibility/websites/{website_id}  (Get Website)
export const getWebsiteById = async (websiteId) => {
  const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// PUT /api/v1/web-accessibility/websites/{website_id}  (Update Website)
// Only fields present in the payload are changed.
export const updateWebsite = async (websiteId, payload) => {
  const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// DELETE /api/v1/web-accessibility/websites/{website_id}  (Delete Website)
// NOTE: endpoint follows the same REST convention as the other CRUD
// routes above (GET/PUT already use /websites/{website_id}). Update
// the path here once the real Delete Website endpoint is confirmed.
export const deleteWebsite = async (websiteId) => {
  const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" }
  });
  return response.json();
};

// POST /api/v1/web-accessibility/websites/{website_id}/scan  (Create Scan)
// Queues scan(s) for a website and kicks off the fetch(es) in the background.
// Returns 202 immediately.
//   - all_pages false/omitted: queues exactly the one page at payload.url.
//   - all_pages true: discovers every page on the site and queues a scan
//     for each; payload.url is ignored in this mode and max_pages caps
//     how many discovered pages are queued.
export const scanWebsite = async (websiteId, payload) => {
  const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}/scan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// GET /api/v1/web-accessibility/websites/{website_id}/crawls  (Get Website Crawls)
// Lists a website's crawl runs (each one an all_pages=true request),
// most recent first. Trimmed summary per crawl, not the page-wise detail.
export const getWebsiteCrawls = async (websiteId) => {
  const response = await fetch(`${BASE_URL}/web-accessibility/websites/${websiteId}/crawls`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// GET /api/v1/web-accessibility/websites/{website_id}/crawls/{crawl_id}  (Get Website Crawl)
// Get one crawl run's page-wise detail, scoped to this website — every page that
// crawl discovered, each with its own embedded "issues" list. status/severity/rule_code
// optionally filter those embedded issues the same way GET /scans/{scan_id} does.
export const getWebsiteCrawlDetail = async (websiteId, crawlId, filters = {}) => {
  const params = new URLSearchParams();
  if (filters.status) params.append("status", filters.status);
  if (filters.severity) params.append("severity", filters.severity);
  if (filters.rule_code) params.append("rule_code", filters.rule_code);
  const query = params.toString();
  const response = await fetch(
    `${BASE_URL}/web-accessibility/websites/${websiteId}/crawls/${crawlId}${query ? `?${query}` : ""}`,
    {
      method: "GET",
      headers: { "Accept": "application/json" }
    }
  );
  return response.json();
};

// GET /api/v1/web-accessibility/scans/{scan_id}  (Get Scan)
// Returns one page's own scan — status/results, with its issues embedded
// inline (there is no separate .../issues endpoint). status/severity/rule_code
// optionally filter the embedded issues the same way the old .../issues
// endpoint did.
export const getScan = async (scanId, filters = {}) => {
  const params = new URLSearchParams();
  if (filters.status) params.append("status", filters.status);
  if (filters.severity) params.append("severity", filters.severity);
  if (filters.rule_code) params.append("rule_code", filters.rule_code);
  const query = params.toString();
  const response = await fetch(
    `${BASE_URL}/web-accessibility/scans/${scanId}${query ? `?${query}` : ""}`,
    {
      method: "GET",
      headers: { "Accept": "application/json" }
    }
  );
  return response.json();
};

// ── Editor+: Customers ──────────────────────────────────────────

// POST /api/v1/editor/customers  (Create Customer)
// Body: { customer_name, customer_address, phone_no, email_id }
// Returns: response_code 201, message, data { id, customer_name, customer_address,
//          phone_no, email_id, created_at, updated_at }, errors
export const createCustomer = async (payload) => {
  const response = await fetch(`${BASE_URL}/editor/customers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// GET /api/v1/editor/customers  (Get All Customers)
// Query params: search (name, email or phone), skip (min 0), limit (1-500)
// Returns: response_code 200, message, data { total, skip, limit, items: [...] }, errors
export const getCustomers = async (skip = 0, limit = 100, search = "") => {
  const params = new URLSearchParams({ skip, limit });
  if (search) params.append("search", search);
  const response = await fetch(`${BASE_URL}/editor/customers?${params.toString()}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};
 

// PUT /api/v1/editor/customers/{customer_id}  (Update Customer)
// Body: any of { customer_name, customer_address, phone_no, email_id } — only fields sent are changed
// Returns: response_code 200, message, data { id, customer_name, ... , updated_at }, errors
export const updateCustomer = async (customerId, payload) => {
  const response = await fetch(`${BASE_URL}/editor/customers/${customerId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// DELETE /api/v1/editor/customers/{customer_id}  (Delete Customer)
// Returns: response_code, message, data, errors
export const deleteCustomer = async (customerId) => {
  const response = await fetch(`${BASE_URL}/editor/customers/${customerId}`, {
    method: "DELETE",
    headers: { "Accept": "application/json" }
  });
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : { response_code: response.status };
  } catch {
    return { response_code: response.status, message: text };
  }
};

// ── Editor+: Projects ───────────────────────────────────────────

// POST /api/v1/editor/projects  (Create Project)
// Body: { project_name, customer_id, project_description, project_manager, created_by }
// Returns: response_code 201, message, data { project_id, project_name, customer_id, customer_name,
//          project_description, project_manager, created_at, created_by }, errors
export const createProject = async (payload) => {
  const response = await fetch(`${BASE_URL}/editor/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// GET /api/v1/editor/projects  (Get All Projects)
// Query params: customer_id, search (project name or manager), skip (min 0), limit (1-500)
// Returns: response_code 200, message, data { total, skip, limit, items: [...] }, errors
export const getProjects = async (skip = 0, limit = 100, search = "", customerId = "") => {
  const params = new URLSearchParams({ skip, limit });
  if (search) params.append("search", search);
  if (customerId) params.append("customer_id", customerId);
  const response = await fetch(`${BASE_URL}/editor/projects?${params.toString()}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// PUT /api/v1/editor/projects/{project_id}  (Update Project)
// Body: any of { project_name, customer_id, project_description, project_manager } — only fields sent are changed
// Returns: response_code 200, message, data { project_id, project_name, customer_id, customer_name, ... }, errors
export const updateProject = async (projectId, payload) => {
  const response = await fetch(`${BASE_URL}/editor/projects/${projectId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// DELETE /api/v1/editor/projects/{project_id}  (Delete Project)
// Returns: response_code, message, data, errors
export const deleteProject = async (projectId) => {
  const response = await fetch(`${BASE_URL}/editor/projects/${projectId}`, {
    method: "DELETE",
    headers: { "Accept": "application/json" }
  });
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : { response_code: response.status };
  } catch {
    return { response_code: response.status, message: text };
  }
};

// ── Editor+: Templates ──────────────────────────────────────────

// POST /api/v1/editor/templates  (Create Template)
// Body: { template_name, project_id, template_design (JSON string), template_description, template_status }
// Returns: response_code 201, message, data { ...created template }, errors
export const createTemplate = async (payload) => {
  const response = await fetch(`${BASE_URL}/editor/templates`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// GET /api/v1/editor/templates  (Get All Templates)
// Query params: project_id, template_status, search (template name), skip (min 0), limit (1-500)
// Returns: response_code 200, message, data { total, skip, limit, items: [...] }, errors
export const getTemplates = async (skip = 0, limit = 100, search = "", projectId = "", status = "") => {
  const params = new URLSearchParams({ skip, limit });
  if (search) params.append("search", search);
  if (projectId) params.append("project_id", projectId);
  if (status) params.append("template_status", status);
  const response = await fetch(`${BASE_URL}/editor/templates?${params.toString()}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// PUT /api/v1/editor/templates/{template_id}  (Update Template)
// Body: any of { template_name, project_id, template_design, template_description, template_status } — only fields sent are changed
// Returns: response_code 200, message, data { ...updated template }, errors
export const updateTemplate = async (templateId, payload) => {
  const response = await fetch(`${BASE_URL}/editor/templates/${templateId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// DELETE /api/v1/editor/templates/{template_id}  (Delete Template)
// Returns: response_code, message, errors
export const deleteTemplate = async (templateId) => {
  const response = await fetch(`${BASE_URL}/editor/templates/${templateId}`, {
    method: "DELETE",
    headers: { "Accept": "application/json" }
  });
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : { response_code: response.status };
  } catch {
    return { response_code: response.status, message: text };
  }
};

// ── Editor+: Feature Groups ─────────────────────────────────────

// GET /api/v1/editor/feature-groups  (List Feature Groups, ordered by group_code)
// Query params: search (group name), skip (min 0), limit (1-500)
// Returns: response_code 200, message, data { total, skip, limit, items: [{ feature_group_id,
//          group_name, group_code, group_description, created_by, updated_by, created_at,
//          updated_at }] }, errors
export const getFeatureGroups = async (skip = 0, limit = 100, search = "") => {
  const params = new URLSearchParams({ skip, limit });
  if (search) params.append("search", search);
  const response = await fetch(`${BASE_URL}/editor/feature-groups?${params.toString()}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// GET /api/v1/editor/feature-groups/{feature_group_id}  (Get Feature Group)
// Returns: response_code 200, message, data { feature_group_id, group_name, group_code,
//          group_description, created_by, updated_by, created_at, updated_at }, errors
export const getFeatureGroupById = async (featureGroupId) => {
  const response = await fetch(`${BASE_URL}/editor/feature-groups/${featureGroupId}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// PUT /api/v1/editor/feature-groups/{feature_group_id}  (Update Feature Group)
// Body: any of { group_name, group_description, updated_by } — only fields sent are changed
// Returns: response_code 200, message, data { feature_group_id, group_name, group_code,
//          group_description, created_by, updated_by, created_at, updated_at }, errors
export const updateFeatureGroup = async (featureGroupId, payload) => {
  const response = await fetch(`${BASE_URL}/editor/feature-groups/${featureGroupId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// ── Editor+: Features ───────────────────────────────────────────

// GET /api/v1/editor/features  (List Features, ordered by feature_code)
// Query params: group_code, search (feature name), skip (min 0), limit (1-500)
// Returns: response_code 200, message, data { total, skip, limit, items: [{ feature_id,
//          feature_name, feature_code, group_code, group_name, feature_description,
//          created_by, updated_by, created_at, updated_at }] }, errors
export const getFeatures = async (skip = 0, limit = 100, search = "", groupCode = "") => {
  const params = new URLSearchParams({ skip, limit });
  if (search) params.append("search", search);
  if (groupCode !== "") params.append("group_code", groupCode);
  const response = await fetch(`${BASE_URL}/editor/features?${params.toString()}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// GET /api/v1/editor/feature-groups-features/{group_code}  (List Group Features For Template)
// Query params: template_id (optional — omit / empty -> every feature has status 1)
// Returns: response_code 200, message, data { feature_group_id, group_code, group_name, template_id,
//          template_mapped, total, features: [{ feature_id, feature_name, feature_code, status (1/0) }] }, errors
export const getGroupFeaturesForTemplate = async (groupCode, templateId = "") => {
  const params = new URLSearchParams();
  if (templateId !== "" && templateId !== null && templateId !== undefined) params.append("template_id", templateId);
  const query = params.toString();
  const response = await fetch(`${BASE_URL}/editor/feature-groups-features/${groupCode}${query ? `?${query}` : ""}`, {
    method: "GET",
    headers: { "Accept": "application/json" }
  });
  return response.json();
};

// PUT /api/v1/editor/template-features  (Upsert Template Feature)
// Body: { template_id, features: [{ feature_id, status (1/0) }] }
// Bulk upsert for one template: inserts new (feature_id, status) pairs, updates status on existing ones.
// All-or-nothing (single transaction).
export const upsertTemplateFeatures = async (payload) => {
  const response = await fetch(`${BASE_URL}/editor/template-features`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
};

// ── Editor+: Copy Edit ──────────────────────────────────────────

// POST /api/v1/editor/copyedit  (Upload For Copyedit)
// Body: multipart/form-data — project_code (required, max 100), template_code (required, max 100),
//       copy_editor (optional), file (required, manuscript .docx)
// Stores the file, creates a ce_documents row with status 'In Progress' and returns the 8-digit job id.
// Returns: response_code 201, message, data { job_id, status }, errors
export const uploadCopyEdit = async (projectCode, templateCode, file) => {
  const formData = new FormData();
  formData.append("project_code", String(projectCode));
  formData.append("template_code", String(templateCode));
  formData.append("file", file, file.name);

  const response = await fetch(`${BASE_URL}/editor/copyedit`, {
    method: "POST",
    body: formData
    // Do NOT set Content-Type — browser sets it with boundary automatically
  });
  return response.json();
};