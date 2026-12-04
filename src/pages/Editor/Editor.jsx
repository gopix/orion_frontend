



// import { useEffect, useMemo, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Editor.css";
// import { isAdmin } from "../../utils/auth";
// import {
//   getCustomers,
//   createCustomer,
//   updateCustomer,
//   deleteCustomer,
//   getProjects,
//   createProject,
//   updateProject,
//   deleteProject,
//   getTemplates,
//   createTemplate,
//   updateTemplate,
//   deleteTemplate,
//   getFeatureGroups,
//   getFeatureGroupById,
//   updateFeatureGroup,
//   getFeatures,
//   getGroupFeaturesForTemplate,
// } from "../../services/apiServices";

// /* ────────────────────────────────────────────────────────────
//    Small shared helpers
//    ──────────────────────────────────────────────────────────── */
// let idCounter = 5000;
// const nextId = () => ++idCounter;

// const todayStr = () =>
//   new Date().toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });

// const currentUser = () => sessionStorage.getItem("userEmail") || "admin@orion.com";

// const formatDateTime = (value) => {
//   if (!value) return "—";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return value;
//   const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
//   const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
//   return `${date}, ${time}`;
// };

// // Pulls a readable message out of the backend's error envelope
// // ({ message, errors: [] }) or FastAPI's validation shape ({ detail: [] }).
// const extractError = (res, fallback) => {
//   const toText = (e) => (typeof e === "string" ? e : e?.message || e?.msg || "");
//   const fromErrors = Array.isArray(res?.errors) ? res.errors.map(toText).filter(Boolean) : [];
//   if (fromErrors.length) return fromErrors.join(" ");
//   if (Array.isArray(res?.detail)) {
//     const fromDetail = res.detail.map(toText).filter(Boolean);
//     if (fromDetail.length) return fromDetail.join(" ");
//   }
//   if (typeof res?.detail === "string") return res.detail;
//   return res?.message || fallback;
// };

// function paginateData(rows, page, rowsPerPage) {
//   const total = rows.length;
//   const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
//   const safePage = Math.min(Math.max(1, page), totalPages);
//   const start = total === 0 ? 0 : (safePage - 1) * rowsPerPage + 1;
//   const end = Math.min(safePage * rowsPerPage, total);
//   const pageRows = rows.slice((safePage - 1) * rowsPerPage, safePage * rowsPerPage);
//   return { pageRows, total, totalPages, safePage, start, end };
// }

// /* ── Reusable pagination bar ─────────────────────────────────── */
// function PaginationBar({ page, setPage, rowsPerPage, setRowsPerPage, total, totalPages, start, end }) {
//   return (
//     <div className="pt-pagination">
//       <button
//         type="button"
//         className="pt-page-btn"
//         disabled={page <= 1}
//         onClick={() => setPage((p) => Math.max(1, p - 1))}
//       >
//         ‹ Previous
//       </button>

//       <span className="pt-page-info">
//         Page {totalPages === 0 ? 0 : page} of {totalPages}
//       </span>

//       <span className="pt-divider" />

//       <span className="pt-rows-select">
//         Rows per page:
//         <select
//           value={rowsPerPage}
//           onChange={(e) => {
//             setRowsPerPage(Number(e.target.value));
//             setPage(1);
//           }}
//         >
//           <option value={10}>10</option>
//           <option value={25}>25</option>
//           <option value={50}>50</option>
//         </select>
//       </span>

//       <span className="pt-divider" />

//       <span className="pt-records-info">
//         Displaying {start}-{end} of {total} Records
//       </span>

//       <button
//         type="button"
//         className="pt-page-btn pt-page-btn-next"
//         disabled={page >= totalPages}
//         onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//       >
//         Next ›
//       </button>
//     </div>
//   );
// }

// function StatusBadge({ status }) {
//   const map = {
//     Active: "pt-badge-active",
//     Draft: "pt-badge-pending",
//     Inactive: "pt-badge-inactive",
//     Pending: "pt-badge-pending",
//     "In Progress": "pt-badge-progress",
//     Completed: "pt-badge-active",
//     Rejected: "pt-badge-inactive",
//   };
//   return <span className={`pt-badge ${map[status] || "pt-badge-pending"}`}>{status}</span>;
// }

// function SearchBox({ label, value, onChange, placeholder }) {
//   return (
//     <div className="pt-search-block">
//       <label className="pt-search-label">{label}</label>
//       <div className="pt-search-input-wrap">
//         <span className="pt-search-icon">🔍</span>
//         <input
//           type="text"
//           className="pt-search-input"
//           placeholder={placeholder}
//           value={value}
//           onChange={(e) => onChange(e.target.value)}
//         />
//       </div>
//     </div>
//   );
// }

// /* Local sub-tab strip used inside each section (List / Add-Update) */
// function SubTabs({ tabs, active, onChange }) {
//   return (
//     <div className="pt-subtabs">
//       {tabs.map((t) => (
//         <button
//           key={t.key}
//           type="button"
//           className={`pt-subtab ${active === t.key ? "active" : ""}`}
//           onClick={() => onChange(t.key)}
//         >
//           {t.label}
//         </button>
//       ))}
//     </div>
//   );
// }

// /* ── Minimal line icons for the section nav (no emoji, stroke-based) ── */
// const iconProps = {
//   viewBox: "0 0 24 24",
//   fill: "none",
//   stroke: "currentColor",
//   strokeWidth: 1.8,
//   strokeLinecap: "round",
//   strokeLinejoin: "round",
// };

// const IconCustomers = () => (
//   <svg {...iconProps}>
//     <circle cx="9" cy="8" r="3.2" />
//     <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
//     <path d="M16 8.2c1.3.3 2.3 1.4 2.3 2.8 0 1.3-.9 2.4-2.1 2.8" />
//     <path d="M15.5 14.2c2.3.4 4 2.1 4 4.3" />
//   </svg>
// );

// const IconProjects = () => (
//   <svg {...iconProps}>
//     <path d="M3.5 7.2c0-.7.6-1.2 1.3-1.2H9l1.8 2h8.4c.7 0 1.3.5 1.3 1.2v9.1c0 .7-.6 1.3-1.3 1.3H4.8c-.7 0-1.3-.6-1.3-1.3z" />
//   </svg>
// );

// const IconTemplates = () => (
//   <svg {...iconProps}>
//     <circle cx="12" cy="12" r="8.2" />
//     <circle cx="12" cy="8.3" r="1.15" fill="currentColor" stroke="none" />
//     <circle cx="15.6" cy="12.3" r="1.15" fill="currentColor" stroke="none" />
//     <circle cx="9.2" cy="14.6" r="1.15" fill="currentColor" stroke="none" />
//   </svg>
// );

// const IconFeatureGroup = () => (
//   <svg {...iconProps}>
//     <path d="M12 4l8 4-8 4-8-4z" />
//     <path d="M4 12l8 4 8-4" />
//     <path d="M4 16l8 4 8-4" />
//   </svg>
// );

// const IconUsers = () => (
//   <svg {...iconProps}>
//     <circle cx="8.3" cy="7.6" r="3" />
//     <path d="M2.8 18.3c0-2.9 2.4-4.9 5.5-4.9s5.5 2 5.5 4.9" />
//     <path d="M16.3 6.4a2.9 2.9 0 010 5.6" />
//     <path d="M15.7 13.6c2.3.4 3.9 2.1 3.9 4.4" />
//   </svg>
// );

// const IconAbbreviations = () => (
//   <svg {...iconProps}>
//     <path d="M3.5 18l4-11 4 11" />
//     <path d="M5 14h5" />
//     <circle cx="17" cy="15.4" r="2.6" />
//     <path d="M19.6 12.8V18" />
//   </svg>
// );

// const IconCopyEdit = () => (
//   <svg {...iconProps}>
//     <path d="M14.2 4.3l5.3 5.3-9.8 9.8-5.8 1 1-5.8z" />
//     <path d="M12.6 5.9l5.3 5.3" />
//   </svg>
// );

// /* ════════════════════════════════════════════════════════════
//    CUSTOMERS SECTION
//    ════════════════════════════════════════════════════════════ */
// function CustomersSection() {
//   const emptyForm = { customer_name: "", customer_address: "", phone_no: "", email_id: "" };
//   const [subTab, setSubTab] = useState("list");
//   const [form, setForm] = useState(emptyForm);
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [customers, setCustomers] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [listError, setListError] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [formError, setFormError] = useState("");
//   const [notice, setNotice] = useState("");
//   const [reloadKey, setReloadKey] = useState(0);
//   const [editingId, setEditingId] = useState(null);
//   const [originalForm, setOriginalForm] = useState(null);
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [deleting, setDeleting] = useState(false);
//   const [deleteError, setDeleteError] = useState("");

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search.trim());
//       setPage(1);
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [search]);

//   useEffect(() => {
//     let cancelled = false;

//     const loadCustomers = async () => {
//       setLoading(true);
//       setListError("");
//       try {
//         const res = await getCustomers((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           setCustomers(res.data.items || []);
//           setTotal(res.data.total || 0);
//         } else {
//           setListError(extractError(res, "Failed to load customers."));
//         }
//       } catch {
//         if (!cancelled) setListError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     loadCustomers();
//     return () => {
//       cancelled = true;
//     };
//   }, [page, rowsPerPage, debouncedSearch, reloadKey]);

//   useEffect(() => {
//     if (!notice) return undefined;
//     const timer = setTimeout(() => setNotice(""), 4000);
//     return () => clearTimeout(timer);
//   }, [notice]);

//   const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
//   const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
//   const end = Math.min((page - 1) * rowsPerPage + customers.length, total);

//   const resetForm = () => {
//     setForm(emptyForm);
//     setFormError("");
//     setEditingId(null);
//     setOriginalForm(null);
//   };

//   const handleEdit = (c) => {
//     const values = {
//       customer_name: c.customer_name || "",
//       customer_address: c.customer_address || "",
//       phone_no: c.phone_no || "",
//       email_id: c.email_id || "",
//     };
//     setForm(values);
//     setOriginalForm(values);
//     setEditingId(c.id);
//     setFormError("");
//     setNotice("");
//     setSubTab("form");
//   };

//   const handleSave = async () => {
//     const name = form.customer_name.trim();
//     if (!name) {
//       setFormError("Customer name is required.");
//       return;
//     }

//     setSaving(true);
//     setFormError("");
//     try {
//       if (editingId !== null) {
//         const payload = {};
//         Object.keys(emptyForm).forEach((key) => {
//           const next = form[key].trim();
//           if (next !== (originalForm?.[key] || "").trim()) payload[key] = next || null;
//         });

//         if (Object.keys(payload).length === 0) {
//           setFormError("No changes to save.");
//           return;
//         }

//         const res = await updateCustomer(editingId, payload);
//         if (res?.response_code === 200) {
//           setNotice(`Customer "${res.data?.customer_name || name}" updated successfully.`);
//           resetForm();
//           setReloadKey((k) => k + 1);
//           setSubTab("list");
//         } else {
//           setFormError(extractError(res, "Failed to update customer."));
//         }
//         return;
//       }

//       const payload = { customer_name: name };
//       if (form.customer_address.trim()) payload.customer_address = form.customer_address.trim();
//       if (form.phone_no.trim()) payload.phone_no = form.phone_no.trim();
//       if (form.email_id.trim()) payload.email_id = form.email_id.trim();

//       const res = await createCustomer(payload);
//       if (res?.response_code === 201 || res?.response_code === 200) {
//         setNotice(`Customer "${res.data?.customer_name || name}" created successfully.`);
//         resetForm();
//         setSearch("");
//         setDebouncedSearch("");
//         setPage(1);
//         setReloadKey((k) => k + 1);
//         setSubTab("list");
//       } else {
//         setFormError(extractError(res, "Failed to create customer."));
//       }
//     } catch {
//       setFormError("Unable to reach the server. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const openDelete = (c) => {
//     setDeleteError("");
//     setDeleteTarget(c);
//   };

//   const closeDelete = () => {
//     if (deleting) return;
//     setDeleteTarget(null);
//     setDeleteError("");
//   };

//   const handleConfirmDelete = async () => {
//     if (!deleteTarget) return;
//     setDeleting(true);
//     setDeleteError("");
//     try {
//       const res = await deleteCustomer(deleteTarget.id);
//       const code = res?.response_code;
//       if (code === 200 || code === 204) {
//         setNotice(`Customer "${deleteTarget.customer_name}" deleted successfully.`);
//         if (customers.length === 1 && page > 1) setPage((p) => p - 1);
//         setReloadKey((k) => k + 1);
//         setDeleteTarget(null);
//       } else {
//         setDeleteError(extractError(res, "Failed to delete customer."));
//       }
//     } catch {
//       setDeleteError("Unable to reach the server. Please try again.");
//     } finally {
//       setDeleting(false);
//     }
//   };

//   return (
//     <div className="pt-card">
//       <SubTabs
//         tabs={[
//           { key: "list", label: "Customers List" },
//           { key: "form", label: editingId !== null ? "Update Customer" : "Add New Customer" },
//         ]}
//         active={subTab}
//         onChange={(k) => {
//           if (k === "form" && editingId === null) resetForm();
//           if (k === "list") resetForm();
//           setSubTab(k);
//         }}
//       />

//       {subTab === "list" && (
//         <div className="pt-panel">
//           {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
//           {listError && (
//             <div className="pt-alert pt-alert-error">
//               <span>{listError}</span>
//               <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
//                 Retry
//               </button>
//             </div>
//           )}

//           <SearchBox
//             label="Search for customer"
//             placeholder="Filter by name, email or phone"
//             value={search}
//             onChange={setSearch}
//           />

//           <div className="pt-table-wrap">
//             <table className="pt-table">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Customer Name</th>
//                   <th>Phone</th>
//                   <th>Email</th>
//                   <th>Address</th>
//                   <th>Created At</th>
//                   <th className="pt-col-actions">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {customers.map((c) => (
//                   <tr key={c.id}>
//                     <td>{c.id}</td>
//                     <td className="pt-cell-strong">{c.customer_name}</td>
//                     <td>{c.phone_no || "—"}</td>
//                     <td>{c.email_id || "—"}</td>
//                     <td className="pt-cell-wrap">{c.customer_address || "—"}</td>
//                     <td>{formatDateTime(c.created_at)}</td>
//                     <td className="pt-col-actions">
//                       <button type="button" className="pt-icon-btn" title="Edit" onClick={() => handleEdit(c)}>✏️</button>
//                       <button type="button" className="pt-icon-btn" title="Delete" onClick={() => openDelete(c)}>🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//                 {loading && customers.length === 0 && (
//                   <tr>
//                     <td colSpan={7} className="pt-empty-row">Loading customers…</td>
//                   </tr>
//                 )}
//                 {!loading && customers.length === 0 && (
//                   <tr>
//                     <td colSpan={7} className="pt-empty-row">No customers found.</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
//         </div>
//       )}

//       {subTab === "form" && (
//         <div className="pt-panel">
//           <div className="pt-form-card">
//             <div className="pt-form-idbar">
//               {editingId !== null ? <>Customer ID: <span>{editingId}</span></> : "New Customer"}
//             </div>

//             <div className="pt-form-body">
//               {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

//               <div className="pt-field">
//                 <label>Customer Name <span className="pt-required">*</span></label>
//                 <input type="text" placeholder="e.g. Acme Publishing" value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} />
//               </div>

//               <div className="pt-field-row">
//                 <div className="pt-field">
//                   <label>Phone Number</label>
//                   <input type="text" placeholder="e.g. +91 98400 12345" value={form.phone_no} onChange={(e) => setForm({ ...form, phone_no: e.target.value })} />
//                 </div>
//                 <div className="pt-field">
//                   <label>Email ID</label>
//                   <div className="pt-input-icon-wrap">
//                     <span className="pt-input-icon">✉️</span>
//                     <input type="email" placeholder="e.g. contact@acme.com" value={form.email_id} onChange={(e) => setForm({ ...form, email_id: e.target.value })} />
//                   </div>
//                 </div>
//               </div>

//               <div className="pt-field">
//                 <label>Customer Address</label>
//                 <input type="text" placeholder="e.g. 12 Anna Salai, Chennai" value={form.customer_address} onChange={(e) => setForm({ ...form, customer_address: e.target.value })} />
//               </div>
//             </div>

//             <div className="pt-form-footer">
//               <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>{saving ? "Saving…" : editingId !== null ? "Update" : "Save"}</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {deleteTarget && (
//         <div className="pt-modal-overlay" onClick={closeDelete}>
//           <div className="pt-modal" role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()}>
//             <div className="pt-modal-title">Delete Customer</div>
//             <p className="pt-modal-text">
//               Are you sure you want to delete <strong>{deleteTarget.customer_name}</strong>? This action cannot be undone.
//             </p>
//             {deleteError && <div className="pt-alert pt-alert-error">{deleteError}</div>}
//             <div className="pt-modal-footer">
//               <button type="button" className="pt-btn pt-btn-outline" disabled={deleting} onClick={closeDelete}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-danger" disabled={deleting} onClick={handleConfirmDelete}>{deleting ? "Deleting…" : "Delete"}</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════════
//    PROJECTS SECTION
//    ════════════════════════════════════════════════════════════ */
// function ProjectsSection({ setProjects }) {
//   const emptyForm = { name: "", customerId: "", projectManager: "", description: "" };
//   const [subTab, setSubTab] = useState("list");
//   const [form, setForm] = useState(emptyForm);
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [sortAsc, setSortAsc] = useState(true);
//   const [projectRows, setProjectRows] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [listError, setListError] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [formError, setFormError] = useState("");
//   const [notice, setNotice] = useState("");
//   const [reloadKey, setReloadKey] = useState(0);
//   const [customers, setCustomers] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [originalForm, setOriginalForm] = useState(null);
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [deleting, setDeleting] = useState(false);
//   const [deleteError, setDeleteError] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     getCustomers(0, 500)
//       .then((res) => {
//         if (!cancelled && res?.response_code === 200) setCustomers(res.data?.items || []);
//       })
//       .catch(() => {});
//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search.trim());
//       setPage(1);
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [search]);

//   useEffect(() => {
//     let cancelled = false;

//     const loadProjects = async () => {
//       setLoading(true);
//       setListError("");
//       try {
//         const res = await getProjects((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           const items = res.data.items || [];
//           setProjectRows(items);
//           setTotal(res.data.total || 0);

//           // Keep the shared project list (used by Templates and Copy Edit) in sync with the API.
//           setProjects((prev) => {
//             const next = [...prev];
//             items.forEach((p) => {
//               const mapped = {
//                 id: p.project_id,
//                 name: p.project_name,
//                 customerId: p.customer_id,
//                 projectManager: p.project_manager || "",
//                 description: p.project_description || "",
//                 createdAt: formatDateTime(p.created_at),
//                 createdBy: p.created_by,
//               };
//               const idx = next.findIndex((x) => x.id === mapped.id);
//               if (idx === -1) next.push(mapped);
//               else next[idx] = { ...next[idx], ...mapped };
//             });
//             return next;
//           });
//         } else {
//           setListError(extractError(res, "Failed to load projects."));
//         }
//       } catch {
//         if (!cancelled) setListError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     loadProjects();
//     return () => {
//       cancelled = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [page, rowsPerPage, debouncedSearch, reloadKey]);

//   useEffect(() => {
//     if (!notice) return undefined;
//     const timer = setTimeout(() => setNotice(""), 4000);
//     return () => clearTimeout(timer);
//   }, [notice]);

//   const sortedRows = useMemo(
//     () => [...projectRows].sort((a, b) => (sortAsc ? a.project_id - b.project_id : b.project_id - a.project_id)),
//     [projectRows, sortAsc]
//   );

//   const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
//   const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
//   const end = Math.min((page - 1) * rowsPerPage + projectRows.length, total);

//   const resetForm = () => {
//     setForm(emptyForm);
//     setFormError("");
//     setEditingId(null);
//     setOriginalForm(null);
//   };

//   const handleEdit = (p) => {
//     const values = {
//       name: p.project_name || "",
//       customerId: p.customer_id ? String(p.customer_id) : "",
//       projectManager: p.project_manager || "",
//       description: p.project_description || "",
//     };
//     setForm(values);
//     setOriginalForm(values);
//     setEditingId(p.project_id);
//     setFormError("");
//     setNotice("");
//     setSubTab("form");
//   };

//   const handleSave = async () => {
//     const name = form.name.trim();
//     if (!name) {
//       setFormError("Project name is required.");
//       return;
//     }
//     if (!form.customerId) {
//       setFormError("Please select a customer.");
//       return;
//     }

//     setSaving(true);
//     setFormError("");
//     try {
//       if (editingId !== null) {
//         const updatePayload = {};
//         if (name !== (originalForm?.name || "").trim()) updatePayload.project_name = name;
//         if (form.customerId !== originalForm?.customerId) updatePayload.customer_id = Number(form.customerId);
//         if (form.projectManager.trim() !== (originalForm?.projectManager || "").trim()) {
//           updatePayload.project_manager = form.projectManager.trim() || null;
//         }
//         if (form.description.trim() !== (originalForm?.description || "").trim()) {
//           updatePayload.project_description = form.description.trim() || null;
//         }

//         if (Object.keys(updatePayload).length === 0) {
//           setFormError("No changes to save.");
//           return;
//         }

//         const updateRes = await updateProject(editingId, updatePayload);
//         if (updateRes?.response_code === 200) {
//           setNotice(`Project "${updateRes.data?.project_name || name}" updated successfully.`);
//           resetForm();
//           setReloadKey((k) => k + 1);
//           setSubTab("list");
//         } else {
//           setFormError(extractError(updateRes, "Failed to update project."));
//         }
//         return;
//       }

//       const payload = {
//         project_name: name,
//         customer_id: Number(form.customerId),
//         created_by: Number(sessionStorage.getItem("token")) || 0,
//       };
//       if (form.description.trim()) payload.project_description = form.description.trim();
//       if (form.projectManager.trim()) payload.project_manager = form.projectManager.trim();

//       const res = await createProject(payload);
//       if (res?.response_code === 201 || res?.response_code === 200) {
//         setNotice(`Project "${res.data?.project_name || name}" created successfully.`);
//         resetForm();
//         setSearch("");
//         setDebouncedSearch("");
//         setPage(1);
//         setReloadKey((k) => k + 1);
//         setSubTab("list");
//       } else {
//         setFormError(extractError(res, "Failed to create project."));
//       }
//     } catch {
//       setFormError("Unable to reach the server. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const openDelete = (p) => {
//     setDeleteError("");
//     setDeleteTarget(p);
//   };

//   const closeDelete = () => {
//     if (deleting) return;
//     setDeleteTarget(null);
//     setDeleteError("");
//   };

//   const handleConfirmDelete = async () => {
//     if (!deleteTarget) return;
//     setDeleting(true);
//     setDeleteError("");
//     try {
//       const res = await deleteProject(deleteTarget.project_id);
//       const code = res?.response_code;
//       if (code === 200 || code === 204) {
//         setNotice(`Project "${deleteTarget.project_name}" deleted successfully.`);
//         setProjects((prev) => prev.filter((x) => x.id !== deleteTarget.project_id));
//         if (projectRows.length === 1 && page > 1) setPage((p) => p - 1);
//         setReloadKey((k) => k + 1);
//         setDeleteTarget(null);
//       } else {
//         setDeleteError(extractError(res, "Failed to delete project."));
//       }
//     } catch {
//       setDeleteError("Unable to reach the server. Please try again.");
//     } finally {
//       setDeleting(false);
//     }
//   };

//   return (
//     <div className="pt-card">
//       <SubTabs
//         tabs={[
//           { key: "list", label: "Projects List" },
//           { key: "form", label: editingId !== null ? "Update Project" : "Add New Project" },
//         ]}
//         active={subTab}
//         onChange={(k) => {
//           if (k === "form" && editingId === null) resetForm();
//           if (k === "list") resetForm();
//           setSubTab(k);
//         }}
//       />

//       {subTab === "list" && (
//         <div className="pt-panel">
//           {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
//           {listError && (
//             <div className="pt-alert pt-alert-error">
//               <span>{listError}</span>
//               <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
//                 Retry
//               </button>
//             </div>
//           )}

//           <SearchBox
//             label="Search for projects"
//             placeholder="Filter by project name or manager"
//             value={search}
//             onChange={setSearch}
//           />

//           <div className="pt-table-wrap">
//             <table className="pt-table">
//               <thead>
//                 <tr>
//                   <th className="pt-sortable" onClick={() => setSortAsc((s) => !s)}>ID {sortAsc ? "▲" : "▼"}</th>
//                   <th>Name</th>
//                   <th>Customer</th>
//                   <th>Description</th>
//                   <th>Project Manager</th>
//                   <th>Created At</th>
//                   <th className="pt-col-actions">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {sortedRows.map((p) => (
//                   <tr key={p.project_id}>
//                     <td>{p.project_id}</td>
//                     <td className="pt-cell-strong">{p.project_name}</td>
//                     <td>{p.customer_name || "—"}</td>
//                     <td className="pt-cell-truncate" title={p.project_description || ""}>{p.project_description || "—"}</td>
//                     <td>{p.project_manager || "—"}</td>
//                     <td>{formatDateTime(p.created_at)}</td>
//                     <td className="pt-col-actions">
//                       <button type="button" className="pt-icon-btn" title="Edit" onClick={() => handleEdit(p)}>✏️</button>
//                       <button type="button" className="pt-icon-btn" title="Delete" onClick={() => openDelete(p)}>🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//                 {loading && projectRows.length === 0 && (
//                   <tr>
//                     <td colSpan={7} className="pt-empty-row">Loading projects…</td>
//                   </tr>
//                 )}
//                 {!loading && projectRows.length === 0 && (
//                   <tr>
//                     <td colSpan={7} className="pt-empty-row">No projects found.</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
//         </div>
//       )}

//       {subTab === "form" && (
//         <div className="pt-panel">
//           <div className="pt-form-card">
//             <div className="pt-form-idbar">
//               {editingId !== null ? <>Project ID: <span>{editingId}</span></> : "New Project"}
//             </div>

//             <div className="pt-form-body">
//               {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

//               <div className="pt-field">
//                 <label>Name <span className="pt-required">*</span></label>
//                 <input type="text" placeholder="e.g. Biology Textbook 3e" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//               </div>

//               <div className="pt-field-row">
//                 <div className="pt-field">
//                   <label>Customer <span className="pt-required">*</span></label>
//                   <select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })}>
//                     <option value="">Select Customer</option>
//                     {customers.map((c) => (
//                       <option key={c.id} value={c.id}>{c.id} - {c.customer_name}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="pt-field">
//                   <label>Project Manager</label>
//                   <input type="text" placeholder="e.g. Suresh K" value={form.projectManager} onChange={(e) => setForm({ ...form, projectManager: e.target.value })} />
//                 </div>
//               </div>

//               <div className="pt-field">
//                 <label>Description</label>
//                 <input type="text" placeholder="e.g. Copy editing of 24 chapters" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//               </div>
//             </div>

//             <div className="pt-form-footer">
//               <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>{saving ? "Saving…" : editingId !== null ? "Update" : "Save"}</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {deleteTarget && (
//         <div className="pt-modal-overlay" onClick={closeDelete}>
//           <div className="pt-modal" role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()}>
//             <div className="pt-modal-title">Delete Project</div>
//             <p className="pt-modal-text">
//               Are you sure you want to delete <strong>{deleteTarget.project_name}</strong>? This action cannot be undone.
//             </p>
//             {deleteError && <div className="pt-alert pt-alert-error">{deleteError}</div>}
//             <div className="pt-modal-footer">
//               <button type="button" className="pt-btn pt-btn-outline" disabled={deleting} onClick={closeDelete}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-danger" disabled={deleting} onClick={handleConfirmDelete}>{deleting ? "Deleting…" : "Delete"}</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════════
//    TEMPLATES SECTION (Templates List / Add New Template)
//    ════════════════════════════════════════════════════════════ */
// const TEMPLATE_STATUSES = ["draft", "active", "inactive"];

// const statusLabel = (status) => {
//   const s = String(status || "");
//   return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "—";
// };

// function TemplatesSection({ setTemplates, setProjects }) {
//   const emptyForm = {
//     name: "",
//     projectId: "",
//     status: "draft",
//     description: "",
//     design: "",
//   };
//   const [subTab, setSubTab] = useState("list");
//   const [form, setForm] = useState(emptyForm);
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   const [projectFilter, setProjectFilter] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [templateRows, setTemplateRows] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [listError, setListError] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [formError, setFormError] = useState("");
//   const [notice, setNotice] = useState("");
//   const [reloadKey, setReloadKey] = useState(0);
//   const [projectOptions, setProjectOptions] = useState([]);
//   const [editingId, setEditingId] = useState(null);
//   const [originalForm, setOriginalForm] = useState(null);
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [deleting, setDeleting] = useState(false);
//   const [deleteError, setDeleteError] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     getProjects(0, 500)
//       .then((res) => {
//         if (cancelled || res?.response_code !== 200) return;
//         const items = res.data?.items || [];
//         setProjectOptions(items);

//         // Keep the shared project list (used by Copy Edit) in sync with the API.
//         setProjects((prev) => {
//           const next = [...prev];
//           items.forEach((p) => {
//             const mapped = {
//               id: p.project_id,
//               name: p.project_name,
//               customerId: p.customer_id,
//               projectManager: p.project_manager || "",
//               description: p.project_description || "",
//               createdAt: formatDateTime(p.created_at),
//               createdBy: p.created_by,
//             };
//             const idx = next.findIndex((x) => x.id === mapped.id);
//             if (idx === -1) next.push(mapped);
//             else next[idx] = { ...next[idx], ...mapped };
//           });
//           return next;
//         });
//       })
//       .catch(() => {});
//     return () => {
//       cancelled = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search.trim());
//       setPage(1);
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [search]);

//   useEffect(() => {
//     let cancelled = false;

//     const loadTemplates = async () => {
//       setLoading(true);
//       setListError("");
//       try {
//         const res = await getTemplates((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch, projectFilter, statusFilter);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           const items = res.data.items || [];
//           setTemplateRows(items);
//           setTotal(res.data.total || 0);

//           // Keep the shared template list (used by Copy Edit) in sync with the API.
//           setTemplates((prev) => {
//             const next = [...prev];
//             items.forEach((t) => {
//               const mapped = {
//                 id: t.template_id ?? t.id,
//                 name: t.template_name,
//                 projectId: t.project_id,
//                 status: statusLabel(t.template_status),
//                 description: t.template_description || "",
//               };
//               const idx = next.findIndex((x) => x.id === mapped.id);
//               if (idx === -1) next.push(mapped);
//               else next[idx] = { ...next[idx], ...mapped };
//             });
//             return next;
//           });
//         } else {
//           setListError(extractError(res, "Failed to load templates."));
//         }
//       } catch {
//         if (!cancelled) setListError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     loadTemplates();
//     return () => {
//       cancelled = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [page, rowsPerPage, debouncedSearch, projectFilter, statusFilter, reloadKey]);

//   useEffect(() => {
//     if (!notice) return undefined;
//     const timer = setTimeout(() => setNotice(""), 4000);
//     return () => clearTimeout(timer);
//   }, [notice]);

//   const projectNameFor = (t) => {
//     if (t.project_name) return t.project_name;
//     const match = projectOptions.find((p) => p.project_id === Number(t.project_id));
//     return match?.project_name || "—";
//   };

//   const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
//   const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
//   const end = Math.min((page - 1) * rowsPerPage + templateRows.length, total);

//   const resetForm = () => {
//     setForm(emptyForm);
//     setFormError("");
//     setEditingId(null);
//     setOriginalForm(null);
//   };

//   const handleEdit = (t) => {
//     const values = {
//       name: t.template_name || "",
//       projectId: t.project_id != null ? String(t.project_id) : "",
//       status: String(t.template_status || "draft").toLowerCase(),
//       description: t.template_description || "",
//       design: t.template_design || "",
//     };
//     setForm(values);
//     setOriginalForm(values);
//     setEditingId(t.template_id ?? t.id);
//     setFormError("");
//     setNotice("");
//     setSubTab("form");
//   };

//   const handleSave = async () => {
//     const name = form.name.trim();
//     if (!name) {
//       setFormError("Template name is required.");
//       return;
//     }
//     if (!form.projectId) {
//       setFormError("Please select a project.");
//       return;
//     }

//     setSaving(true);
//     setFormError("");
//     try {
//       if (editingId !== null) {
//         const updatePayload = {};
//         if (name !== (originalForm?.name || "").trim()) updatePayload.template_name = name;
//         if (form.projectId !== originalForm?.projectId) updatePayload.project_id = Number(form.projectId);
//         if (form.status !== originalForm?.status) updatePayload.template_status = form.status;
//         if (form.design.trim() !== (originalForm?.design || "").trim()) {
//           updatePayload.template_design = form.design.trim() || null;
//         }
//         if (form.description.trim() !== (originalForm?.description || "").trim()) {
//           updatePayload.template_description = form.description.trim() || null;
//         }

//         if (Object.keys(updatePayload).length === 0) {
//           setFormError("No changes to save.");
//           return;
//         }

//         const updateRes = await updateTemplate(editingId, updatePayload);
//         if (updateRes?.response_code === 200) {
//           setNotice(`Template "${updateRes.data?.template_name || name}" updated successfully.`);
//           resetForm();
//           setReloadKey((k) => k + 1);
//           setSubTab("list");
//         } else {
//           setFormError(extractError(updateRes, "Failed to update template."));
//         }
//         return;
//       }

//       const payload = {
//         template_name: name,
//         project_id: Number(form.projectId),
//         template_status: form.status,
//       };
//       if (form.design.trim()) payload.template_design = form.design.trim();
//       if (form.description.trim()) payload.template_description = form.description.trim();

//       const res = await createTemplate(payload);
//       if (res?.response_code === 201 || res?.response_code === 200) {
//         setNotice(`Template "${res.data?.template_name || name}" created successfully.`);
//         resetForm();
//         setSearch("");
//         setDebouncedSearch("");
//         setProjectFilter("");
//         setStatusFilter("");
//         setPage(1);
//         setReloadKey((k) => k + 1);
//         setSubTab("list");
//       } else {
//         setFormError(extractError(res, "Failed to create template."));
//       }
//     } catch {
//       setFormError("Unable to reach the server. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const openDelete = (t) => {
//     setDeleteError("");
//     setDeleteTarget(t);
//   };

//   const closeDelete = () => {
//     if (deleting) return;
//     setDeleteTarget(null);
//     setDeleteError("");
//   };

//   const handleConfirmDelete = async () => {
//     if (!deleteTarget) return;
//     const targetId = deleteTarget.template_id ?? deleteTarget.id;
//     setDeleting(true);
//     setDeleteError("");
//     try {
//       const res = await deleteTemplate(targetId);
//       const code = res?.response_code;
//       if (code === 200 || code === 204) {
//         setNotice(`Template "${deleteTarget.template_name}" deleted successfully.`);
//         setTemplates((prev) => prev.filter((x) => x.id !== targetId));
//         if (templateRows.length === 1 && page > 1) setPage((p) => p - 1);
//         setReloadKey((k) => k + 1);
//         setDeleteTarget(null);
//       } else {
//         setDeleteError(extractError(res, "Failed to delete template."));
//       }
//     } catch {
//       setDeleteError("Unable to reach the server. Please try again.");
//     } finally {
//       setDeleting(false);
//     }
//   };

//   return (
//     <div className="pt-card">
//       <SubTabs
//         tabs={[
//           { key: "list", label: "Templates List" },
//           { key: "form", label: editingId !== null ? "Update Template" : "Add New Template" },
//         ]}
//         active={subTab}
//         onChange={(k) => {
//           if (k !== "form" || editingId === null) resetForm();
//           setSubTab(k);
//         }}
//       />

//       {subTab === "list" && (
//         <div className="pt-panel">
//           {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
//           {listError && (
//             <div className="pt-alert pt-alert-error">
//               <span>{listError}</span>
//               <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
//                 Retry
//               </button>
//             </div>
//           )}

//           <SearchBox
//             label="Search for Templates"
//             placeholder="Filter by template name"
//             value={search}
//             onChange={setSearch}
//           />

//           <div className="pt-field-row">
//             <div className="pt-field">
//               <label>Project</label>
//               <select
//                 value={projectFilter}
//                 onChange={(e) => {
//                   setProjectFilter(e.target.value);
//                   setPage(1);
//                 }}
//               >
//                 <option value="">All Projects</option>
//                 {projectOptions.map((p) => (
//                   <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
//                 ))}
//               </select>
//             </div>
//             <div className="pt-field">
//               <label>Status</label>
//               <select
//                 value={statusFilter}
//                 onChange={(e) => {
//                   setStatusFilter(e.target.value);
//                   setPage(1);
//                 }}
//               >
//                 <option value="">All Statuses</option>
//                 {TEMPLATE_STATUSES.map((s) => (
//                   <option key={s} value={s}>{statusLabel(s)}</option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="pt-table-wrap">
//             <table className="pt-table">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Name</th>
//                   <th>Project</th>
//                   <th>Design</th>
//                   <th>Description</th>
//                   <th>Status</th>
//                   <th>Created At</th>
//                   <th className="pt-col-actions">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {templateRows.map((t) => (
//                   <tr key={t.template_id ?? t.id}>
//                     <td>{t.template_id ?? t.id}</td>
//                     <td className="pt-cell-strong">{t.template_name}</td>
//                     <td>{projectNameFor(t)}</td>
//                     <td className="pt-cell-truncate" title={t.template_design || ""}>{t.template_design || "—"}</td>
//                     <td className="pt-cell-truncate" title={t.template_description || ""}>{t.template_description || "—"}</td>
//                     <td><StatusBadge status={statusLabel(t.template_status)} /></td>
//                     <td>{formatDateTime(t.created_at)}</td>
//                     <td className="pt-col-actions">
//                       <button type="button" className="pt-icon-btn" title="Edit" onClick={() => handleEdit(t)}>✏️</button>
//                       <button type="button" className="pt-icon-btn" title="Delete" onClick={() => openDelete(t)}>🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//                 {loading && templateRows.length === 0 && (
//                   <tr>
//                     <td colSpan={8} className="pt-empty-row">Loading templates…</td>
//                   </tr>
//                 )}
//                 {!loading && templateRows.length === 0 && (
//                   <tr>
//                     <td colSpan={8} className="pt-empty-row">No templates found.</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
//         </div>
//       )}

//       {subTab === "form" && (
//         <div className="pt-panel">
//           <div className="pt-form-card">
//             <div className="pt-form-idbar">
//               {editingId !== null ? <>Template ID: <span>{editingId}</span></> : "New Template"}
//             </div>

//             <div className="pt-form-body">
//               {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

//               <div className="pt-field">
//                 <label>Name <span className="pt-required">*</span></label>
//                 <input type="text" placeholder="e.g. APA 7 Copyedit Style" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//               </div>

//               <div className="pt-field-row">
//                 <div className="pt-field">
//                   <label>Project <span className="pt-required">*</span></label>
//                   <select value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })}>
//                     <option value="">Select Project</option>
//                     {projectOptions.map((p) => (
//                       <option key={p.project_id} value={p.project_id}>{p.project_id} - {p.project_name}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="pt-field">
//                   <label>Status</label>
//                   <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
//                     {TEMPLATE_STATUSES.map((s) => (
//                       <option key={s} value={s}>{statusLabel(s)}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="pt-field">
//                 <label>Design</label>
//                 <input type="text" placeholder='e.g. {"headings": {"h1": "Title Case"}, "citation": "APA"}' value={form.design} onChange={(e) => setForm({ ...form, design: e.target.value })} />
//               </div>

//               <div className="pt-field">
//                 <label>Description</label>
//                 <input type="text" placeholder="e.g. House style for Biology 3e" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//               </div>
//             </div>

//             <div className="pt-form-footer">
//               <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>{saving ? "Saving…" : editingId !== null ? "Update" : "Save"}</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {deleteTarget && (
//         <div className="pt-modal-overlay" onClick={closeDelete}>
//           <div className="pt-modal" role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()}>
//             <div className="pt-modal-title">Delete Template</div>
//             <p className="pt-modal-text">
//               Are you sure you want to delete <strong>{deleteTarget.template_name}</strong>? This action cannot be undone.
//             </p>
//             {deleteError && <div className="pt-alert pt-alert-error">{deleteError}</div>}
//             <div className="pt-modal-footer">
//               <button type="button" className="pt-btn pt-btn-outline" disabled={deleting} onClick={closeDelete}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-danger" disabled={deleting} onClick={handleConfirmDelete}>{deleting ? "Deleting…" : "Delete"}</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════════
//    USERS SECTION
//    ════════════════════════════════════════════════════════════ */
// const ROLES = ["Admin", "Editor", "Copy Editor", "Reviewer", "Publisher"];

// function UsersSection({ users, setUsers }) {
//   const emptyForm = { id: null, name: "", email: "", contact: "", role: "", status: "Active" };
//   const [subTab, setSubTab] = useState("list");
//   const [form, setForm] = useState(emptyForm);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   const filtered = useMemo(() => {
//     const term = search.trim().toLowerCase();
//     if (!term) return users;
//     return users.filter(
//       (u) =>
//         u.name.toLowerCase().includes(term) ||
//         u.email.toLowerCase().includes(term) ||
//         (u.role || "").toLowerCase().includes(term)
//     );
//   }, [users, search]);

//   const { pageRows, total, totalPages, safePage, start, end } = paginateData(filtered, page, rowsPerPage);

//   const resetForm = () => setForm(emptyForm);

//   const handleSave = () => {
//     if (!form.name.trim() || !form.email.trim() || !form.role) return;
//     if (form.id == null) {
//       const newUser = {
//         id: nextId(),
//         name: form.name.trim(),
//         email: form.email.trim(),
//         contact: form.contact.trim(),
//         role: form.role,
//         status: form.status,
//         createdAt: todayStr(),
//         createdBy: currentUser(),
//       };
//       setUsers((prev) => [newUser, ...prev]);
//     } else {
//       setUsers((prev) => prev.map((u) => (u.id === form.id ? { ...u, ...form } : u)));
//     }
//     resetForm();
//     setSubTab("list");
//   };

//   const handleEdit = (u) => {
//     setForm({ id: u.id, name: u.name, email: u.email, contact: u.contact, role: u.role, status: u.status });
//     setSubTab("form");
//   };

//   const handleDelete = (id) => setUsers((prev) => prev.filter((u) => u.id !== id));

//   return (
//     <div className="pt-card">
//       <SubTabs
//         tabs={[
//           { key: "list", label: "User List" },
//           { key: "form", label: "Add Or Update User" },
//         ]}
//         active={subTab}
//         onChange={(k) => {
//           if (k === "form" && form.id == null) resetForm();
//           setSubTab(k);
//         }}
//       />

//       {subTab === "list" && (
//         <div className="pt-panel">
//           <SearchBox
//             label="Search for user"
//             placeholder="Search"
//             value={search}
//             onChange={(v) => {
//               setSearch(v);
//               setPage(1);
//             }}
//           />

//           <div className="pt-table-wrap">
//             <table className="pt-table">
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Contact</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                   <th>Created At</th>
//                   <th className="pt-col-actions">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {pageRows.map((u) => (
//                   <tr key={u.id}>
//                     <td className="pt-cell-strong">{u.name}</td>
//                     <td>{u.email}</td>
//                     <td>{u.contact || "—"}</td>
//                     <td>{u.role}</td>
//                     <td><StatusBadge status={u.status} /></td>
//                     <td>{u.createdAt}</td>
//                     <td className="pt-col-actions">
//                       <button className="pt-icon-btn" title="Edit" onClick={() => handleEdit(u)}>✏️</button>
//                       <button className="pt-icon-btn" title="Delete" onClick={() => handleDelete(u.id)}>🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//                 {pageRows.length === 0 && (
//                   <tr>
//                     <td colSpan={7} className="pt-empty-row">No users found.</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <PaginationBar page={safePage} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
//         </div>
//       )}

//       {subTab === "form" && (
//         <div className="pt-panel">
//           <div className="pt-form-card">
//             <div className="pt-form-idbar">
//               User ID: <span>{form.id ?? 0}</span>
//             </div>

//             <div className="pt-form-body">
//               <div className="pt-field">
//                 <label>Name</label>
//                 <input type="text" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//               </div>

//               <div className="pt-field-row">
//                 <div className="pt-field">
//                   <label>Email</label>
//                   <div className="pt-input-icon-wrap">
//                     <span className="pt-input-icon">✉️</span>
//                     <input type="email" placeholder="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
//                   </div>
//                 </div>
//                 <div className="pt-field">
//                   <label>Contact</label>
//                   <input type="text" placeholder="Phone number" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
//                 </div>
//               </div>

//               <div className="pt-field-row">
//                 <div className="pt-field">
//                   <label>Role</label>
//                   <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
//                     <option value="">Select Role</option>
//                     {ROLES.map((r) => (
//                       <option key={r} value={r}>{r}</option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="pt-field">
//                   <label>Status</label>
//                   <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
//                     <option value="Active">Active</option>
//                     <option value="Inactive">Inactive</option>
//                   </select>
//                 </div>
//               </div>
//             </div>

//             <div className="pt-form-footer">
//               <button type="button" className="pt-btn pt-btn-outline" onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-primary" onClick={handleSave}>Save</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════════
//    FEATURES SECTION (Features / Feature Group)
//    ════════════════════════════════════════════════════════════ */
// function FeaturesSection({ setFeatures, featureGroups }) {
//   const emptyForm = { id: null, name: "", group: "", description: "" };
//   const [subTab, setSubTab] = useState("list");
//   const [form, setForm] = useState(emptyForm);
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   const [groupFilter, setGroupFilter] = useState("");
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [featureRows, setFeatureRows] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [listError, setListError] = useState("");
//   const [reloadKey, setReloadKey] = useState(0);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search.trim());
//       setPage(1);
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [search]);

//   useEffect(() => {
//     let cancelled = false;

//     const loadFeatures = async () => {
//       setLoading(true);
//       setListError("");
//       try {
//         const res = await getFeatures((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch, groupFilter);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           setFeatureRows(res.data.items || []);
//           setTotal(res.data.total || 0);
//         } else {
//           setListError(extractError(res, "Failed to load features."));
//         }
//       } catch {
//         if (!cancelled) setListError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     loadFeatures();
//     return () => {
//       cancelled = true;
//     };
//   }, [page, rowsPerPage, debouncedSearch, groupFilter, reloadKey]);

//   const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
//   const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
//   const end = Math.min((page - 1) * rowsPerPage + featureRows.length, total);

//   const resetForm = () => setForm(emptyForm);

//   const handleSaveFeature = () => {
//     if (!form.name.trim() || !form.group) return;
//     if (form.id == null) {
//       const newFeature = {
//         id: nextId(),
//         name: form.name.trim(),
//         group: form.group,
//         description: form.description.trim(),
//         createdAt: todayStr(),
//         createdBy: currentUser(),
//       };
//       setFeatures((prev) => [newFeature, ...prev]);
//     } else {
//       setFeatures((prev) => prev.map((f) => (f.id === form.id ? { ...f, ...form } : f)));
//     }
//     resetForm();
//     setSubTab("list");
//   };

//   return (
//     <div className="pt-card">
//       <SubTabs
//         tabs={[
//           { key: "list", label: "Features List" },
//           { key: "form", label: "Add Or Update Feature" },
//         ]}
//         active={subTab}
//         onChange={(k) => {
//           if (k === "form" && form.id == null) resetForm();
//           setSubTab(k);
//         }}
//       />

//       {subTab === "list" && (
//         <div className="pt-panel">
//           {listError && (
//             <div className="pt-alert pt-alert-error">
//               <span>{listError}</span>
//               <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
//                 Retry
//               </button>
//             </div>
//           )}

//           <div className="pt-copyedit-filters">
//             <SearchBox
//               label="Search for feature"
//               placeholder="Filter by feature name"
//               value={search}
//               onChange={setSearch}
//             />
//             <div className="pt-field pt-status-filter">
//               <label>Feature Group</label>
//               <select
//                 value={groupFilter}
//                 onChange={(e) => {
//                   setGroupFilter(e.target.value);
//                   setPage(1);
//                 }}
//               >
//                 <option value="">All Groups</option>
//                 {featureGroups.map((g) => (
//                   <option key={g.feature_group_id} value={g.group_code}>{g.group_name}</option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="pt-table-wrap">
//             <table className="pt-table">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Code</th>
//                   <th>Feature Name</th>
//                   <th>Group</th>
//                   <th>Description</th>
//                   <th>Created At</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {featureRows.map((f) => (
//                   <tr key={f.feature_id}>
//                     <td>{f.feature_id}</td>
//                     <td>{f.feature_code}</td>
//                     <td className="pt-cell-strong">{f.feature_name}</td>
//                     <td>{f.group_name || "—"}</td>
//                     <td className="pt-cell-truncate" title={f.feature_description || ""}>{f.feature_description || "—"}</td>
//                     <td>{formatDateTime(f.created_at)}</td>
//                   </tr>
//                 ))}
//                 {loading && featureRows.length === 0 && (
//                   <tr>
//                     <td colSpan={6} className="pt-empty-row">Loading features…</td>
//                   </tr>
//                 )}
//                 {!loading && featureRows.length === 0 && (
//                   <tr>
//                     <td colSpan={6} className="pt-empty-row">No features found.</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
//         </div>
//       )}

//       {subTab === "form" && (
//         <div className="pt-panel">
//           <div className="pt-form-card">
//             <div className="pt-form-idbar">
//               Feature ID: <span>{form.id ?? 0}</span>
//             </div>

//             <div className="pt-form-body">
//               <div className="pt-field-row pt-field-row-3">
//                 <div className="pt-field">
//                   <label>Feature Name <span className="pt-required">*</span></label>
//                   <input type="text" placeholder="Feature name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//                 </div>

//                 <div className="pt-field">
//                   <label>Feature Group <span className="pt-required">*</span></label>
//                   <select value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })}>
//                     <option value="">Select Group</option>
//                     {featureGroups.map((g) => (
//                       <option key={g.feature_group_id} value={g.group_name}>{g.group_name}</option>
//                     ))}
//                   </select>
//                 </div>

//                 <div className="pt-field">
//                   <label>Description</label>
//                   <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//                 </div>
//               </div>
//             </div>

//             <div className="pt-form-footer">
//               <button type="button" className="pt-btn pt-btn-outline" onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-primary" onClick={handleSaveFeature}>Save</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════════
//    ABBREVIATIONS SECTION
//    ════════════════════════════════════════════════════════════ */
// function AbbreviationsSection({ abbreviations, setAbbreviations }) {
//   const emptyForm = { id: null, shortForm: "", fullForm: "", description: "" };
//   const [subTab, setSubTab] = useState("list");
//   const [form, setForm] = useState(emptyForm);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);

//   const filtered = useMemo(() => {
//     const term = search.trim().toLowerCase();
//     if (!term) return abbreviations;
//     return abbreviations.filter(
//       (a) => a.shortForm.toLowerCase().includes(term) || a.fullForm.toLowerCase().includes(term)
//     );
//   }, [abbreviations, search]);

//   const { pageRows, total, totalPages, safePage, start, end } = paginateData(filtered, page, rowsPerPage);

//   const resetForm = () => setForm(emptyForm);

//   const handleSave = () => {
//     if (!form.shortForm.trim() || !form.fullForm.trim()) return;
//     if (form.id == null) {
//       const newAbbr = {
//         id: nextId(),
//         shortForm: form.shortForm.trim(),
//         fullForm: form.fullForm.trim(),
//         description: form.description.trim(),
//         createdAt: todayStr(),
//         createdBy: currentUser(),
//       };
//       setAbbreviations((prev) => [newAbbr, ...prev]);
//     } else {
//       setAbbreviations((prev) => prev.map((a) => (a.id === form.id ? { ...a, ...form } : a)));
//     }
//     resetForm();
//     setSubTab("list");
//   };

//   const handleEdit = (a) => {
//     setForm({ id: a.id, shortForm: a.shortForm, fullForm: a.fullForm, description: a.description });
//     setSubTab("form");
//   };

//   const handleDelete = (id) => setAbbreviations((prev) => prev.filter((a) => a.id !== id));

//   return (
//     <div className="pt-card">
//       <SubTabs
//         tabs={[
//           { key: "list", label: "Abbreviations List" },
//           { key: "form", label: "Add Or Update Abbreviation" },
//         ]}
//         active={subTab}
//         onChange={(k) => {
//           if (k === "form" && form.id == null) resetForm();
//           setSubTab(k);
//         }}
//       />

//       {subTab === "list" && (
//         <div className="pt-panel">
//           <SearchBox
//             label="Search for abbreviation"
//             placeholder="Search"
//             value={search}
//             onChange={(v) => {
//               setSearch(v);
//               setPage(1);
//             }}
//           />

//           <div className="pt-table-wrap">
//             <table className="pt-table">
//               <thead>
//                 <tr>
//                   <th>Short Form</th>
//                   <th>Full Form</th>
//                   <th>Description</th>
//                   <th>Created At</th>
//                   <th>Created By</th>
//                   <th className="pt-col-actions">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {pageRows.map((a) => (
//                   <tr key={a.id}>
//                     <td className="pt-cell-strong">{a.shortForm}</td>
//                     <td>{a.fullForm}</td>
//                     <td className="pt-cell-truncate">{a.description || "—"}</td>
//                     <td>{a.createdAt}</td>
//                     <td>{a.createdBy}</td>
//                     <td className="pt-col-actions">
//                       <button className="pt-icon-btn" title="Edit" onClick={() => handleEdit(a)}>✏️</button>
//                       <button className="pt-icon-btn" title="Delete" onClick={() => handleDelete(a.id)}>🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//                 {pageRows.length === 0 && (
//                   <tr>
//                     <td colSpan={6} className="pt-empty-row">No abbreviations found.</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           <PaginationBar page={safePage} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
//         </div>
//       )}

//       {subTab === "form" && (
//         <div className="pt-panel">
//           <div className="pt-form-card">
//             <div className="pt-form-idbar">
//               Abbreviation ID: <span>{form.id ?? 0}</span>
//             </div>

//             <div className="pt-form-body">
//               <div className="pt-field-row">
//                 <div className="pt-field">
//                   <label>Short Form <span className="pt-required">*</span></label>
//                   <input type="text" placeholder="e.g. AI" value={form.shortForm} onChange={(e) => setForm({ ...form, shortForm: e.target.value })} />
//                 </div>
//                 <div className="pt-field">
//                   <label>Full Form <span className="pt-required">*</span></label>
//                   <input type="text" placeholder="e.g. Artificial Intelligence" value={form.fullForm} onChange={(e) => setForm({ ...form, fullForm: e.target.value })} />
//                 </div>
//               </div>

//               <div className="pt-field">
//                 <label>Description</label>
//                 <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//               </div>
//             </div>

//             <div className="pt-form-footer">
//               <button type="button" className="pt-btn pt-btn-outline" onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
//               <button type="button" className="pt-btn pt-btn-primary" onClick={handleSave}>Save</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════════
//    FEATURE GROUPS — shared loader + two separate screens
//    ════════════════════════════════════════════════════════════ */
// function useFeatureGroups() {
//   const [featureGroups, setFeatureGroups] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [reloadKey, setReloadKey] = useState(0);

//   useEffect(() => {
//     let cancelled = false;

//     const loadFeatureGroups = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const res = await getFeatureGroups(0, 500);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           setFeatureGroups(res.data.items || []);
//         } else {
//           setError(extractError(res, "Failed to load feature groups."));
//         }
//       } catch {
//         if (!cancelled) setError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     loadFeatureGroups();
//     return () => {
//       cancelled = true;
//     };
//   }, [reloadKey]);

//   return { featureGroups, loading, error, reload: () => setReloadKey((k) => k + 1) };
// }

// function FeatureGroupsPanel({ featureGroups, loading, error, onRetry, onEdit, selectedId, setSelectedId, notice }) {
//   const [groupDetail, setGroupDetail] = useState(null);
//   const [groupFeatures, setGroupFeatures] = useState([]);
//   const [detailLoading, setDetailLoading] = useState(false);
//   const [detailError, setDetailError] = useState("");
//   const [detailReloadKey, setDetailReloadKey] = useState(0);

//   useEffect(() => {
//     if (!selectedId) {
//       setGroupDetail(null);
//       setGroupFeatures([]);
//       setDetailError("");
//       return undefined;
//     }

//     let cancelled = false;

//     const loadGroupDetail = async () => {
//       setDetailLoading(true);
//       setDetailError("");
//       try {
//         const groupRes = await getFeatureGroupById(selectedId);
//         if (cancelled) return;
//         if (groupRes?.response_code !== 200 || !groupRes.data) {
//           setGroupDetail(null);
//           setGroupFeatures([]);
//           setDetailError(extractError(groupRes, "Failed to load feature group."));
//           return;
//         }
//         setGroupDetail(groupRes.data);

//         const featuresRes = await getFeatures(0, 500, "", groupRes.data.group_code);
//         if (cancelled) return;
//         if (featuresRes?.response_code === 200 && featuresRes.data) {
//           setGroupFeatures(featuresRes.data.items || []);
//         } else {
//           setGroupFeatures([]);
//           setDetailError(extractError(featuresRes, "Failed to load features."));
//         }
//       } catch {
//         if (!cancelled) setDetailError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setDetailLoading(false);
//       }
//     };

//     loadGroupDetail();
//     return () => {
//       cancelled = true;
//     };
//   }, [selectedId, detailReloadKey]);

//   return (
//     <div className="pt-panel">
//       {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
//       {error && (
//         <div className="pt-alert pt-alert-error">
//           <span>{error}</span>
//           <button type="button" className="pt-alert-action" onClick={onRetry}>
//             Retry
//           </button>
//         </div>
//       )}

//       <div className="pt-form-card">
//         <div className="pt-form-body">
//           <div className="pt-group-row">
//             <div className="pt-field">
//               <label>Feature Group</label>
//               <select value={selectedId} disabled={loading} onChange={(e) => setSelectedId(e.target.value)}>
//                 <option value="">{loading ? "Loading feature groups…" : "Select Feature Group"}</option>
//                 {featureGroups.map((g) => (
//                   <option key={g.feature_group_id} value={g.feature_group_id}>
//                     {g.group_code} - {g.group_name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="pt-field">
//               <label>Description</label>
//               <input type="text" value={groupDetail?.group_description || ""} readOnly />
//             </div>

//             <div className="pt-field pt-group-actions">
//               <label>Actions</label>
//               <div className="pt-group-actions-btns">
//                 <button
//                   type="button"
//                   className="pt-icon-btn"
//                   title="Edit"
//                   disabled={!groupDetail}
//                   onClick={() => onEdit(groupDetail)}
//                 >
//                   ✏️
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {selectedId && detailError && (
//         <div className="pt-alert pt-alert-error">
//           <span>{detailError}</span>
//           <button type="button" className="pt-alert-action" onClick={() => setDetailReloadKey((k) => k + 1)}>
//             Retry
//           </button>
//         </div>
//       )}

//       {selectedId && <h3 className="pt-group-features-title">Features</h3>}

//       {selectedId && (
//         <div className="pt-table-wrap">
//           <table className="pt-table">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Code</th>
//                 <th>Feature Name</th>
//                 <th>Description</th>
//               </tr>
//             </thead>
//             <tbody>
//               {groupFeatures.map((f) => (
//                 <tr key={f.feature_id}>
//                   <td>{f.feature_id}</td>
//                   <td>{f.feature_code}</td>
//                   <td className="pt-cell-strong">{f.feature_name}</td>
//                   <td className="pt-cell-truncate" title={f.feature_description || ""}>{f.feature_description || "—"}</td>
//                 </tr>
//               ))}
//               {detailLoading && groupFeatures.length === 0 && (
//                 <tr>
//                   <td colSpan={4} className="pt-empty-row">Loading features…</td>
//                 </tr>
//               )}
//               {!detailLoading && !detailError && groupFeatures.length === 0 && (
//                 <tr>
//                   <td colSpan={4} className="pt-empty-row">No features found in this group.</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

// function FeatureGroupForm({ group, onClose, onSaved }) {
//   const isEdit = !!group;
//   const [form, setForm] = useState({
//     id: group?.feature_group_id ?? null,
//     name: group?.group_name || "",
//     code: group?.group_code ?? "",
//     description: group?.group_description || "",
//   });
//   const [saving, setSaving] = useState(false);
//   const [formError, setFormError] = useState("");

//   const handleSave = async () => {
//     if (!isEdit) {
//       onClose();
//       return;
//     }

//     const name = form.name.trim();
//     const description = form.description.trim();

//     if (!name) {
//       setFormError("Group name is required.");
//       return;
//     }

//     const updatePayload = {};
//     if (name !== (group.group_name || "").trim()) updatePayload.group_name = name;
//     if (description !== (group.group_description || "").trim()) updatePayload.group_description = description;

//     if (Object.keys(updatePayload).length === 0) {
//       setFormError("No changes to save.");
//       return;
//     }

//     setSaving(true);
//     setFormError("");
//     try {
//       const res = await updateFeatureGroup(group.feature_group_id, {
//         ...updatePayload,
//         updated_by: Number(sessionStorage.getItem("token")) || 0,
//       });
//       if (res?.response_code === 200) {
//         onSaved(`Feature group "${res.data?.group_name || name}" updated successfully.`);
//       } else {
//         setFormError(extractError(res, "Failed to update feature group."));
//       }
//     } catch {
//       setFormError("Unable to reach the server. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div className="pt-panel">
//       <div className="pt-form-card">
//         <div className="pt-form-idbar">
//           Feature Group ID: <span>{form.id ?? 0}</span>
//         </div>

//         <div className="pt-form-body">
//           {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

//           <div className="pt-field-row">
//             <div className="pt-field">
//               <label>Group Name <span className="pt-required">*</span></label>
//               <input
//                 type="text"
//                 placeholder="Group name"
//                 value={form.name}
//                 onChange={(e) => setForm({ ...form, name: e.target.value })}
//               />
//             </div>
//             <div className="pt-field">
//               <label>Group Code <span className="pt-required">*</span></label>
//               <input
//                 type="text"
//                 placeholder="e.g. 2000"
//                 className={isEdit ? "pt-input-readonly" : ""}
//                 value={form.code}
//                 readOnly={isEdit}
//                 onChange={(e) => setForm({ ...form, code: e.target.value })}
//               />
//             </div>
//           </div>

//           <div className="pt-field">
//             <label>Description</label>
//             <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//           </div>
//         </div>

//         <div className="pt-form-footer">
//           <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={onClose}>Cancel</button>
//           <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>
//             {saving ? "Saving…" : isEdit ? "Update" : "Save"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function FeatureGroupScreen() {
//   const { featureGroups, loading, error, reload } = useFeatureGroups();
//   const [subTab, setSubTab] = useState("list");
//   const [editGroup, setEditGroup] = useState(null);
//   const [selectedId, setSelectedId] = useState("");
//   const [notice, setNotice] = useState("");

//   return (
//     <div className="pt-card">
//       <SubTabs
//         tabs={[
//           { key: "list", label: "Feature Group" },
//           { key: "form", label: editGroup ? "Update Feature Group" : "Add New Feature Group" },
//         ]}
//         active={subTab}
//         onChange={(k) => {
//           if (k === "form") setEditGroup(null);
//           setNotice("");
//           setSubTab(k);
//         }}
//       />

//       {subTab === "list" && (
//         <FeatureGroupsPanel
//           featureGroups={featureGroups}
//           loading={loading}
//           error={error}
//           onRetry={reload}
//           selectedId={selectedId}
//           setSelectedId={setSelectedId}
//           notice={notice}
//           onEdit={(group) => {
//             setNotice("");
//             setEditGroup(group);
//             setSubTab("form");
//           }}
//         />
//       )}

//       {subTab === "form" && (
//         <FeatureGroupForm
//           key={editGroup?.feature_group_id ?? "new"}
//           group={editGroup}
//           onClose={() => {
//             setEditGroup(null);
//             setSubTab("list");
//           }}
//           onSaved={(message) => {
//             setNotice(message);
//             setEditGroup(null);
//             reload();
//             setSubTab("list");
//           }}
//         />
//       )}
//     </div>
//   );
// }

// const MAPPING_STORAGE_KEY = "orion_template_feature_mapping";

// const readSavedMappings = () => {
//   try {
//     const raw = localStorage.getItem(MAPPING_STORAGE_KEY);
//     const parsed = raw ? JSON.parse(raw) : {};
//     return parsed && typeof parsed === "object" ? parsed : {};
//   } catch {
//     return {};
//   }
// };

// const writeSavedMappings = (data) => {
//   try {
//     localStorage.setItem(MAPPING_STORAGE_KEY, JSON.stringify(data));
//     return true;
//   } catch {
//     return false;
//   }
// };

// function TemplateFeatureMappingScreen() {
//   const { featureGroups: masterGroups, loading: groupsLoading, error: groupsError, reload: reloadGroups } = useFeatureGroups();
//   const [templates, setTemplates] = useState([]);
//   const [templatesLoading, setTemplatesLoading] = useState(false);
//   const [templatesError, setTemplatesError] = useState("");
//   const [templatesReloadKey, setTemplatesReloadKey] = useState(0);
//   const [selectedTemplateId, setSelectedTemplateId] = useState("");
//   const [mappedGroups, setMappedGroups] = useState([]);
//   const [mappedSelected, setMappedSelected] = useState([]);
//   const [masterSelected, setMasterSelected] = useState([]);
//   const [groupFeatureData, setGroupFeatureData] = useState({});
//   const [groupFeaturesReloadKey, setGroupFeaturesReloadKey] = useState(0);
//   const [notice, setNotice] = useState("");
//   const [saveError, setSaveError] = useState("");
//   const requestedKeysRef = useRef(new Set());

//   useEffect(() => {
//     let cancelled = false;

//     const loadTemplates = async () => {
//       setTemplatesLoading(true);
//       setTemplatesError("");
//       try {
//         const res = await getTemplates(0, 500);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           setTemplates(res.data.items || []);
//         } else {
//           setTemplatesError(extractError(res, "Failed to load templates."));
//         }
//       } catch {
//         if (!cancelled) setTemplatesError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setTemplatesLoading(false);
//       }
//     };

//     loadTemplates();
//     return () => {
//       cancelled = true;
//     };
//   }, [templatesReloadKey]);

//   const getGroupKey = (groupCode) => `${selectedTemplateId || "none"}:${groupCode}`;

//   useEffect(() => {
//     const loadGroupFeatures = async (key, groupCode) => {
//       setGroupFeatureData((prev) => ({ ...prev, [key]: { loading: true, error: "", features: [] } }));
//       try {
//         const res = await getGroupFeaturesForTemplate(groupCode, selectedTemplateId);
//         if (res?.response_code === 200 && res.data) {
//           const savedStatuses = readSavedMappings()[selectedTemplateId]?.features?.[groupCode] || {};
//           const features = (res.data.features || []).map((f) =>
//             savedStatuses[f.feature_id] !== undefined ? { ...f, status: savedStatuses[f.feature_id] } : f
//           );
//           setGroupFeatureData((prev) => ({
//             ...prev,
//             [key]: { loading: false, error: "", features },
//           }));
//         } else {
//           setGroupFeatureData((prev) => ({
//             ...prev,
//             [key]: { loading: false, error: extractError(res, "Failed to load features."), features: [] },
//           }));
//         }
//       } catch {
//         setGroupFeatureData((prev) => ({
//           ...prev,
//           [key]: { loading: false, error: "Unable to reach the server. Please try again.", features: [] },
//         }));
//       }
//     };

//     mappedGroups.forEach((g) => {
//       if (!mappedSelected.includes(g.feature_group_id)) return;
//       const key = `${selectedTemplateId || "none"}:${g.group_code}`;
//       if (requestedKeysRef.current.has(key)) return;
//       requestedKeysRef.current.add(key);
//       loadGroupFeatures(key, g.group_code);
//     });
//   }, [mappedGroups, mappedSelected, selectedTemplateId, groupFeaturesReloadKey]);

//   const handleTemplateChange = (value) => {
//     requestedKeysRef.current = new Set();
//     setGroupFeatureData({});
//     setMasterSelected([]);
//     setNotice("");
//     setSaveError("");
//     setSelectedTemplateId(value);
//     const saved = value ? readSavedMappings()[value] : null;
//     setMappedGroups(saved?.groups || []);
//     setMappedSelected(saved?.selectedIds || []);
//   };

//   const handleSaveMapping = () => {
//     if (!selectedTemplateId) return;
//     const all = readSavedMappings();
//     const previous = all[selectedTemplateId]?.features || {};
//     const features = {};
//     mappedGroups.forEach((g) => {
//       const entry = groupFeatureData[getGroupKey(g.group_code)];
//       if (entry && !entry.loading && !entry.error) {
//         features[g.group_code] = Object.fromEntries(entry.features.map((f) => [f.feature_id, f.status]));
//       } else if (previous[g.group_code]) {
//         features[g.group_code] = previous[g.group_code];
//       }
//     });
//     all[selectedTemplateId] = { groups: mappedGroups, selectedIds: mappedSelected, features };
//     if (writeSavedMappings(all)) {
//       setSaveError("");
//       setNotice("Template feature mapping saved successfully.");
//     } else {
//       setNotice("");
//       setSaveError("Unable to save the mapping in this browser.");
//     }
//   };

//   const retryGroupFeatures = (groupCode) => {
//     requestedKeysRef.current.delete(getGroupKey(groupCode));
//     setGroupFeaturesReloadKey((k) => k + 1);
//   };

//   const toggleFeatureStatus = (groupCode, featureId) => {
//     const key = getGroupKey(groupCode);
//     setGroupFeatureData((prev) => {
//       const entry = prev[key];
//       if (!entry) return prev;
//       return {
//         ...prev,
//         [key]: {
//           ...entry,
//           features: entry.features.map((f) =>
//             f.feature_id === featureId ? { ...f, status: f.status === 1 ? 0 : 1 } : f
//           ),
//         },
//       };
//     });
//   };

//   const selectedGroups = mappedGroups.filter((g) => mappedSelected.includes(g.feature_group_id));

//   const mappedIds = new Set(mappedGroups.map((g) => g.feature_group_id));
//   const availableGroups = masterGroups.filter((g) => !mappedIds.has(g.feature_group_id));

//   const toggleSelection = (id, setSelected) => {
//     setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
//   };

//   const handleItemKeyDown = (e, id, setSelected) => {
//     if (e.key === "Enter" || e.key === " ") {
//       e.preventDefault();
//       toggleSelection(id, setSelected);
//     }
//   };

//   const moveSelectedToMapped = () => {
//     const moving = availableGroups.filter((g) => masterSelected.includes(g.feature_group_id));
//     if (moving.length === 0) return;
//     setMappedGroups((prev) => [...prev, ...moving]);
//     setMasterSelected([]);
//   };

//   const moveAllToMapped = () => {
//     if (availableGroups.length === 0) return;
//     setMappedGroups((prev) => [...prev, ...availableGroups]);
//     setMasterSelected([]);
//   };

//   const moveSelectedToMaster = () => {
//     if (mappedSelected.length === 0) return;
//     setMappedGroups((prev) => prev.filter((g) => !mappedSelected.includes(g.feature_group_id)));
//     setMappedSelected([]);
//   };

//   const moveAllToMaster = () => {
//     if (mappedGroups.length === 0) return;
//     setMappedGroups([]);
//     setMappedSelected([]);
//   };

//   const renderGroupItems = (groups, selected, setSelected, emptyText) => {
//     if (groups.length === 0) {
//       return <li className="pt-map-empty">{emptyText}</li>;
//     }
//     return groups.map((g) => {
//       const isSelected = selected.includes(g.feature_group_id);
//       return (
//         <li
//           key={g.feature_group_id}
//           role="option"
//           aria-selected={isSelected}
//           tabIndex={0}
//           className={isSelected ? "pt-map-item-selected" : ""}
//           onClick={() => toggleSelection(g.feature_group_id, setSelected)}
//           onKeyDown={(e) => handleItemKeyDown(e, g.feature_group_id, setSelected)}
//         >
//           {g.group_name}
//         </li>
//       );
//     });
//   };

//   return (
//     <div className="pt-card">
//       <div className="pt-panel">
//         {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
//         {saveError && <div className="pt-alert pt-alert-error">{saveError}</div>}
//         {templatesError && (
//           <div className="pt-alert pt-alert-error">
//             <span>{templatesError}</span>
//             <button type="button" className="pt-alert-action" onClick={() => setTemplatesReloadKey((k) => k + 1)}>
//               Retry
//             </button>
//           </div>
//         )}
//         {groupsError && (
//           <div className="pt-alert pt-alert-error">
//             <span>{groupsError}</span>
//             <button type="button" className="pt-alert-action" onClick={reloadGroups}>
//               Retry
//             </button>
//           </div>
//         )}

//         <div className="pt-form-card">
//           <div className="pt-form-body">
//             <div className="pt-field pt-map-template">
//               <label>Template</label>
//               <select
//                 value={selectedTemplateId}
//                 disabled={templatesLoading}
//                 onChange={(e) => handleTemplateChange(e.target.value)}
//               >
//                 <option value="">{templatesLoading ? "Loading templates…" : "Select Template"}</option>
//                 {templates.map((t) => {
//                   const id = t.template_id ?? t.id;
//                   return (
//                     <option key={id} value={id}>
//                       {t.template_name}
//                     </option>
//                   );
//                 })}
//               </select>
//             </div>

//             <div className="pt-map-lists">
//               <div className="pt-field">
//                 <label>Feature Group</label>
//                 <ul className="pt-map-list" role="listbox" aria-multiselectable="true" aria-label="Feature Group">
//                   {renderGroupItems(mappedGroups, mappedSelected, setMappedSelected, "No feature groups added.")}
//                 </ul>
//               </div>

//               <div className="pt-map-actions">
//                 <button
//                   type="button"
//                   className="pt-map-btn"
//                   title="Move selected to Master Feature Group"
//                   aria-label="Move selected to Master Feature Group"
//                   disabled={mappedSelected.length === 0}
//                   onClick={moveSelectedToMaster}
//                 >
//                   ›
//                 </button>
//                 <button
//                   type="button"
//                   className="pt-map-btn"
//                   title="Move all to Master Feature Group"
//                   aria-label="Move all to Master Feature Group"
//                   disabled={mappedGroups.length === 0}
//                   onClick={moveAllToMaster}
//                 >
//                   »
//                 </button>
//                 <button
//                   type="button"
//                   className="pt-map-btn"
//                   title="Move selected to Feature Group"
//                   aria-label="Move selected to Feature Group"
//                   disabled={masterSelected.length === 0}
//                   onClick={moveSelectedToMapped}
//                 >
//                   ‹
//                 </button>
//                 <button
//                   type="button"
//                   className="pt-map-btn"
//                   title="Move all to Feature Group"
//                   aria-label="Move all to Feature Group"
//                   disabled={availableGroups.length === 0}
//                   onClick={moveAllToMapped}
//                 >
//                   «
//                 </button>
//               </div>

//               <div className="pt-field">
//                 <label>Master Feature Group</label>
//                 <ul className="pt-map-list" role="listbox" aria-multiselectable="true" aria-label="Master Feature Group">
//                   {groupsLoading && availableGroups.length === 0
//                     ? <li className="pt-map-empty">Loading feature groups…</li>
//                     : renderGroupItems(availableGroups, masterSelected, setMasterSelected, "No feature groups available.")}
//                 </ul>
//               </div>
//             </div>
//           </div>

//           <div className="pt-form-footer">
//             <button
//               type="button"
//               className="pt-btn pt-btn-primary"
//               disabled={!selectedTemplateId}
//               title={!selectedTemplateId ? "Select a template first" : "Save"}
//               onClick={handleSaveMapping}
//             >
//               Save
//             </button>
//           </div>
//         </div>

//         <h3 className="pt-group-features-title">Features</h3>

//         {selectedGroups.length === 0 && (
//           <div className="pt-table-wrap">
//             <table className="pt-table">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Code</th>
//                   <th>Feature Name</th>
//                   <th>Status</th>
//                   <th>Active</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td colSpan={5} className="pt-empty-row">Select a feature group to view its features.</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         )}

//         {selectedGroups.map((g) => {
//           const entry = groupFeatureData[getGroupKey(g.group_code)];
//           const features = entry?.features || [];
//           const isLoading = !entry || entry.loading;
//           return (
//             <div key={g.feature_group_id} className="pt-group-features-block">
//               <h3 className="pt-group-features-title">
//                 {g.group_code} - {g.group_name}
//               </h3>

//               {entry?.error && (
//                 <div className="pt-alert pt-alert-error">
//                   <span>{entry.error}</span>
//                   <button type="button" className="pt-alert-action" onClick={() => retryGroupFeatures(g.group_code)}>
//                     Retry
//                   </button>
//                 </div>
//               )}

//               <div className="pt-table-wrap">
//                 <table className="pt-table">
//                   <thead>
//                     <tr>
//                       <th>ID</th>
//                       <th>Code</th>
//                       <th>Feature Name</th>
//                       <th>Status</th>
//                       <th>Active</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {features.map((f) => {
//                       const isOn = f.status === 1;
//                       return (
//                         <tr key={f.feature_id}>
//                           <td>{f.feature_id}</td>
//                           <td>{f.feature_code}</td>
//                           <td className="pt-cell-strong">{f.feature_name}</td>
//                           <td>
//                             <span className={`pt-badge ${isOn ? "pt-badge-active" : "pt-badge-inactive"}`}>
//                               {isOn ? "Active" : "Inactive"}
//                             </span>
//                           </td>
//                           <td>
//                             <button
//                               type="button"
//                               role="switch"
//                               aria-checked={isOn}
//                               aria-label={`${f.feature_name} ${isOn ? "active" : "inactive"}`}
//                               className={`pt-switch${isOn ? " on" : ""}`}
//                               onClick={() => toggleFeatureStatus(g.group_code, f.feature_id)}
//                             />
//                           </td>
//                         </tr>
//                       );
//                     })}
//                     {isLoading && features.length === 0 && (
//                       <tr>
//                         <td colSpan={5} className="pt-empty-row">Loading features…</td>
//                       </tr>
//                     )}
//                     {!isLoading && !entry?.error && features.length === 0 && (
//                       <tr>
//                         <td colSpan={5} className="pt-empty-row">No features found in this group.</td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// function FeaturesScreen({ setFeatures }) {
//   const { featureGroups } = useFeatureGroups();

//   return <FeaturesSection setFeatures={setFeatures} featureGroups={featureGroups} />;
// }

// /* ════════════════════════════════════════════════════════════
//    COPY EDITOR SECTION
//    ════════════════════════════════════════════════════════════ */
// function CopyEditorSection({ files, setFiles, projects, templates, setProjects, setTemplates }) {
//   const [selectedProject, setSelectedProject] = useState("");
//   const [selectedTemplate, setSelectedTemplate] = useState("");
//   const [projectOptions, setProjectOptions] = useState([]);
//   const [templateOptions, setTemplateOptions] = useState([]);
//   const [projectsLoading, setProjectsLoading] = useState(false);
//   const [templatesLoading, setTemplatesLoading] = useState(false);
//   const [projectsError, setProjectsError] = useState("");
//   const [templatesError, setTemplatesError] = useState("");
//   const [projectsReloadKey, setProjectsReloadKey] = useState(0);
//   const [templatesReloadKey, setTemplatesReloadKey] = useState(0);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const fileInputRef = useRef(null);

//   const projectName = (id) => projects.find((p) => p.id === Number(id))?.name || "—";
//   const templateName = (id) => templates.find((t) => t.id === Number(id))?.name || "—";

//   useEffect(() => {
//     let cancelled = false;

//     const loadProjects = async () => {
//       setProjectsLoading(true);
//       setProjectsError("");
//       try {
//         const res = await getProjects(0, 500);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           const items = res.data.items || [];
//           setProjectOptions(items);

//           // Keep the shared project list in sync so file rows can show project names.
//           setProjects((prev) => {
//             const next = [...prev];
//             items.forEach((p) => {
//               const mapped = {
//                 id: p.project_id,
//                 name: p.project_name,
//                 customerId: p.customer_id,
//                 projectManager: p.project_manager || "",
//                 description: p.project_description || "",
//                 createdAt: formatDateTime(p.created_at),
//                 createdBy: p.created_by,
//               };
//               const idx = next.findIndex((x) => x.id === mapped.id);
//               if (idx === -1) next.push(mapped);
//               else next[idx] = { ...next[idx], ...mapped };
//             });
//             return next;
//           });
//         } else {
//           setProjectsError(extractError(res, "Failed to load projects."));
//         }
//       } catch {
//         if (!cancelled) setProjectsError("Unable to reach the server. Please try again.");
//       } finally {
//         if (!cancelled) setProjectsLoading(false);
//       }
//     };

//     loadProjects();
//     return () => {
//       cancelled = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [projectsReloadKey]);

//   useEffect(() => {
//     if (!selectedProject) {
//       setTemplateOptions([]);
//       setTemplatesError("");
//       setTemplatesLoading(false);
//       return undefined;
//     }

//     let cancelled = false;

//     const loadTemplates = async () => {
//       setTemplatesLoading(true);
//       setTemplatesError("");
//       try {
//         const res = await getTemplates(0, 500, "", selectedProject);
//         if (cancelled) return;
//         if (res?.response_code === 200 && res.data) {
//           const items = res.data.items || [];
//           setTemplateOptions(items);

//           // Keep the shared template list in sync so file rows can show template names.
//           setTemplates((prev) => {
//             const next = [...prev];
//             items.forEach((t) => {
//               const mapped = {
//                 id: t.template_id ?? t.id,
//                 name: t.template_name,
//                 projectId: t.project_id,
//                 status: statusLabel(t.template_status),
//                 description: t.template_description || "",
//               };
//               const idx = next.findIndex((x) => x.id === mapped.id);
//               if (idx === -1) next.push(mapped);
//               else next[idx] = { ...next[idx], ...mapped };
//             });
//             return next;
//           });
//         } else {
//           setTemplateOptions([]);
//           setTemplatesError(extractError(res, "Failed to load templates."));
//         }
//       } catch {
//         if (!cancelled) {
//           setTemplateOptions([]);
//           setTemplatesError("Unable to reach the server. Please try again.");
//         }
//       } finally {
//         if (!cancelled) setTemplatesLoading(false);
//       }
//     };

//     loadTemplates();
//     return () => {
//       cancelled = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [selectedProject, templatesReloadKey]);

//   const filtered = useMemo(() => {
//     const term = search.trim().toLowerCase();
//     return files.filter((f) => {
//       const matchesTerm = !term || f.fileName.toLowerCase().includes(term);
//       const matchesStatus = !statusFilter || f.status === statusFilter;
//       return matchesTerm && matchesStatus;
//     });
//   }, [files, search, statusFilter]);

//   const { pageRows, total, totalPages, safePage, start, end } = paginateData(filtered, page, rowsPerPage);

//   const canUpload = !!selectedProject && !!selectedTemplate;

//   const handleUpload = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const newFile = {
//       id: nextId(),
//       fileName: file.name,
//       projectId: selectedProject ? Number(selectedProject) : null,
//       templateId: selectedTemplate ? Number(selectedTemplate) : null,
//       date: todayStr(),
//       uploadedBy: currentUser(),
//       status: "Pending",
//       copyEditor: "Unassigned",
//     };
//     setFiles((prev) => [newFile, ...prev]);
//     e.target.value = "";
//   };

//   const handleDelete = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

//   return (
//     <div className="pt-card">
//       <div className="pt-panel">
//         {projectsError && (
//           <div className="pt-alert pt-alert-error">
//             <span>{projectsError}</span>
//             <button type="button" className="pt-alert-action" onClick={() => setProjectsReloadKey((k) => k + 1)}>
//               Retry
//             </button>
//           </div>
//         )}
//         {templatesError && (
//           <div className="pt-alert pt-alert-error">
//             <span>{templatesError}</span>
//             <button type="button" className="pt-alert-action" onClick={() => setTemplatesReloadKey((k) => k + 1)}>
//               Retry
//             </button>
//           </div>
//         )}

//         <div className="pt-copyedit-toolbar">
//           <div className="pt-field pt-inline-field">
//             <label>Project</label>
//             <select
//               value={selectedProject}
//               disabled={projectsLoading}
//               onChange={(e) => {
//                 setSelectedProject(e.target.value);
//                 setSelectedTemplate("");
//               }}
//             >
//               <option value="">{projectsLoading ? "Loading projects…" : "Select Project"}</option>
//               {projectOptions.map((p) => (
//                 <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
//               ))}
//             </select>
//           </div>
//           <div className="pt-field pt-inline-field">
//             <label>Template</label>
//             <select
//               value={selectedTemplate}
//               disabled={!selectedProject || templatesLoading}
//               onChange={(e) => setSelectedTemplate(e.target.value)}
//             >
//               <option value="">{templatesLoading ? "Loading templates…" : "Select Template"}</option>
//               {templateOptions.map((t) => {
//                 const id = t.template_id ?? t.id;
//                 return <option key={id} value={id}>{t.template_name}</option>;
//               })}
//             </select>
//           </div>
//           <input ref={fileInputRef} type="file" hidden onChange={handleUpload} />
//           <button
//             type="button"
//             className="pt-btn pt-btn-primary"
//             disabled={!canUpload}
//             title={canUpload ? "Browse a file from your computer" : "Select a project and template first"}
//             onClick={() => fileInputRef.current?.click()}
//           >
//             Upload File
//           </button>
//         </div>

//         <div className="pt-copyedit-filters">
//           <SearchBox
//             label="Search for file"
//             placeholder="Search"
//             value={search}
//             onChange={(v) => {
//               setSearch(v);
//               setPage(1);
//             }}
//           />
//           <div className="pt-field pt-status-filter">
//             <label>Status</label>
//             <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
//               <option value="">Filter by status</option>
//               <option value="Pending">Pending</option>
//               <option value="In Progress">In Progress</option>
//               <option value="Completed">Completed</option>
//               <option value="Rejected">Rejected</option>
//             </select>
//           </div>
//         </div>

//         <div className="pt-table-wrap">
//           <table className="pt-table">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>File</th>
//                 <th>Project/Template</th>
//                 <th>Date</th>
//                 <th>Uploaded By</th>
//                 <th>Status</th>
//                 <th>Copy Editor</th>
//                 <th className="pt-col-actions">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {pageRows.map((f) => (
//                 <tr key={f.id}>
//                   <td>{f.id}</td>
//                   <td className="pt-cell-link">{f.fileName}</td>
//                   <td>{projectName(f.projectId)} / {templateName(f.templateId)}</td>
//                   <td>{f.date}</td>
//                   <td>{f.uploadedBy}</td>
//                   <td><StatusBadge status={f.status} /></td>
//                   <td>{f.copyEditor}</td>
//                   <td className="pt-col-actions">
//                     <button className="pt-icon-btn" title="Delete" onClick={() => handleDelete(f.id)}>🗑️</button>
//                   </td>
//                 </tr>
//               ))}
//               {pageRows.length === 0 && (
//                 <tr>
//                   <td colSpan={8} className="pt-empty-row">No files found.</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         <PaginationBar page={safePage} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
//       </div>
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════════
//    SEED DATA
//    ════════════════════════════════════════════════════════════ */
// const seedProjects = [
//   { id: 101, name: "AI in Publishing", customerId: 1, projectManager: "John Doe", description: "Flagship AI publishing guide", createdAt: "03 Jul 2026", createdBy: "admin@orion.com" },
//   { id: 102, name: "Cloud Essentials", customerId: 2, projectManager: "Jane Smith", description: "Cloud computing course material", createdAt: "29 Jun 2026", createdBy: "admin@orion.com" },
// ];

// const seedUsers = [
//   { id: 401, name: "Sara Lee", email: "sara.lee@orion.com", contact: "9812345670", role: "Copy Editor", status: "Active", createdAt: "01 Jul 2026", createdBy: "admin@orion.com" },
//   { id: 402, name: "Mike Johnson", email: "mike.johnson@orion.com", contact: "9812345671", role: "Editor", status: "Active", createdAt: "28 Jun 2026", createdBy: "admin@orion.com" },
// ];

// const seedFeatures = [
//   { id: 601, name: "Alt Text Validation", group: "Accessibility", description: "Checks for missing alt text on images", status: "Active", createdAt: "02 Jul 2026", createdBy: "admin@orion.com" },
//   { id: 602, name: "Heading Structure Check", group: "Formatting", description: "Validates heading hierarchy", status: "Active", createdAt: "01 Jul 2026", createdBy: "admin@orion.com" },
// ];

// const seedAbbreviations = [
//   { id: 701, shortForm: "AI", fullForm: "Artificial Intelligence", description: "Used across technical content", createdAt: "30 Jun 2026", createdBy: "admin@orion.com" },
//   { id: 702, shortForm: "EPUB", fullForm: "Electronic Publication", description: "Standard eBook format", createdAt: "29 Jun 2026", createdBy: "admin@orion.com" },
// ];

// const seedFiles = [
//   { id: 801, fileName: "chapter-01-draft.docx", projectId: 101, templateId: 201, date: "05 Jul 2026", uploadedBy: "admin@orion.com", status: "In Progress", copyEditor: "Sara Lee" },
// ];

// /* ════════════════════════════════════════════════════════════
//    MAIN EDITOR+ PAGE
//    ════════════════════════════════════════════════════════════ */
// const EDITOR_PAGES = [
//   {
//     key: "customers",
//     label: "Customer",
//     Icon: IconCustomers,
//     title: "Customers",
//     subtitle: "Create and browse the customer accounts that your projects belong to.",
//   },
//   {
//     key: "projects",
//     label: "Project",
//     Icon: IconProjects,
//     title: "Projects",
//     subtitle: "Manage active engagements and link them to customers.",
//   },
//   {
//     key: "templates",
//     label: "Template",
//     Icon: IconTemplates,
//     title: "Templates",
//     subtitle: "Manage template layouts and their designs.",
//   },
//   {
//     key: "feature",
//     label: "Feature",
//     Icon: IconFeatureGroup,
//     children: [
//       {
//         key: "featuregroups",
//         label: "Feature Group",
//         title: "Feature Group",
//         subtitle: "Manage feature groups.",
//       },
//       {
//         key: "features",
//         label: "Features",
//         title: "Features",
//         subtitle: "Manage features.",
//       },
//       {
//         key: "templatefeaturemapping",
//         label: "Template Feature Mapping",
//         title: "Template Feature Mapping",
//         subtitle: "Map features to templates.",
//       },
//     ],
//   },
//   {
//     key: "abbreviations",
//     label: "Abbreviations",
//     Icon: IconAbbreviations,
//     title: "Abbreviations",
//     subtitle: "Manage abbreviations.",
//   },
//   {
//     key: "users",
//     label: "User",
//     Icon: IconUsers,
//     title: "Users",
//     subtitle: "Manage team members and their roles for content editing.",
//   },
//   {
//     key: "copyedit",
//     label: "Copy Edit",
//     Icon: IconCopyEdit,
//     title: "Copy Edit",
//     subtitle: "Upload files against a project and template and track them through review.",
//   },
// ];

// export default function Editor() {
//   const navigate = useNavigate();
//   const userIsAdmin = isAdmin();
//   const [activeTab, setActiveTab] = useState(userIsAdmin ? "customers" : "copyedit");
//   const [expandedGroups, setExpandedGroups] = useState({});

//   const [projects, setProjects] = useState(seedProjects);
//   const [templates, setTemplates] = useState([]);
//   const [users, setUsers] = useState(seedUsers);
//   const [, setFeatures] = useState(seedFeatures);
//   const [abbreviations, setAbbreviations] = useState(seedAbbreviations);
//   const [files, setFiles] = useState(seedFiles);

//   // Non-admin users only get the Copy Edit page — Customer, Project,
//   // Template, Feature Group and User management stay admin-only.
//   const pages = userIsAdmin ? EDITOR_PAGES : EDITOR_PAGES.filter((p) => p.key === "copyedit");
//   const flatPages = pages.flatMap((p) => p.children || [p]);
//   const currentPage = flatPages.find((p) => p.key === activeTab) || flatPages[0];

//   const handleGroupClick = (group) => {
//     const isOpen = !!expandedGroups[group.key];
//     setExpandedGroups((prev) => ({ ...prev, [group.key]: !isOpen }));
//     if (!isOpen && !group.children.some((c) => c.key === activeTab)) {
//       setActiveTab(group.children[0].key);
//     }
//   };

//   return (
//     <div className="editor-page">
//       {/* ── Sidebar ──────────────────────────────────────────── */}
//       <aside className="editor-sidebar">
//         <div className="editor-logo">
//           <div className="editor-logo-mark">O</div>
//           <div className="editor-logo-text">
//             <span>ORION</span>
//             <small>AI-Powered Editing</small>
//           </div>
//         </div>

//         <nav className="editor-nav">
//           <p className="editor-nav-label">EDITOR+</p>
//           {pages.map((page) => {
//             const { key, label, Icon, children } = page;

//             if (children) {
//               const isOpen = !!expandedGroups[key];
//               const hasActiveChild = children.some((c) => c.key === activeTab);
//               return (
//                 <div key={key}>
//                   <div
//                     className={`editor-nav-item${hasActiveChild ? " parent-active" : ""}`}
//                     onClick={() => handleGroupClick(page)}
//                     aria-expanded={isOpen}
//                   >
//                     <span className="editor-nav-icon"><Icon /></span>
//                     <span>{label}</span>
//                     <span className={`editor-nav-chevron${isOpen ? " open" : ""}`}>
//                       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                         <path d="M9 6l6 6-6 6" />
//                       </svg>
//                     </span>
//                   </div>

//                   {isOpen && (
//                     <div className="editor-nav-sub">
//                       {children.map((child) => (
//                         <div
//                           key={child.key}
//                           className={`editor-nav-item editor-nav-subitem${activeTab === child.key ? " active" : ""}`}
//                           onClick={() => setActiveTab(child.key)}
//                         >
//                           <span>{child.label}</span>
//                           {activeTab === child.key && <span className="editor-nav-dot"></span>}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               );
//             }

//             return (
//               <div
//                 key={key}
//                 className={`editor-nav-item${activeTab === key ? " active" : ""}`}
//                 onClick={() => setActiveTab(key)}
//               >
//                 <span className="editor-nav-icon"><Icon /></span>
//                 <span>{label}</span>
//                 {activeTab === key && <span className="editor-nav-dot"></span>}
//               </div>
//             );
//           })}
//         </nav>

//         <div className="editor-sidebar-footer">
//           <div className="editor-user-section">
//             <p className="editor-user-email">{sessionStorage.getItem("userEmail")}</p>
//             <button className="editor-back-btn" onClick={() => navigate("/")} title="Back to Home">
//               <span className="editor-back-icon">←</span>
//               <span className="editor-back-label">Back</span>
//             </button>
//           </div>
//         </div>
//       </aside>

//       {/* ── Main ─────────────────────────────────────────────── */}
//       <main className={`editor-main${activeTab === "templatefeaturemapping" ? " pt-map-page" : ""}`}>
//         <div className="editor-container">
//           <div className="publish-header">
//             <h1 className="publish-title">{currentPage.title}</h1>
//             <p className="publish-subtitle">{currentPage.subtitle}</p>
//           </div>

//           <div className="pt-section-content" key={activeTab}>
//             {activeTab === "customers" && <CustomersSection />}

//             {activeTab === "projects" && <ProjectsSection setProjects={setProjects} />}

//             {activeTab === "templates" && (
//               <TemplatesSection setTemplates={setTemplates} setProjects={setProjects} />
//             )}

//             {activeTab === "featuregroups" && <FeatureGroupScreen />}

//             {activeTab === "features" && <FeaturesScreen setFeatures={setFeatures} />}

//             {activeTab === "templatefeaturemapping" && <TemplateFeatureMappingScreen />}

//             {activeTab === "abbreviations" && (
//               <AbbreviationsSection abbreviations={abbreviations} setAbbreviations={setAbbreviations} />
//             )}

//             {activeTab === "users" && <UsersSection users={users} setUsers={setUsers} />}

//             {activeTab === "copyedit" && (
//               <CopyEditorSection
//                 files={files}
//                 setFiles={setFiles}
//                 projects={projects}
//                 templates={templates}
//                 setProjects={setProjects}
//                 setTemplates={setTemplates}
//               />
//             )}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }



import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Editor.css";
import { isAdmin } from "../../utils/auth";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getTemplates,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  getFeatureGroups,
  getFeatureGroupById,
  updateFeatureGroup,
  getFeatures,
  getGroupFeaturesForTemplate,
  uploadCopyEdit,
} from "../../services/apiServices";

/* ────────────────────────────────────────────────────────────
   Small shared helpers
   ──────────────────────────────────────────────────────────── */
let idCounter = 5000;
const nextId = () => ++idCounter;

const todayStr = () =>
  new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const currentUser = () => sessionStorage.getItem("userEmail") || "admin@orion.com";

const formatDateTime = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `${date}, ${time}`;
};

// Pulls a readable message out of the backend's error envelope
// ({ message, errors: [] }) or FastAPI's validation shape ({ detail: [] }).
const extractError = (res, fallback) => {
  const toText = (e) => (typeof e === "string" ? e : e?.message || e?.msg || "");
  const fromErrors = Array.isArray(res?.errors) ? res.errors.map(toText).filter(Boolean) : [];
  if (fromErrors.length) return fromErrors.join(" ");
  if (Array.isArray(res?.detail)) {
    const fromDetail = res.detail.map(toText).filter(Boolean);
    if (fromDetail.length) return fromDetail.join(" ");
  }
  if (typeof res?.detail === "string") return res.detail;
  return res?.message || fallback;
};

function paginateData(rows, page, rowsPerPage) {
  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = total === 0 ? 0 : (safePage - 1) * rowsPerPage + 1;
  const end = Math.min(safePage * rowsPerPage, total);
  const pageRows = rows.slice((safePage - 1) * rowsPerPage, safePage * rowsPerPage);
  return { pageRows, total, totalPages, safePage, start, end };
}

/* ── Reusable pagination bar ─────────────────────────────────── */
function PaginationBar({ page, setPage, rowsPerPage, setRowsPerPage, total, totalPages, start, end }) {
  return (
    <div className="pt-pagination">
      <button
        type="button"
        className="pt-page-btn"
        disabled={page <= 1}
        onClick={() => setPage((p) => Math.max(1, p - 1))}
      >
        ‹ Previous
      </button>

      <span className="pt-page-info">
        Page {totalPages === 0 ? 0 : page} of {totalPages}
      </span>

      <span className="pt-divider" />

      <span className="pt-rows-select">
        Rows per page:
        <select
          value={rowsPerPage}
          onChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setPage(1);
          }}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      </span>

      <span className="pt-divider" />

      <span className="pt-records-info">
        Displaying {start}-{end} of {total} Records
      </span>

      <button
        type="button"
        className="pt-page-btn pt-page-btn-next"
        disabled={page >= totalPages}
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
      >
        Next ›
      </button>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    Active: "pt-badge-active",
    Draft: "pt-badge-pending",
    Inactive: "pt-badge-inactive",
    Pending: "pt-badge-pending",
    "In Progress": "pt-badge-progress",
    Completed: "pt-badge-active",
    Rejected: "pt-badge-inactive",
  };
  return <span className={`pt-badge ${map[status] || "pt-badge-pending"}`}>{status}</span>;
}

function SearchBox({ label, value, onChange, placeholder }) {
  return (
    <div className="pt-search-block">
      <label className="pt-search-label">{label}</label>
      <div className="pt-search-input-wrap">
        <span className="pt-search-icon">🔍</span>
        <input
          type="text"
          className="pt-search-input"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}

/* Local sub-tab strip used inside each section (List / Add-Update) */
function SubTabs({ tabs, active, onChange }) {
  return (
    <div className="pt-subtabs">
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          className={`pt-subtab ${active === t.key ? "active" : ""}`}
          onClick={() => onChange(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ── Minimal line icons for the section nav (no emoji, stroke-based) ── */
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const IconCustomers = () => (
  <svg {...iconProps}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
    <path d="M16 8.2c1.3.3 2.3 1.4 2.3 2.8 0 1.3-.9 2.4-2.1 2.8" />
    <path d="M15.5 14.2c2.3.4 4 2.1 4 4.3" />
  </svg>
);

const IconProjects = () => (
  <svg {...iconProps}>
    <path d="M3.5 7.2c0-.7.6-1.2 1.3-1.2H9l1.8 2h8.4c.7 0 1.3.5 1.3 1.2v9.1c0 .7-.6 1.3-1.3 1.3H4.8c-.7 0-1.3-.6-1.3-1.3z" />
  </svg>
);

const IconTemplates = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="8.2" />
    <circle cx="12" cy="8.3" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="15.6" cy="12.3" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="9.2" cy="14.6" r="1.15" fill="currentColor" stroke="none" />
  </svg>
);

const IconFeatureGroup = () => (
  <svg {...iconProps}>
    <path d="M12 4l8 4-8 4-8-4z" />
    <path d="M4 12l8 4 8-4" />
    <path d="M4 16l8 4 8-4" />
  </svg>
);

const IconUsers = () => (
  <svg {...iconProps}>
    <circle cx="8.3" cy="7.6" r="3" />
    <path d="M2.8 18.3c0-2.9 2.4-4.9 5.5-4.9s5.5 2 5.5 4.9" />
    <path d="M16.3 6.4a2.9 2.9 0 010 5.6" />
    <path d="M15.7 13.6c2.3.4 3.9 2.1 3.9 4.4" />
  </svg>
);

const IconAbbreviations = () => (
  <svg {...iconProps}>
    <path d="M3.5 18l4-11 4 11" />
    <path d="M5 14h5" />
    <circle cx="17" cy="15.4" r="2.6" />
    <path d="M19.6 12.8V18" />
  </svg>
);

const IconCopyEdit = () => (
  <svg {...iconProps}>
    <path d="M14.2 4.3l5.3 5.3-9.8 9.8-5.8 1 1-5.8z" />
    <path d="M12.6 5.9l5.3 5.3" />
  </svg>
);

/* ════════════════════════════════════════════════════════════
   CUSTOMERS SECTION
   ════════════════════════════════════════════════════════════ */
function CustomersSection() {
  const emptyForm = { customer_name: "", customer_address: "", phone_no: "", email_id: "" };
  const [subTab, setSubTab] = useState("list");
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [customers, setCustomers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [originalForm, setOriginalForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;

    const loadCustomers = async () => {
      setLoading(true);
      setListError("");
      try {
        const res = await getCustomers((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          setCustomers(res.data.items || []);
          setTotal(res.data.total || 0);
        } else {
          setListError(extractError(res, "Failed to load customers."));
        }
      } catch {
        if (!cancelled) setListError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadCustomers();
    return () => {
      cancelled = true;
    };
  }, [page, rowsPerPage, debouncedSearch, reloadKey]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const end = Math.min((page - 1) * rowsPerPage + customers.length, total);

  const resetForm = () => {
    setForm(emptyForm);
    setFormError("");
    setEditingId(null);
    setOriginalForm(null);
  };

  const handleEdit = (c) => {
    const values = {
      customer_name: c.customer_name || "",
      customer_address: c.customer_address || "",
      phone_no: c.phone_no || "",
      email_id: c.email_id || "",
    };
    setForm(values);
    setOriginalForm(values);
    setEditingId(c.id);
    setFormError("");
    setNotice("");
    setSubTab("form");
  };

  const handleSave = async () => {
    const name = form.customer_name.trim();
    if (!name) {
      setFormError("Customer name is required.");
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      if (editingId !== null) {
        const payload = {};
        Object.keys(emptyForm).forEach((key) => {
          const next = form[key].trim();
          if (next !== (originalForm?.[key] || "").trim()) payload[key] = next || null;
        });

        if (Object.keys(payload).length === 0) {
          setFormError("No changes to save.");
          return;
        }

        const res = await updateCustomer(editingId, payload);
        if (res?.response_code === 200) {
          setNotice(`Customer "${res.data?.customer_name || name}" updated successfully.`);
          resetForm();
          setReloadKey((k) => k + 1);
          setSubTab("list");
        } else {
          setFormError(extractError(res, "Failed to update customer."));
        }
        return;
      }

      const payload = { customer_name: name };
      if (form.customer_address.trim()) payload.customer_address = form.customer_address.trim();
      if (form.phone_no.trim()) payload.phone_no = form.phone_no.trim();
      if (form.email_id.trim()) payload.email_id = form.email_id.trim();

      const res = await createCustomer(payload);
      if (res?.response_code === 201 || res?.response_code === 200) {
        setNotice(`Customer "${res.data?.customer_name || name}" created successfully.`);
        resetForm();
        setSearch("");
        setDebouncedSearch("");
        setPage(1);
        setReloadKey((k) => k + 1);
        setSubTab("list");
      } else {
        setFormError(extractError(res, "Failed to create customer."));
      }
    } catch {
      setFormError("Unable to reach the server. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const openDelete = (c) => {
    setDeleteError("");
    setDeleteTarget(c);
  };

  const closeDelete = () => {
    if (deleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError("");
    try {
      const res = await deleteCustomer(deleteTarget.id);
      const code = res?.response_code;
      if (code === 200 || code === 204) {
        setNotice(`Customer "${deleteTarget.customer_name}" deleted successfully.`);
        if (customers.length === 1 && page > 1) setPage((p) => p - 1);
        setReloadKey((k) => k + 1);
        setDeleteTarget(null);
      } else {
        setDeleteError(extractError(res, "Failed to delete customer."));
      }
    } catch {
      setDeleteError("Unable to reach the server. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="pt-card">
      <SubTabs
        tabs={[
          { key: "list", label: "Customers List" },
          { key: "form", label: editingId !== null ? "Update Customer" : "Add New Customer" },
        ]}
        active={subTab}
        onChange={(k) => {
          if (k === "form" && editingId === null) resetForm();
          if (k === "list") resetForm();
          setSubTab(k);
        }}
      />

      {subTab === "list" && (
        <div className="pt-panel">
          {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
          {listError && (
            <div className="pt-alert pt-alert-error">
              <span>{listError}</span>
              <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
                Retry
              </button>
            </div>
          )}

          <SearchBox
            label="Search for customer"
            placeholder="Filter by name, email or phone"
            value={search}
            onChange={setSearch}
          />

          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Created At</th>
                  <th className="pt-col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td className="pt-cell-strong">{c.customer_name}</td>
                    <td>{c.phone_no || "—"}</td>
                    <td>{c.email_id || "—"}</td>
                    <td className="pt-cell-wrap">{c.customer_address || "—"}</td>
                    <td>{formatDateTime(c.created_at)}</td>
                    <td className="pt-col-actions">
                      <button type="button" className="pt-icon-btn" title="Edit" onClick={() => handleEdit(c)}>✏️</button>
                      <button type="button" className="pt-icon-btn" title="Delete" onClick={() => openDelete(c)}>🗑️</button>
                    </td>
                  </tr>
                ))}
                {loading && customers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="pt-empty-row">Loading customers…</td>
                  </tr>
                )}
                {!loading && customers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="pt-empty-row">No customers found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
        </div>
      )}

      {subTab === "form" && (
        <div className="pt-panel">
          <div className="pt-form-card">
            <div className="pt-form-idbar">
              {editingId !== null ? <>Customer ID: <span>{editingId}</span></> : "New Customer"}
            </div>

            <div className="pt-form-body">
              {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

              <div className="pt-field">
                <label>Customer Name <span className="pt-required">*</span></label>
                <input type="text" placeholder="e.g. Acme Publishing" value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} />
              </div>

              <div className="pt-field-row">
                <div className="pt-field">
                  <label>Phone Number</label>
                  <input type="text" placeholder="e.g. +91 98400 12345" value={form.phone_no} onChange={(e) => setForm({ ...form, phone_no: e.target.value })} />
                </div>
                <div className="pt-field">
                  <label>Email ID</label>
                  <div className="pt-input-icon-wrap">
                    <span className="pt-input-icon">✉️</span>
                    <input type="email" placeholder="e.g. contact@acme.com" value={form.email_id} onChange={(e) => setForm({ ...form, email_id: e.target.value })} />
                  </div>
                </div>
              </div>

              <div className="pt-field">
                <label>Customer Address</label>
                <input type="text" placeholder="e.g. 12 Anna Salai, Chennai" value={form.customer_address} onChange={(e) => setForm({ ...form, customer_address: e.target.value })} />
              </div>
            </div>

            <div className="pt-form-footer">
              <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>{saving ? "Saving…" : editingId !== null ? "Update" : "Save"}</button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="pt-modal-overlay" onClick={closeDelete}>
          <div className="pt-modal" role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()}>
            <div className="pt-modal-title">Delete Customer</div>
            <p className="pt-modal-text">
              Are you sure you want to delete <strong>{deleteTarget.customer_name}</strong>? This action cannot be undone.
            </p>
            {deleteError && <div className="pt-alert pt-alert-error">{deleteError}</div>}
            <div className="pt-modal-footer">
              <button type="button" className="pt-btn pt-btn-outline" disabled={deleting} onClick={closeDelete}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-danger" disabled={deleting} onClick={handleConfirmDelete}>{deleting ? "Deleting…" : "Delete"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   PROJECTS SECTION
   ════════════════════════════════════════════════════════════ */
function ProjectsSection({ setProjects }) {
  const emptyForm = { name: "", customerId: "", projectManager: "", description: "" };
  const [subTab, setSubTab] = useState("list");
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortAsc, setSortAsc] = useState(true);
  const [projectRows, setProjectRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [customers, setCustomers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [originalForm, setOriginalForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getCustomers(0, 500)
      .then((res) => {
        if (!cancelled && res?.response_code === 200) setCustomers(res.data?.items || []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      setLoading(true);
      setListError("");
      try {
        const res = await getProjects((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          const items = res.data.items || [];
          setProjectRows(items);
          setTotal(res.data.total || 0);

          // Keep the shared project list (used by Templates and Copy Edit) in sync with the API.
          setProjects((prev) => {
            const next = [...prev];
            items.forEach((p) => {
              const mapped = {
                id: p.project_id,
                name: p.project_name,
                customerId: p.customer_id,
                projectManager: p.project_manager || "",
                description: p.project_description || "",
                createdAt: formatDateTime(p.created_at),
                createdBy: p.created_by,
              };
              const idx = next.findIndex((x) => x.id === mapped.id);
              if (idx === -1) next.push(mapped);
              else next[idx] = { ...next[idx], ...mapped };
            });
            return next;
          });
        } else {
          setListError(extractError(res, "Failed to load projects."));
        }
      } catch {
        if (!cancelled) setListError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProjects();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage, debouncedSearch, reloadKey]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const sortedRows = useMemo(
    () => [...projectRows].sort((a, b) => (sortAsc ? a.project_id - b.project_id : b.project_id - a.project_id)),
    [projectRows, sortAsc]
  );

  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const end = Math.min((page - 1) * rowsPerPage + projectRows.length, total);

  const resetForm = () => {
    setForm(emptyForm);
    setFormError("");
    setEditingId(null);
    setOriginalForm(null);
  };

  const handleEdit = (p) => {
    const values = {
      name: p.project_name || "",
      customerId: p.customer_id ? String(p.customer_id) : "",
      projectManager: p.project_manager || "",
      description: p.project_description || "",
    };
    setForm(values);
    setOriginalForm(values);
    setEditingId(p.project_id);
    setFormError("");
    setNotice("");
    setSubTab("form");
  };

  const handleSave = async () => {
    const name = form.name.trim();
    if (!name) {
      setFormError("Project name is required.");
      return;
    }
    if (!form.customerId) {
      setFormError("Please select a customer.");
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      if (editingId !== null) {
        const updatePayload = {};
        if (name !== (originalForm?.name || "").trim()) updatePayload.project_name = name;
        if (form.customerId !== originalForm?.customerId) updatePayload.customer_id = Number(form.customerId);
        if (form.projectManager.trim() !== (originalForm?.projectManager || "").trim()) {
          updatePayload.project_manager = form.projectManager.trim() || null;
        }
        if (form.description.trim() !== (originalForm?.description || "").trim()) {
          updatePayload.project_description = form.description.trim() || null;
        }

        if (Object.keys(updatePayload).length === 0) {
          setFormError("No changes to save.");
          return;
        }

        const updateRes = await updateProject(editingId, updatePayload);
        if (updateRes?.response_code === 200) {
          setNotice(`Project "${updateRes.data?.project_name || name}" updated successfully.`);
          resetForm();
          setReloadKey((k) => k + 1);
          setSubTab("list");
        } else {
          setFormError(extractError(updateRes, "Failed to update project."));
        }
        return;
      }

      const payload = {
        project_name: name,
        customer_id: Number(form.customerId),
        created_by: Number(sessionStorage.getItem("token")) || 0,
      };
      if (form.description.trim()) payload.project_description = form.description.trim();
      if (form.projectManager.trim()) payload.project_manager = form.projectManager.trim();

      const res = await createProject(payload);
      if (res?.response_code === 201 || res?.response_code === 200) {
        setNotice(`Project "${res.data?.project_name || name}" created successfully.`);
        resetForm();
        setSearch("");
        setDebouncedSearch("");
        setPage(1);
        setReloadKey((k) => k + 1);
        setSubTab("list");
      } else {
        setFormError(extractError(res, "Failed to create project."));
      }
    } catch {
      setFormError("Unable to reach the server. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const openDelete = (p) => {
    setDeleteError("");
    setDeleteTarget(p);
  };

  const closeDelete = () => {
    if (deleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError("");
    try {
      const res = await deleteProject(deleteTarget.project_id);
      const code = res?.response_code;
      if (code === 200 || code === 204) {
        setNotice(`Project "${deleteTarget.project_name}" deleted successfully.`);
        setProjects((prev) => prev.filter((x) => x.id !== deleteTarget.project_id));
        if (projectRows.length === 1 && page > 1) setPage((p) => p - 1);
        setReloadKey((k) => k + 1);
        setDeleteTarget(null);
      } else {
        setDeleteError(extractError(res, "Failed to delete project."));
      }
    } catch {
      setDeleteError("Unable to reach the server. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="pt-card">
      <SubTabs
        tabs={[
          { key: "list", label: "Projects List" },
          { key: "form", label: editingId !== null ? "Update Project" : "Add New Project" },
        ]}
        active={subTab}
        onChange={(k) => {
          if (k === "form" && editingId === null) resetForm();
          if (k === "list") resetForm();
          setSubTab(k);
        }}
      />

      {subTab === "list" && (
        <div className="pt-panel">
          {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
          {listError && (
            <div className="pt-alert pt-alert-error">
              <span>{listError}</span>
              <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
                Retry
              </button>
            </div>
          )}

          <SearchBox
            label="Search for projects"
            placeholder="Filter by project name or manager"
            value={search}
            onChange={setSearch}
          />

          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th className="pt-sortable" onClick={() => setSortAsc((s) => !s)}>ID {sortAsc ? "▲" : "▼"}</th>
                  <th>Name</th>
                  <th>Customer</th>
                  <th>Description</th>
                  <th>Project Manager</th>
                  <th>Created At</th>
                  <th className="pt-col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedRows.map((p) => (
                  <tr key={p.project_id}>
                    <td>{p.project_id}</td>
                    <td className="pt-cell-strong">{p.project_name}</td>
                    <td>{p.customer_name || "—"}</td>
                    <td className="pt-cell-truncate" title={p.project_description || ""}>{p.project_description || "—"}</td>
                    <td>{p.project_manager || "—"}</td>
                    <td>{formatDateTime(p.created_at)}</td>
                    <td className="pt-col-actions">
                      <button type="button" className="pt-icon-btn" title="Edit" onClick={() => handleEdit(p)}>✏️</button>
                      <button type="button" className="pt-icon-btn" title="Delete" onClick={() => openDelete(p)}>🗑️</button>
                    </td>
                  </tr>
                ))}
                {loading && projectRows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="pt-empty-row">Loading projects…</td>
                  </tr>
                )}
                {!loading && projectRows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="pt-empty-row">No projects found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
        </div>
      )}

      {subTab === "form" && (
        <div className="pt-panel">
          <div className="pt-form-card">
            <div className="pt-form-idbar">
              {editingId !== null ? <>Project ID: <span>{editingId}</span></> : "New Project"}
            </div>

            <div className="pt-form-body">
              {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

              <div className="pt-field">
                <label>Name <span className="pt-required">*</span></label>
                <input type="text" placeholder="e.g. Biology Textbook 3e" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>

              <div className="pt-field-row">
                <div className="pt-field">
                  <label>Customer <span className="pt-required">*</span></label>
                  <select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })}>
                    <option value="">Select Customer</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>{c.id} - {c.customer_name}</option>
                    ))}
                  </select>
                </div>
                <div className="pt-field">
                  <label>Project Manager</label>
                  <input type="text" placeholder="e.g. Suresh K" value={form.projectManager} onChange={(e) => setForm({ ...form, projectManager: e.target.value })} />
                </div>
              </div>

              <div className="pt-field">
                <label>Description</label>
                <input type="text" placeholder="e.g. Copy editing of 24 chapters" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>

            <div className="pt-form-footer">
              <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>{saving ? "Saving…" : editingId !== null ? "Update" : "Save"}</button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="pt-modal-overlay" onClick={closeDelete}>
          <div className="pt-modal" role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()}>
            <div className="pt-modal-title">Delete Project</div>
            <p className="pt-modal-text">
              Are you sure you want to delete <strong>{deleteTarget.project_name}</strong>? This action cannot be undone.
            </p>
            {deleteError && <div className="pt-alert pt-alert-error">{deleteError}</div>}
            <div className="pt-modal-footer">
              <button type="button" className="pt-btn pt-btn-outline" disabled={deleting} onClick={closeDelete}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-danger" disabled={deleting} onClick={handleConfirmDelete}>{deleting ? "Deleting…" : "Delete"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   TEMPLATES SECTION (Templates List / Add New Template)
   ════════════════════════════════════════════════════════════ */
const TEMPLATE_STATUSES = ["draft", "active", "inactive"];

const statusLabel = (status) => {
  const s = String(status || "");
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "—";
};

function TemplatesSection({ setTemplates, setProjects }) {
  const emptyForm = {
    name: "",
    projectId: "",
    status: "draft",
    description: "",
    design: "",
  };
  const [subTab, setSubTab] = useState("list");
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [templateRows, setTemplateRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [projectOptions, setProjectOptions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [originalForm, setOriginalForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getProjects(0, 500)
      .then((res) => {
        if (cancelled || res?.response_code !== 200) return;
        const items = res.data?.items || [];
        setProjectOptions(items);

        // Keep the shared project list (used by Copy Edit) in sync with the API.
        setProjects((prev) => {
          const next = [...prev];
          items.forEach((p) => {
            const mapped = {
              id: p.project_id,
              name: p.project_name,
              customerId: p.customer_id,
              projectManager: p.project_manager || "",
              description: p.project_description || "",
              createdAt: formatDateTime(p.created_at),
              createdBy: p.created_by,
            };
            const idx = next.findIndex((x) => x.id === mapped.id);
            if (idx === -1) next.push(mapped);
            else next[idx] = { ...next[idx], ...mapped };
          });
          return next;
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;

    const loadTemplates = async () => {
      setLoading(true);
      setListError("");
      try {
        const res = await getTemplates((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch, projectFilter, statusFilter);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          const items = res.data.items || [];
          setTemplateRows(items);
          setTotal(res.data.total || 0);

          // Keep the shared template list (used by Copy Edit) in sync with the API.
          setTemplates((prev) => {
            const next = [...prev];
            items.forEach((t) => {
              const mapped = {
                id: t.template_id ?? t.id,
                name: t.template_name,
                projectId: t.project_id,
                status: statusLabel(t.template_status),
                description: t.template_description || "",
              };
              const idx = next.findIndex((x) => x.id === mapped.id);
              if (idx === -1) next.push(mapped);
              else next[idx] = { ...next[idx], ...mapped };
            });
            return next;
          });
        } else {
          setListError(extractError(res, "Failed to load templates."));
        }
      } catch {
        if (!cancelled) setListError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadTemplates();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage, debouncedSearch, projectFilter, statusFilter, reloadKey]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const projectNameFor = (t) => {
    if (t.project_name) return t.project_name;
    const match = projectOptions.find((p) => p.project_id === Number(t.project_id));
    return match?.project_name || "—";
  };

  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const end = Math.min((page - 1) * rowsPerPage + templateRows.length, total);

  const resetForm = () => {
    setForm(emptyForm);
    setFormError("");
    setEditingId(null);
    setOriginalForm(null);
  };

  const handleEdit = (t) => {
    const values = {
      name: t.template_name || "",
      projectId: t.project_id != null ? String(t.project_id) : "",
      status: String(t.template_status || "draft").toLowerCase(),
      description: t.template_description || "",
      design: t.template_design || "",
    };
    setForm(values);
    setOriginalForm(values);
    setEditingId(t.template_id ?? t.id);
    setFormError("");
    setNotice("");
    setSubTab("form");
  };

  const handleSave = async () => {
    const name = form.name.trim();
    if (!name) {
      setFormError("Template name is required.");
      return;
    }
    if (!form.projectId) {
      setFormError("Please select a project.");
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      if (editingId !== null) {
        const updatePayload = {};
        if (name !== (originalForm?.name || "").trim()) updatePayload.template_name = name;
        if (form.projectId !== originalForm?.projectId) updatePayload.project_id = Number(form.projectId);
        if (form.status !== originalForm?.status) updatePayload.template_status = form.status;
        if (form.design.trim() !== (originalForm?.design || "").trim()) {
          updatePayload.template_design = form.design.trim() || null;
        }
        if (form.description.trim() !== (originalForm?.description || "").trim()) {
          updatePayload.template_description = form.description.trim() || null;
        }

        if (Object.keys(updatePayload).length === 0) {
          setFormError("No changes to save.");
          return;
        }

        const updateRes = await updateTemplate(editingId, updatePayload);
        if (updateRes?.response_code === 200) {
          setNotice(`Template "${updateRes.data?.template_name || name}" updated successfully.`);
          resetForm();
          setReloadKey((k) => k + 1);
          setSubTab("list");
        } else {
          setFormError(extractError(updateRes, "Failed to update template."));
        }
        return;
      }

      const payload = {
        template_name: name,
        project_id: Number(form.projectId),
        template_status: form.status,
      };
      if (form.design.trim()) payload.template_design = form.design.trim();
      if (form.description.trim()) payload.template_description = form.description.trim();

      const res = await createTemplate(payload);
      if (res?.response_code === 201 || res?.response_code === 200) {
        setNotice(`Template "${res.data?.template_name || name}" created successfully.`);
        resetForm();
        setSearch("");
        setDebouncedSearch("");
        setProjectFilter("");
        setStatusFilter("");
        setPage(1);
        setReloadKey((k) => k + 1);
        setSubTab("list");
      } else {
        setFormError(extractError(res, "Failed to create template."));
      }
    } catch {
      setFormError("Unable to reach the server. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const openDelete = (t) => {
    setDeleteError("");
    setDeleteTarget(t);
  };

  const closeDelete = () => {
    if (deleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.template_id ?? deleteTarget.id;
    setDeleting(true);
    setDeleteError("");
    try {
      const res = await deleteTemplate(targetId);
      const code = res?.response_code;
      if (code === 200 || code === 204) {
        setNotice(`Template "${deleteTarget.template_name}" deleted successfully.`);
        setTemplates((prev) => prev.filter((x) => x.id !== targetId));
        if (templateRows.length === 1 && page > 1) setPage((p) => p - 1);
        setReloadKey((k) => k + 1);
        setDeleteTarget(null);
      } else {
        setDeleteError(extractError(res, "Failed to delete template."));
      }
    } catch {
      setDeleteError("Unable to reach the server. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="pt-card">
      <SubTabs
        tabs={[
          { key: "list", label: "Templates List" },
          { key: "form", label: editingId !== null ? "Update Template" : "Add New Template" },
        ]}
        active={subTab}
        onChange={(k) => {
          if (k !== "form" || editingId === null) resetForm();
          setSubTab(k);
        }}
      />

      {subTab === "list" && (
        <div className="pt-panel">
          {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
          {listError && (
            <div className="pt-alert pt-alert-error">
              <span>{listError}</span>
              <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
                Retry
              </button>
            </div>
          )}

          <SearchBox
            label="Search for Templates"
            placeholder="Filter by template name"
            value={search}
            onChange={setSearch}
          />

          <div className="pt-field-row">
            <div className="pt-field">
              <label>Project</label>
              <select
                value={projectFilter}
                onChange={(e) => {
                  setProjectFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Projects</option>
                {projectOptions.map((p) => (
                  <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
                ))}
              </select>
            </div>
            <div className="pt-field">
              <label>Status</label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Statuses</option>
                {TEMPLATE_STATUSES.map((s) => (
                  <option key={s} value={s}>{statusLabel(s)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Project</th>
                  <th>Design</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th className="pt-col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {templateRows.map((t) => (
                  <tr key={t.template_id ?? t.id}>
                    <td>{t.template_id ?? t.id}</td>
                    <td className="pt-cell-strong">{t.template_name}</td>
                    <td>{projectNameFor(t)}</td>
                    <td className="pt-cell-truncate" title={t.template_design || ""}>{t.template_design || "—"}</td>
                    <td className="pt-cell-truncate" title={t.template_description || ""}>{t.template_description || "—"}</td>
                    <td><StatusBadge status={statusLabel(t.template_status)} /></td>
                    <td>{formatDateTime(t.created_at)}</td>
                    <td className="pt-col-actions">
                      <button type="button" className="pt-icon-btn" title="Edit" onClick={() => handleEdit(t)}>✏️</button>
                      <button type="button" className="pt-icon-btn" title="Delete" onClick={() => openDelete(t)}>🗑️</button>
                    </td>
                  </tr>
                ))}
                {loading && templateRows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="pt-empty-row">Loading templates…</td>
                  </tr>
                )}
                {!loading && templateRows.length === 0 && (
                  <tr>
                    <td colSpan={8} className="pt-empty-row">No templates found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
        </div>
      )}

      {subTab === "form" && (
        <div className="pt-panel">
          <div className="pt-form-card">
            <div className="pt-form-idbar">
              {editingId !== null ? <>Template ID: <span>{editingId}</span></> : "New Template"}
            </div>

            <div className="pt-form-body">
              {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

              <div className="pt-field">
                <label>Name <span className="pt-required">*</span></label>
                <input type="text" placeholder="e.g. APA 7 Copyedit Style" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>

              <div className="pt-field-row">
                <div className="pt-field">
                  <label>Project <span className="pt-required">*</span></label>
                  <select value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })}>
                    <option value="">Select Project</option>
                    {projectOptions.map((p) => (
                      <option key={p.project_id} value={p.project_id}>{p.project_id} - {p.project_name}</option>
                    ))}
                  </select>
                </div>
                <div className="pt-field">
                  <label>Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    {TEMPLATE_STATUSES.map((s) => (
                      <option key={s} value={s}>{statusLabel(s)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-field">
                <label>Design</label>
                <input type="text" placeholder='e.g. {"headings": {"h1": "Title Case"}, "citation": "APA"}' value={form.design} onChange={(e) => setForm({ ...form, design: e.target.value })} />
              </div>

              <div className="pt-field">
                <label>Description</label>
                <input type="text" placeholder="e.g. House style for Biology 3e" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>

            <div className="pt-form-footer">
              <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>{saving ? "Saving…" : editingId !== null ? "Update" : "Save"}</button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="pt-modal-overlay" onClick={closeDelete}>
          <div className="pt-modal" role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()}>
            <div className="pt-modal-title">Delete Template</div>
            <p className="pt-modal-text">
              Are you sure you want to delete <strong>{deleteTarget.template_name}</strong>? This action cannot be undone.
            </p>
            {deleteError && <div className="pt-alert pt-alert-error">{deleteError}</div>}
            <div className="pt-modal-footer">
              <button type="button" className="pt-btn pt-btn-outline" disabled={deleting} onClick={closeDelete}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-danger" disabled={deleting} onClick={handleConfirmDelete}>{deleting ? "Deleting…" : "Delete"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   USERS SECTION
   ════════════════════════════════════════════════════════════ */
const ROLES = ["Admin", "Editor", "Copy Editor", "Reviewer", "Publisher"];

function UsersSection({ users, setUsers }) {
  const emptyForm = { id: null, name: "", email: "", contact: "", role: "", status: "Active" };
  const [subTab, setSubTab] = useState("list");
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        (u.role || "").toLowerCase().includes(term)
    );
  }, [users, search]);

  const { pageRows, total, totalPages, safePage, start, end } = paginateData(filtered, page, rowsPerPage);

  const resetForm = () => setForm(emptyForm);

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim() || !form.role) return;
    if (form.id == null) {
      const newUser = {
        id: nextId(),
        name: form.name.trim(),
        email: form.email.trim(),
        contact: form.contact.trim(),
        role: form.role,
        status: form.status,
        createdAt: todayStr(),
        createdBy: currentUser(),
      };
      setUsers((prev) => [newUser, ...prev]);
    } else {
      setUsers((prev) => prev.map((u) => (u.id === form.id ? { ...u, ...form } : u)));
    }
    resetForm();
    setSubTab("list");
  };

  const handleEdit = (u) => {
    setForm({ id: u.id, name: u.name, email: u.email, contact: u.contact, role: u.role, status: u.status });
    setSubTab("form");
  };

  const handleDelete = (id) => setUsers((prev) => prev.filter((u) => u.id !== id));

  return (
    <div className="pt-card">
      <SubTabs
        tabs={[
          { key: "list", label: "User List" },
          { key: "form", label: "Add Or Update User" },
        ]}
        active={subTab}
        onChange={(k) => {
          if (k === "form" && form.id == null) resetForm();
          setSubTab(k);
        }}
      />

      {subTab === "list" && (
        <div className="pt-panel">
          <SearchBox
            label="Search for user"
            placeholder="Search"
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
          />

          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th className="pt-col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((u) => (
                  <tr key={u.id}>
                    <td className="pt-cell-strong">{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.contact || "—"}</td>
                    <td>{u.role}</td>
                    <td><StatusBadge status={u.status} /></td>
                    <td>{u.createdAt}</td>
                    <td className="pt-col-actions">
                      <button className="pt-icon-btn" title="Edit" onClick={() => handleEdit(u)}>✏️</button>
                      <button className="pt-icon-btn" title="Delete" onClick={() => handleDelete(u.id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
                {pageRows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="pt-empty-row">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <PaginationBar page={safePage} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
        </div>
      )}

      {subTab === "form" && (
        <div className="pt-panel">
          <div className="pt-form-card">
            <div className="pt-form-idbar">
              User ID: <span>{form.id ?? 0}</span>
            </div>

            <div className="pt-form-body">
              <div className="pt-field">
                <label>Name</label>
                <input type="text" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>

              <div className="pt-field-row">
                <div className="pt-field">
                  <label>Email</label>
                  <div className="pt-input-icon-wrap">
                    <span className="pt-input-icon">✉️</span>
                    <input type="email" placeholder="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div className="pt-field">
                  <label>Contact</label>
                  <input type="text" placeholder="Phone number" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
                </div>
              </div>

              <div className="pt-field-row">
                <div className="pt-field">
                  <label>Role</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="">Select Role</option>
                    {ROLES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="pt-field">
                  <label>Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-form-footer">
              <button type="button" className="pt-btn pt-btn-outline" onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-primary" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   FEATURES SECTION (Features / Feature Group)
   ════════════════════════════════════════════════════════════ */
function FeaturesSection({ setFeatures, featureGroups }) {
  const emptyForm = { id: null, name: "", group: "", description: "" };
  const [subTab, setSubTab] = useState("list");
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [featureRows, setFeatureRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;

    const loadFeatures = async () => {
      setLoading(true);
      setListError("");
      try {
        const res = await getFeatures((page - 1) * rowsPerPage, rowsPerPage, debouncedSearch, groupFilter);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          setFeatureRows(res.data.items || []);
          setTotal(res.data.total || 0);
        } else {
          setListError(extractError(res, "Failed to load features."));
        }
      } catch {
        if (!cancelled) setListError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadFeatures();
    return () => {
      cancelled = true;
    };
  }, [page, rowsPerPage, debouncedSearch, groupFilter, reloadKey]);

  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const end = Math.min((page - 1) * rowsPerPage + featureRows.length, total);

  const resetForm = () => setForm(emptyForm);

  const handleSaveFeature = () => {
    if (!form.name.trim() || !form.group) return;
    if (form.id == null) {
      const newFeature = {
        id: nextId(),
        name: form.name.trim(),
        group: form.group,
        description: form.description.trim(),
        createdAt: todayStr(),
        createdBy: currentUser(),
      };
      setFeatures((prev) => [newFeature, ...prev]);
    } else {
      setFeatures((prev) => prev.map((f) => (f.id === form.id ? { ...f, ...form } : f)));
    }
    resetForm();
    setSubTab("list");
  };

  return (
    <div className="pt-card">
      <SubTabs
        tabs={[
          { key: "list", label: "Features List" },
          { key: "form", label: "Add Or Update Feature" },
        ]}
        active={subTab}
        onChange={(k) => {
          if (k === "form" && form.id == null) resetForm();
          setSubTab(k);
        }}
      />

      {subTab === "list" && (
        <div className="pt-panel">
          {listError && (
            <div className="pt-alert pt-alert-error">
              <span>{listError}</span>
              <button type="button" className="pt-alert-action" onClick={() => setReloadKey((k) => k + 1)}>
                Retry
              </button>
            </div>
          )}

          <div className="pt-copyedit-filters">
            <SearchBox
              label="Search for feature"
              placeholder="Filter by feature name"
              value={search}
              onChange={setSearch}
            />
            <div className="pt-field pt-status-filter">
              <label>Feature Group</label>
              <select
                value={groupFilter}
                onChange={(e) => {
                  setGroupFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Groups</option>
                {featureGroups.map((g) => (
                  <option key={g.feature_group_id} value={g.group_code}>{g.group_name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Code</th>
                  <th>Feature Name</th>
                  <th>Group</th>
                  <th>Description</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {featureRows.map((f) => (
                  <tr key={f.feature_id}>
                    <td>{f.feature_id}</td>
                    <td>{f.feature_code}</td>
                    <td className="pt-cell-strong">{f.feature_name}</td>
                    <td>{f.group_name || "—"}</td>
                    <td className="pt-cell-truncate" title={f.feature_description || ""}>{f.feature_description || "—"}</td>
                    <td>{formatDateTime(f.created_at)}</td>
                  </tr>
                ))}
                {loading && featureRows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="pt-empty-row">Loading features…</td>
                  </tr>
                )}
                {!loading && featureRows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="pt-empty-row">No features found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <PaginationBar page={page} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
        </div>
      )}

      {subTab === "form" && (
        <div className="pt-panel">
          <div className="pt-form-card">
            <div className="pt-form-idbar">
              Feature ID: <span>{form.id ?? 0}</span>
            </div>

            <div className="pt-form-body">
              <div className="pt-field-row pt-field-row-3">
                <div className="pt-field">
                  <label>Feature Name <span className="pt-required">*</span></label>
                  <input type="text" placeholder="Feature name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>

                <div className="pt-field">
                  <label>Feature Group <span className="pt-required">*</span></label>
                  <select value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })}>
                    <option value="">Select Group</option>
                    {featureGroups.map((g) => (
                      <option key={g.feature_group_id} value={g.group_name}>{g.group_name}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-field">
                  <label>Description</label>
                  <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="pt-form-footer">
              <button type="button" className="pt-btn pt-btn-outline" onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-primary" onClick={handleSaveFeature}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   ABBREVIATIONS SECTION
   ════════════════════════════════════════════════════════════ */
function AbbreviationsSection({ abbreviations, setAbbreviations }) {
  const emptyForm = { id: null, shortForm: "", fullForm: "", description: "" };
  const [subTab, setSubTab] = useState("list");
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return abbreviations;
    return abbreviations.filter(
      (a) => a.shortForm.toLowerCase().includes(term) || a.fullForm.toLowerCase().includes(term)
    );
  }, [abbreviations, search]);

  const { pageRows, total, totalPages, safePage, start, end } = paginateData(filtered, page, rowsPerPage);

  const resetForm = () => setForm(emptyForm);

  const handleSave = () => {
    if (!form.shortForm.trim() || !form.fullForm.trim()) return;
    if (form.id == null) {
      const newAbbr = {
        id: nextId(),
        shortForm: form.shortForm.trim(),
        fullForm: form.fullForm.trim(),
        description: form.description.trim(),
        createdAt: todayStr(),
        createdBy: currentUser(),
      };
      setAbbreviations((prev) => [newAbbr, ...prev]);
    } else {
      setAbbreviations((prev) => prev.map((a) => (a.id === form.id ? { ...a, ...form } : a)));
    }
    resetForm();
    setSubTab("list");
  };

  const handleEdit = (a) => {
    setForm({ id: a.id, shortForm: a.shortForm, fullForm: a.fullForm, description: a.description });
    setSubTab("form");
  };

  const handleDelete = (id) => setAbbreviations((prev) => prev.filter((a) => a.id !== id));

  return (
    <div className="pt-card">
      <SubTabs
        tabs={[
          { key: "list", label: "Abbreviations List" },
          { key: "form", label: "Add Or Update Abbreviation" },
        ]}
        active={subTab}
        onChange={(k) => {
          if (k === "form" && form.id == null) resetForm();
          setSubTab(k);
        }}
      />

      {subTab === "list" && (
        <div className="pt-panel">
          <SearchBox
            label="Search for abbreviation"
            placeholder="Search"
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
          />

          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>Short Form</th>
                  <th>Full Form</th>
                  <th>Description</th>
                  <th>Created At</th>
                  <th>Created By</th>
                  <th className="pt-col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((a) => (
                  <tr key={a.id}>
                    <td className="pt-cell-strong">{a.shortForm}</td>
                    <td>{a.fullForm}</td>
                    <td className="pt-cell-truncate">{a.description || "—"}</td>
                    <td>{a.createdAt}</td>
                    <td>{a.createdBy}</td>
                    <td className="pt-col-actions">
                      <button className="pt-icon-btn" title="Edit" onClick={() => handleEdit(a)}>✏️</button>
                      <button className="pt-icon-btn" title="Delete" onClick={() => handleDelete(a.id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
                {pageRows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="pt-empty-row">No abbreviations found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <PaginationBar page={safePage} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
        </div>
      )}

      {subTab === "form" && (
        <div className="pt-panel">
          <div className="pt-form-card">
            <div className="pt-form-idbar">
              Abbreviation ID: <span>{form.id ?? 0}</span>
            </div>

            <div className="pt-form-body">
              <div className="pt-field-row">
                <div className="pt-field">
                  <label>Short Form <span className="pt-required">*</span></label>
                  <input type="text" placeholder="e.g. AI" value={form.shortForm} onChange={(e) => setForm({ ...form, shortForm: e.target.value })} />
                </div>
                <div className="pt-field">
                  <label>Full Form <span className="pt-required">*</span></label>
                  <input type="text" placeholder="e.g. Artificial Intelligence" value={form.fullForm} onChange={(e) => setForm({ ...form, fullForm: e.target.value })} />
                </div>
              </div>

              <div className="pt-field">
                <label>Description</label>
                <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>

            <div className="pt-form-footer">
              <button type="button" className="pt-btn pt-btn-outline" onClick={() => { resetForm(); setSubTab("list"); }}>Cancel</button>
              <button type="button" className="pt-btn pt-btn-primary" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   FEATURE GROUPS — shared loader + two separate screens
   ════════════════════════════════════════════════════════════ */
function useFeatureGroups() {
  const [featureGroups, setFeatureGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadFeatureGroups = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getFeatureGroups(0, 500);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          setFeatureGroups(res.data.items || []);
        } else {
          setError(extractError(res, "Failed to load feature groups."));
        }
      } catch {
        if (!cancelled) setError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadFeatureGroups();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  return { featureGroups, loading, error, reload: () => setReloadKey((k) => k + 1) };
}

function FeatureGroupsPanel({ featureGroups, loading, error, onRetry, onEdit, selectedId, setSelectedId, notice }) {
  const [groupDetail, setGroupDetail] = useState(null);
  const [groupFeatures, setGroupFeatures] = useState([]);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [detailReloadKey, setDetailReloadKey] = useState(0);

  useEffect(() => {
    if (!selectedId) {
      setGroupDetail(null);
      setGroupFeatures([]);
      setDetailError("");
      return undefined;
    }

    let cancelled = false;

    const loadGroupDetail = async () => {
      setDetailLoading(true);
      setDetailError("");
      try {
        const groupRes = await getFeatureGroupById(selectedId);
        if (cancelled) return;
        if (groupRes?.response_code !== 200 || !groupRes.data) {
          setGroupDetail(null);
          setGroupFeatures([]);
          setDetailError(extractError(groupRes, "Failed to load feature group."));
          return;
        }
        setGroupDetail(groupRes.data);

        const featuresRes = await getFeatures(0, 500, "", groupRes.data.group_code);
        if (cancelled) return;
        if (featuresRes?.response_code === 200 && featuresRes.data) {
          setGroupFeatures(featuresRes.data.items || []);
        } else {
          setGroupFeatures([]);
          setDetailError(extractError(featuresRes, "Failed to load features."));
        }
      } catch {
        if (!cancelled) setDetailError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setDetailLoading(false);
      }
    };

    loadGroupDetail();
    return () => {
      cancelled = true;
    };
  }, [selectedId, detailReloadKey]);

  return (
    <div className="pt-panel">
      {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
      {error && (
        <div className="pt-alert pt-alert-error">
          <span>{error}</span>
          <button type="button" className="pt-alert-action" onClick={onRetry}>
            Retry
          </button>
        </div>
      )}

      <div className="pt-form-card">
        <div className="pt-form-body">
          <div className="pt-group-row">
            <div className="pt-field">
              <label>Feature Group</label>
              <select value={selectedId} disabled={loading} onChange={(e) => setSelectedId(e.target.value)}>
                <option value="">{loading ? "Loading feature groups…" : "Select Feature Group"}</option>
                {featureGroups.map((g) => (
                  <option key={g.feature_group_id} value={g.feature_group_id}>
                    {g.group_code} - {g.group_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-field">
              <label>Description</label>
              <input type="text" value={groupDetail?.group_description || ""} readOnly />
            </div>

            <div className="pt-field pt-group-actions">
              <label>Actions</label>
              <div className="pt-group-actions-btns">
                <button
                  type="button"
                  className="pt-icon-btn"
                  title="Edit"
                  disabled={!groupDetail}
                  onClick={() => onEdit(groupDetail)}
                >
                  ✏️
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedId && detailError && (
        <div className="pt-alert pt-alert-error">
          <span>{detailError}</span>
          <button type="button" className="pt-alert-action" onClick={() => setDetailReloadKey((k) => k + 1)}>
            Retry
          </button>
        </div>
      )}

      {selectedId && <h3 className="pt-group-features-title">Features</h3>}

      {selectedId && (
        <div className="pt-table-wrap">
          <table className="pt-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Feature Name</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {groupFeatures.map((f) => (
                <tr key={f.feature_id}>
                  <td>{f.feature_id}</td>
                  <td>{f.feature_code}</td>
                  <td className="pt-cell-strong">{f.feature_name}</td>
                  <td className="pt-cell-truncate" title={f.feature_description || ""}>{f.feature_description || "—"}</td>
                </tr>
              ))}
              {detailLoading && groupFeatures.length === 0 && (
                <tr>
                  <td colSpan={4} className="pt-empty-row">Loading features…</td>
                </tr>
              )}
              {!detailLoading && !detailError && groupFeatures.length === 0 && (
                <tr>
                  <td colSpan={4} className="pt-empty-row">No features found in this group.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function FeatureGroupForm({ group, onClose, onSaved }) {
  const isEdit = !!group;
  const [form, setForm] = useState({
    id: group?.feature_group_id ?? null,
    name: group?.group_name || "",
    code: group?.group_code ?? "",
    description: group?.group_description || "",
  });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSave = async () => {
    if (!isEdit) {
      onClose();
      return;
    }

    const name = form.name.trim();
    const description = form.description.trim();

    if (!name) {
      setFormError("Group name is required.");
      return;
    }

    const updatePayload = {};
    if (name !== (group.group_name || "").trim()) updatePayload.group_name = name;
    if (description !== (group.group_description || "").trim()) updatePayload.group_description = description;

    if (Object.keys(updatePayload).length === 0) {
      setFormError("No changes to save.");
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      const res = await updateFeatureGroup(group.feature_group_id, {
        ...updatePayload,
        updated_by: Number(sessionStorage.getItem("token")) || 0,
      });
      if (res?.response_code === 200) {
        onSaved(`Feature group "${res.data?.group_name || name}" updated successfully.`);
      } else {
        setFormError(extractError(res, "Failed to update feature group."));
      }
    } catch {
      setFormError("Unable to reach the server. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pt-panel">
      <div className="pt-form-card">
        <div className="pt-form-idbar">
          Feature Group ID: <span>{form.id ?? 0}</span>
        </div>

        <div className="pt-form-body">
          {formError && <div className="pt-alert pt-alert-error">{formError}</div>}

          <div className="pt-field-row">
            <div className="pt-field">
              <label>Group Name <span className="pt-required">*</span></label>
              <input
                type="text"
                placeholder="Group name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="pt-field">
              <label>Group Code <span className="pt-required">*</span></label>
              <input
                type="text"
                placeholder="e.g. 2000"
                className={isEdit ? "pt-input-readonly" : ""}
                value={form.code}
                readOnly={isEdit}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
              />
            </div>
          </div>

          <div className="pt-field">
            <label>Description</label>
            <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
        </div>

        <div className="pt-form-footer">
          <button type="button" className="pt-btn pt-btn-outline" disabled={saving} onClick={onClose}>Cancel</button>
          <button type="button" className="pt-btn pt-btn-primary" disabled={saving} onClick={handleSave}>
            {saving ? "Saving…" : isEdit ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

function FeatureGroupScreen() {
  const { featureGroups, loading, error, reload } = useFeatureGroups();
  const [subTab, setSubTab] = useState("list");
  const [editGroup, setEditGroup] = useState(null);
  const [selectedId, setSelectedId] = useState("");
  const [notice, setNotice] = useState("");

  return (
    <div className="pt-card">
      <SubTabs
        tabs={[
          { key: "list", label: "Feature Group" },
          { key: "form", label: editGroup ? "Update Feature Group" : "Add New Feature Group" },
        ]}
        active={subTab}
        onChange={(k) => {
          if (k === "form") setEditGroup(null);
          setNotice("");
          setSubTab(k);
        }}
      />

      {subTab === "list" && (
        <FeatureGroupsPanel
          featureGroups={featureGroups}
          loading={loading}
          error={error}
          onRetry={reload}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          notice={notice}
          onEdit={(group) => {
            setNotice("");
            setEditGroup(group);
            setSubTab("form");
          }}
        />
      )}

      {subTab === "form" && (
        <FeatureGroupForm
          key={editGroup?.feature_group_id ?? "new"}
          group={editGroup}
          onClose={() => {
            setEditGroup(null);
            setSubTab("list");
          }}
          onSaved={(message) => {
            setNotice(message);
            setEditGroup(null);
            reload();
            setSubTab("list");
          }}
        />
      )}
    </div>
  );
}

const MAPPING_STORAGE_KEY = "orion_template_feature_mapping";

const readSavedMappings = () => {
  try {
    const raw = localStorage.getItem(MAPPING_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
};

const writeSavedMappings = (data) => {
  try {
    localStorage.setItem(MAPPING_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
};

function TemplateFeatureMappingScreen() {
  const { featureGroups: masterGroups, loading: groupsLoading, error: groupsError, reload: reloadGroups } = useFeatureGroups();
  const [templates, setTemplates] = useState([]);
  const [templatesLoading, setTemplatesLoading] = useState(false);
  const [templatesError, setTemplatesError] = useState("");
  const [templatesReloadKey, setTemplatesReloadKey] = useState(0);
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [mappedGroups, setMappedGroups] = useState([]);
  const [mappedSelected, setMappedSelected] = useState([]);
  const [masterSelected, setMasterSelected] = useState([]);
  const [groupFeatureData, setGroupFeatureData] = useState({});
  const [groupFeaturesReloadKey, setGroupFeaturesReloadKey] = useState(0);
  const [notice, setNotice] = useState("");
  const [saveError, setSaveError] = useState("");
  const requestedKeysRef = useRef(new Set());

  useEffect(() => {
    let cancelled = false;

    const loadTemplates = async () => {
      setTemplatesLoading(true);
      setTemplatesError("");
      try {
        const res = await getTemplates(0, 500);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          setTemplates(res.data.items || []);
        } else {
          setTemplatesError(extractError(res, "Failed to load templates."));
        }
      } catch {
        if (!cancelled) setTemplatesError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setTemplatesLoading(false);
      }
    };

    loadTemplates();
    return () => {
      cancelled = true;
    };
  }, [templatesReloadKey]);

  const getGroupKey = (groupCode) => `${selectedTemplateId || "none"}:${groupCode}`;

  useEffect(() => {
    const loadGroupFeatures = async (key, groupCode) => {
      setGroupFeatureData((prev) => ({ ...prev, [key]: { loading: true, error: "", features: [] } }));
      try {
        const res = await getGroupFeaturesForTemplate(groupCode, selectedTemplateId);
        if (res?.response_code === 200 && res.data) {
          const savedStatuses = readSavedMappings()[selectedTemplateId]?.features?.[groupCode] || {};
          const features = (res.data.features || []).map((f) =>
            savedStatuses[f.feature_id] !== undefined ? { ...f, status: savedStatuses[f.feature_id] } : f
          );
          setGroupFeatureData((prev) => ({
            ...prev,
            [key]: { loading: false, error: "", features },
          }));
        } else {
          setGroupFeatureData((prev) => ({
            ...prev,
            [key]: { loading: false, error: extractError(res, "Failed to load features."), features: [] },
          }));
        }
      } catch {
        setGroupFeatureData((prev) => ({
          ...prev,
          [key]: { loading: false, error: "Unable to reach the server. Please try again.", features: [] },
        }));
      }
    };

    mappedGroups.forEach((g) => {
      if (!mappedSelected.includes(g.feature_group_id)) return;
      const key = `${selectedTemplateId || "none"}:${g.group_code}`;
      if (requestedKeysRef.current.has(key)) return;
      requestedKeysRef.current.add(key);
      loadGroupFeatures(key, g.group_code);
    });
  }, [mappedGroups, mappedSelected, selectedTemplateId, groupFeaturesReloadKey]);

  const handleTemplateChange = (value) => {
    requestedKeysRef.current = new Set();
    setGroupFeatureData({});
    setMasterSelected([]);
    setNotice("");
    setSaveError("");
    setSelectedTemplateId(value);
    const saved = value ? readSavedMappings()[value] : null;
    setMappedGroups(saved?.groups || []);
    setMappedSelected(saved?.selectedIds || []);
  };

  const handleSaveMapping = () => {
    if (!selectedTemplateId) return;
    const all = readSavedMappings();
    const previous = all[selectedTemplateId]?.features || {};
    const features = {};
    mappedGroups.forEach((g) => {
      const entry = groupFeatureData[getGroupKey(g.group_code)];
      if (entry && !entry.loading && !entry.error) {
        features[g.group_code] = Object.fromEntries(entry.features.map((f) => [f.feature_id, f.status]));
      } else if (previous[g.group_code]) {
        features[g.group_code] = previous[g.group_code];
      }
    });
    all[selectedTemplateId] = { groups: mappedGroups, selectedIds: mappedSelected, features };
    if (writeSavedMappings(all)) {
      setSaveError("");
      setNotice("Template feature mapping saved successfully.");
    } else {
      setNotice("");
      setSaveError("Unable to save the mapping in this browser.");
    }
  };

  const retryGroupFeatures = (groupCode) => {
    requestedKeysRef.current.delete(getGroupKey(groupCode));
    setGroupFeaturesReloadKey((k) => k + 1);
  };

  const toggleFeatureStatus = (groupCode, featureId) => {
    const key = getGroupKey(groupCode);
    setGroupFeatureData((prev) => {
      const entry = prev[key];
      if (!entry) return prev;
      return {
        ...prev,
        [key]: {
          ...entry,
          features: entry.features.map((f) =>
            f.feature_id === featureId ? { ...f, status: f.status === 1 ? 0 : 1 } : f
          ),
        },
      };
    });
  };

  const selectedGroups = mappedGroups.filter((g) => mappedSelected.includes(g.feature_group_id));

  const mappedIds = new Set(mappedGroups.map((g) => g.feature_group_id));
  const availableGroups = masterGroups.filter((g) => !mappedIds.has(g.feature_group_id));

  const toggleSelection = (id, setSelected) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleItemKeyDown = (e, id, setSelected) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSelection(id, setSelected);
    }
  };

  const moveSelectedToMapped = () => {
    const moving = availableGroups.filter((g) => masterSelected.includes(g.feature_group_id));
    if (moving.length === 0) return;
    setMappedGroups((prev) => [...prev, ...moving]);
    setMasterSelected([]);
  };

  const moveAllToMapped = () => {
    if (availableGroups.length === 0) return;
    setMappedGroups((prev) => [...prev, ...availableGroups]);
    setMasterSelected([]);
  };

  const moveSelectedToMaster = () => {
    if (mappedSelected.length === 0) return;
    setMappedGroups((prev) => prev.filter((g) => !mappedSelected.includes(g.feature_group_id)));
    setMappedSelected([]);
  };

  const moveAllToMaster = () => {
    if (mappedGroups.length === 0) return;
    setMappedGroups([]);
    setMappedSelected([]);
  };

  const renderGroupItems = (groups, selected, setSelected, emptyText) => {
    if (groups.length === 0) {
      return <li className="pt-map-empty">{emptyText}</li>;
    }
    return groups.map((g) => {
      const isSelected = selected.includes(g.feature_group_id);
      return (
        <li
          key={g.feature_group_id}
          role="option"
          aria-selected={isSelected}
          tabIndex={0}
          className={isSelected ? "pt-map-item-selected" : ""}
          onClick={() => toggleSelection(g.feature_group_id, setSelected)}
          onKeyDown={(e) => handleItemKeyDown(e, g.feature_group_id, setSelected)}
        >
          {g.group_name}
        </li>
      );
    });
  };

  return (
    <div className="pt-card">
      <div className="pt-panel">
        {notice && <div className="pt-alert pt-alert-success">{notice}</div>}
        {saveError && <div className="pt-alert pt-alert-error">{saveError}</div>}
        {templatesError && (
          <div className="pt-alert pt-alert-error">
            <span>{templatesError}</span>
            <button type="button" className="pt-alert-action" onClick={() => setTemplatesReloadKey((k) => k + 1)}>
              Retry
            </button>
          </div>
        )}
        {groupsError && (
          <div className="pt-alert pt-alert-error">
            <span>{groupsError}</span>
            <button type="button" className="pt-alert-action" onClick={reloadGroups}>
              Retry
            </button>
          </div>
        )}

        <div className="pt-form-card">
          <div className="pt-form-body">
            <div className="pt-field pt-map-template">
              <label>Template</label>
              <select
                value={selectedTemplateId}
                disabled={templatesLoading}
                onChange={(e) => handleTemplateChange(e.target.value)}
              >
                <option value="">{templatesLoading ? "Loading templates…" : "Select Template"}</option>
                {templates.map((t) => {
                  const id = t.template_id ?? t.id;
                  return (
                    <option key={id} value={id}>
                      {t.template_name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="pt-map-lists">
              <div className="pt-field">
                <label>Feature Group</label>
                <ul className="pt-map-list" role="listbox" aria-multiselectable="true" aria-label="Feature Group">
                  {renderGroupItems(mappedGroups, mappedSelected, setMappedSelected, "No feature groups added.")}
                </ul>
              </div>

              <div className="pt-map-actions">
                <button
                  type="button"
                  className="pt-map-btn"
                  title="Move selected to Master Feature Group"
                  aria-label="Move selected to Master Feature Group"
                  disabled={mappedSelected.length === 0}
                  onClick={moveSelectedToMaster}
                >
                  ›
                </button>
                <button
                  type="button"
                  className="pt-map-btn"
                  title="Move all to Master Feature Group"
                  aria-label="Move all to Master Feature Group"
                  disabled={mappedGroups.length === 0}
                  onClick={moveAllToMaster}
                >
                  »
                </button>
                <button
                  type="button"
                  className="pt-map-btn"
                  title="Move selected to Feature Group"
                  aria-label="Move selected to Feature Group"
                  disabled={masterSelected.length === 0}
                  onClick={moveSelectedToMapped}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="pt-map-btn"
                  title="Move all to Feature Group"
                  aria-label="Move all to Feature Group"
                  disabled={availableGroups.length === 0}
                  onClick={moveAllToMapped}
                >
                  «
                </button>
              </div>

              <div className="pt-field">
                <label>Master Feature Group</label>
                <ul className="pt-map-list" role="listbox" aria-multiselectable="true" aria-label="Master Feature Group">
                  {groupsLoading && availableGroups.length === 0
                    ? <li className="pt-map-empty">Loading feature groups…</li>
                    : renderGroupItems(availableGroups, masterSelected, setMasterSelected, "No feature groups available.")}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-form-footer">
            <button
              type="button"
              className="pt-btn pt-btn-primary"
              disabled={!selectedTemplateId}
              title={!selectedTemplateId ? "Select a template first" : "Save"}
              onClick={handleSaveMapping}
            >
              Save
            </button>
          </div>
        </div>

        <h3 className="pt-group-features-title">Features</h3>

        {selectedGroups.length === 0 && (
          <div className="pt-table-wrap">
            <table className="pt-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Code</th>
                  <th>Feature Name</th>
                  <th>Status</th>
                  <th>Active</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={5} className="pt-empty-row">Select a feature group to view its features.</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {selectedGroups.map((g) => {
          const entry = groupFeatureData[getGroupKey(g.group_code)];
          const features = entry?.features || [];
          const isLoading = !entry || entry.loading;
          return (
            <div key={g.feature_group_id} className="pt-group-features-block">
              <h3 className="pt-group-features-title">
                {g.group_code} - {g.group_name}
              </h3>

              {entry?.error && (
                <div className="pt-alert pt-alert-error">
                  <span>{entry.error}</span>
                  <button type="button" className="pt-alert-action" onClick={() => retryGroupFeatures(g.group_code)}>
                    Retry
                  </button>
                </div>
              )}

              <div className="pt-table-wrap">
                <table className="pt-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Code</th>
                      <th>Feature Name</th>
                      <th>Status</th>
                      <th>Active</th>
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((f) => {
                      const isOn = f.status === 1;
                      return (
                        <tr key={f.feature_id}>
                          <td>{f.feature_id}</td>
                          <td>{f.feature_code}</td>
                          <td className="pt-cell-strong">{f.feature_name}</td>
                          <td>
                            <span className={`pt-badge ${isOn ? "pt-badge-active" : "pt-badge-inactive"}`}>
                              {isOn ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={isOn}
                              aria-label={`${f.feature_name} ${isOn ? "active" : "inactive"}`}
                              className={`pt-switch${isOn ? " on" : ""}`}
                              onClick={() => toggleFeatureStatus(g.group_code, f.feature_id)}
                            />
                          </td>
                        </tr>
                      );
                    })}
                    {isLoading && features.length === 0 && (
                      <tr>
                        <td colSpan={5} className="pt-empty-row">Loading features…</td>
                      </tr>
                    )}
                    {!isLoading && !entry?.error && features.length === 0 && (
                      <tr>
                        <td colSpan={5} className="pt-empty-row">No features found in this group.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FeaturesScreen({ setFeatures }) {
  const { featureGroups } = useFeatureGroups();

  return <FeaturesSection setFeatures={setFeatures} featureGroups={featureGroups} />;
}

/* ════════════════════════════════════════════════════════════
   COPY EDITOR SECTION
   ════════════════════════════════════════════════════════════ */
function CopyEditorSection({ files, setFiles, projects, templates, setProjects, setTemplates }) {
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [projectOptions, setProjectOptions] = useState([]);
  const [templateOptions, setTemplateOptions] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [templatesLoading, setTemplatesLoading] = useState(false);
  const [projectsError, setProjectsError] = useState("");
  const [templatesError, setTemplatesError] = useState("");
  const [projectsReloadKey, setProjectsReloadKey] = useState(0);
  const [templatesReloadKey, setTemplatesReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadNotice, setUploadNotice] = useState("");
  const fileInputRef = useRef(null);

  const projectName = (id) => projects.find((p) => p.id === Number(id))?.name || "—";
  const templateName = (id) => templates.find((t) => t.id === Number(id))?.name || "—";

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      setProjectsLoading(true);
      setProjectsError("");
      try {
        const res = await getProjects(0, 500);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          const items = res.data.items || [];
          setProjectOptions(items);

          // Keep the shared project list in sync so file rows can show project names.
          setProjects((prev) => {
            const next = [...prev];
            items.forEach((p) => {
              const mapped = {
                id: p.project_id,
                name: p.project_name,
                customerId: p.customer_id,
                projectManager: p.project_manager || "",
                description: p.project_description || "",
                createdAt: formatDateTime(p.created_at),
                createdBy: p.created_by,
              };
              const idx = next.findIndex((x) => x.id === mapped.id);
              if (idx === -1) next.push(mapped);
              else next[idx] = { ...next[idx], ...mapped };
            });
            return next;
          });
        } else {
          setProjectsError(extractError(res, "Failed to load projects."));
        }
      } catch {
        if (!cancelled) setProjectsError("Unable to reach the server. Please try again.");
      } finally {
        if (!cancelled) setProjectsLoading(false);
      }
    };

    loadProjects();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectsReloadKey]);

  useEffect(() => {
    if (!selectedProject) {
      setTemplateOptions([]);
      setTemplatesError("");
      setTemplatesLoading(false);
      return undefined;
    }

    let cancelled = false;

    const loadTemplates = async () => {
      setTemplatesLoading(true);
      setTemplatesError("");
      try {
        const res = await getTemplates(0, 500, "", selectedProject);
        if (cancelled) return;
        if (res?.response_code === 200 && res.data) {
          const items = res.data.items || [];
          setTemplateOptions(items);

          // Keep the shared template list in sync so file rows can show template names.
          setTemplates((prev) => {
            const next = [...prev];
            items.forEach((t) => {
              const mapped = {
                id: t.template_id ?? t.id,
                name: t.template_name,
                projectId: t.project_id,
                status: statusLabel(t.template_status),
                description: t.template_description || "",
              };
              const idx = next.findIndex((x) => x.id === mapped.id);
              if (idx === -1) next.push(mapped);
              else next[idx] = { ...next[idx], ...mapped };
            });
            return next;
          });
        } else {
          setTemplateOptions([]);
          setTemplatesError(extractError(res, "Failed to load templates."));
        }
      } catch {
        if (!cancelled) {
          setTemplateOptions([]);
          setTemplatesError("Unable to reach the server. Please try again.");
        }
      } finally {
        if (!cancelled) setTemplatesLoading(false);
      }
    };

    loadTemplates();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject, templatesReloadKey]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return files.filter((f) => {
      const matchesTerm = !term || f.fileName.toLowerCase().includes(term);
      const matchesStatus = !statusFilter || f.status === statusFilter;
      return matchesTerm && matchesStatus;
    });
  }, [files, search, statusFilter]);

  const { pageRows, total, totalPages, safePage, start, end } = paginateData(filtered, page, rowsPerPage);

  const canUpload = !!selectedProject && !!selectedTemplate && !uploading;

  useEffect(() => {
    if (!uploadNotice) return undefined;
    const timer = setTimeout(() => setUploadNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [uploadNotice]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadError("");
    setUploadNotice("");

    if (!file.name.toLowerCase().endsWith(".docx")) {
      setUploadError("Only DOCX files are allowed.");
      return;
    }

    setUploading(true);
    try {
      const res = await uploadCopyEdit(selectedProject, selectedTemplate, file);
      if (res?.response_code === 201 || res?.response_code === 200) {
        const newFile = {
          id: res.data?.job_id ?? nextId(),
          fileName: file.name,
          projectId: Number(selectedProject),
          templateId: Number(selectedTemplate),
          date: todayStr(),
          uploadedBy: currentUser(),
          status: res.data?.status || "In Progress",
          copyEditor: "Unassigned",
        };
        setFiles((prev) => [newFile, ...prev]);
        setUploadNotice(`"${file.name}" uploaded successfully. Job ID: ${res.data?.job_id ?? "—"}`);
      } else {
        setUploadError(extractError(res, "Failed to upload file."));
      }
    } catch {
      setUploadError("Unable to reach the server. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  return (
    <div className="pt-card">
      <div className="pt-panel">
        {projectsError && (
          <div className="pt-alert pt-alert-error">
            <span>{projectsError}</span>
            <button type="button" className="pt-alert-action" onClick={() => setProjectsReloadKey((k) => k + 1)}>
              Retry
            </button>
          </div>
        )}
        {templatesError && (
          <div className="pt-alert pt-alert-error">
            <span>{templatesError}</span>
            <button type="button" className="pt-alert-action" onClick={() => setTemplatesReloadKey((k) => k + 1)}>
              Retry
            </button>
          </div>
        )}
        {uploadNotice && <div className="pt-alert pt-alert-success">{uploadNotice}</div>}
        {uploadError && <div className="pt-alert pt-alert-error">{uploadError}</div>}

        <div className="pt-copyedit-toolbar">
          <div className="pt-field pt-inline-field">
            <label>Project</label>
            <select
              value={selectedProject}
              disabled={projectsLoading}
              onChange={(e) => {
                setSelectedProject(e.target.value);
                setSelectedTemplate("");
              }}
            >
              <option value="">{projectsLoading ? "Loading projects…" : "Select Project"}</option>
              {projectOptions.map((p) => (
                <option key={p.project_id} value={p.project_id}>{p.project_name}</option>
              ))}
            </select>
          </div>
          <div className="pt-field pt-inline-field">
            <label>Template</label>
            <select
              value={selectedTemplate}
              disabled={!selectedProject || templatesLoading}
              onChange={(e) => setSelectedTemplate(e.target.value)}
            >
              <option value="">{templatesLoading ? "Loading templates…" : "Select Template"}</option>
              {templateOptions.map((t) => {
                const id = t.template_id ?? t.id;
                return <option key={id} value={id}>{t.template_name}</option>;
              })}
            </select>
          </div>
          <input ref={fileInputRef} type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden onChange={handleUpload} />
          <button
            type="button"
            className="pt-btn pt-btn-primary"
            disabled={!canUpload}
            title={canUpload ? "Browse a DOCX file from your computer" : "Select a project and template first"}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? "Uploading…" : "Upload File"}
          </button>
        </div>

        <div className="pt-copyedit-filters">
          <SearchBox
            label="Search for file"
            placeholder="Search"
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
          />
          <div className="pt-field pt-status-filter">
            <label>Status</label>
            <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
              <option value="">Filter by status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="pt-table-wrap">
          <table className="pt-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>File</th>
                <th>Project/Template</th>
                <th>Date</th>
                <th>Uploaded By</th>
                <th>Status</th>
                <th>Copy Editor</th>
                <th className="pt-col-actions">Action</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((f) => (
                <tr key={f.id}>
                  <td>{f.id}</td>
                  <td className="pt-cell-link">{f.fileName}</td>
                  <td>{projectName(f.projectId)} / {templateName(f.templateId)}</td>
                  <td>{f.date}</td>
                  <td>{f.uploadedBy}</td>
                  <td><StatusBadge status={f.status} /></td>
                  <td>{f.copyEditor}</td>
                  <td className="pt-col-actions">
                    <button className="pt-icon-btn" title="Delete" onClick={() => handleDelete(f.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
              {pageRows.length === 0 && (
                <tr>
                  <td colSpan={8} className="pt-empty-row">No files found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <PaginationBar page={safePage} setPage={setPage} rowsPerPage={rowsPerPage} setRowsPerPage={setRowsPerPage} total={total} totalPages={totalPages} start={start} end={end} />
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   SEED DATA
   ════════════════════════════════════════════════════════════ */
const seedProjects = [
  { id: 101, name: "AI in Publishing", customerId: 1, projectManager: "John Doe", description: "Flagship AI publishing guide", createdAt: "03 Jul 2026", createdBy: "admin@orion.com" },
  { id: 102, name: "Cloud Essentials", customerId: 2, projectManager: "Jane Smith", description: "Cloud computing course material", createdAt: "29 Jun 2026", createdBy: "admin@orion.com" },
];

const seedUsers = [
  { id: 401, name: "Sara Lee", email: "sara.lee@orion.com", contact: "9812345670", role: "Copy Editor", status: "Active", createdAt: "01 Jul 2026", createdBy: "admin@orion.com" },
  { id: 402, name: "Mike Johnson", email: "mike.johnson@orion.com", contact: "9812345671", role: "Editor", status: "Active", createdAt: "28 Jun 2026", createdBy: "admin@orion.com" },
];

const seedFeatures = [
  { id: 601, name: "Alt Text Validation", group: "Accessibility", description: "Checks for missing alt text on images", status: "Active", createdAt: "02 Jul 2026", createdBy: "admin@orion.com" },
  { id: 602, name: "Heading Structure Check", group: "Formatting", description: "Validates heading hierarchy", status: "Active", createdAt: "01 Jul 2026", createdBy: "admin@orion.com" },
];

const seedAbbreviations = [
  { id: 701, shortForm: "AI", fullForm: "Artificial Intelligence", description: "Used across technical content", createdAt: "30 Jun 2026", createdBy: "admin@orion.com" },
  { id: 702, shortForm: "EPUB", fullForm: "Electronic Publication", description: "Standard eBook format", createdAt: "29 Jun 2026", createdBy: "admin@orion.com" },
];

const seedFiles = [
  { id: 801, fileName: "chapter-01-draft.docx", projectId: 101, templateId: 201, date: "05 Jul 2026", uploadedBy: "admin@orion.com", status: "In Progress", copyEditor: "Sara Lee" },
];

/* ════════════════════════════════════════════════════════════
   MAIN EDITOR+ PAGE
   ════════════════════════════════════════════════════════════ */
const EDITOR_PAGES = [
  {
    key: "customers",
    label: "Customer",
    Icon: IconCustomers,
    title: "Customers",
    subtitle: "Create and browse the customer accounts that your projects belong to.",
  },
  {
    key: "projects",
    label: "Project",
    Icon: IconProjects,
    title: "Projects",
    subtitle: "Manage active engagements and link them to customers.",
  },
  {
    key: "templates",
    label: "Template",
    Icon: IconTemplates,
    title: "Templates",
    subtitle: "Manage template layouts and their designs.",
  },
  {
    key: "feature",
    label: "Feature",
    Icon: IconFeatureGroup,
    children: [
      {
        key: "featuregroups",
        label: "Feature Group",
        title: "Feature Group",
        subtitle: "Manage feature groups.",
      },
      {
        key: "features",
        label: "Features",
        title: "Features",
        subtitle: "Manage features.",
      },
      {
        key: "templatefeaturemapping",
        label: "Template Feature Mapping",
        title: "Template Feature Mapping",
        subtitle: "Map features to templates.",
      },
    ],
  },
  {
    key: "abbreviations",
    label: "Abbreviations",
    Icon: IconAbbreviations,
    title: "Abbreviations",
    subtitle: "Manage abbreviations.",
  },
  {
    key: "users",
    label: "User",
    Icon: IconUsers,
    title: "Users",
    subtitle: "Manage team members and their roles for content editing.",
  },
  {
    key: "copyedit",
    label: "Copy Edit",
    Icon: IconCopyEdit,
    title: "Copy Edit",
    subtitle: "Upload files against a project and template and track them through review.",
  },
];

export default function Editor() {
  const navigate = useNavigate();
  const userIsAdmin = isAdmin();
  const [activeTab, setActiveTab] = useState(userIsAdmin ? "customers" : "copyedit");
  const [expandedGroups, setExpandedGroups] = useState({});

  const [projects, setProjects] = useState(seedProjects);
  const [templates, setTemplates] = useState([]);
  const [users, setUsers] = useState(seedUsers);
  const [, setFeatures] = useState(seedFeatures);
  const [abbreviations, setAbbreviations] = useState(seedAbbreviations);
  const [files, setFiles] = useState(seedFiles);

  // Non-admin users only get the Copy Edit page — Customer, Project,
  // Template, Feature Group and User management stay admin-only.
  const pages = userIsAdmin ? EDITOR_PAGES : EDITOR_PAGES.filter((p) => p.key === "copyedit");
  const flatPages = pages.flatMap((p) => p.children || [p]);
  const currentPage = flatPages.find((p) => p.key === activeTab) || flatPages[0];

  const handleGroupClick = (group) => {
    const isOpen = !!expandedGroups[group.key];
    setExpandedGroups((prev) => ({ ...prev, [group.key]: !isOpen }));
    if (!isOpen && !group.children.some((c) => c.key === activeTab)) {
      setActiveTab(group.children[0].key);
    }
  };

  return (
    <div className="editor-page">
      {/* ── Sidebar ──────────────────────────────────────────── */}
      <aside className="editor-sidebar">
        <div className="editor-logo">
          <div className="editor-logo-mark">O</div>
          <div className="editor-logo-text">
            <span>ORION</span>
            <small>AI-Powered Editing</small>
          </div>
        </div>

        <nav className="editor-nav">
          <p className="editor-nav-label">EDITOR+</p>
          {pages.map((page) => {
            const { key, label, Icon, children } = page;

            if (children) {
              const isOpen = !!expandedGroups[key];
              const hasActiveChild = children.some((c) => c.key === activeTab);
              return (
                <div key={key}>
                  <div
                    className={`editor-nav-item${hasActiveChild ? " parent-active" : ""}`}
                    onClick={() => handleGroupClick(page)}
                    aria-expanded={isOpen}
                  >
                    <span className="editor-nav-icon"><Icon /></span>
                    <span>{label}</span>
                    <span className={`editor-nav-chevron${isOpen ? " open" : ""}`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>

                  {isOpen && (
                    <div className="editor-nav-sub">
                      {children.map((child) => (
                        <div
                          key={child.key}
                          className={`editor-nav-item editor-nav-subitem${activeTab === child.key ? " active" : ""}`}
                          onClick={() => setActiveTab(child.key)}
                        >
                          <span>{child.label}</span>
                          {activeTab === child.key && <span className="editor-nav-dot"></span>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div
                key={key}
                className={`editor-nav-item${activeTab === key ? " active" : ""}`}
                onClick={() => setActiveTab(key)}
              >
                <span className="editor-nav-icon"><Icon /></span>
                <span>{label}</span>
                {activeTab === key && <span className="editor-nav-dot"></span>}
              </div>
            );
          })}
        </nav>

        <div className="editor-sidebar-footer">
          <div className="editor-user-section">
            <p className="editor-user-email">{sessionStorage.getItem("userEmail")}</p>
            <button className="editor-back-btn" onClick={() => navigate("/")} title="Back to Home">
              <span className="editor-back-icon">←</span>
              <span className="editor-back-label">Back</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────── */}
      <main className={`editor-main${activeTab === "templatefeaturemapping" ? " pt-map-page" : ""}`}>
        <div className="editor-container">
          <div className="publish-header">
            <h1 className="publish-title">{currentPage.title}</h1>
            <p className="publish-subtitle">{currentPage.subtitle}</p>
          </div>

          <div className="pt-section-content" key={activeTab}>
            {activeTab === "customers" && <CustomersSection />}

            {activeTab === "projects" && <ProjectsSection setProjects={setProjects} />}

            {activeTab === "templates" && (
              <TemplatesSection setTemplates={setTemplates} setProjects={setProjects} />
            )}

            {activeTab === "featuregroups" && <FeatureGroupScreen />}

            {activeTab === "features" && <FeaturesScreen setFeatures={setFeatures} />}

            {activeTab === "templatefeaturemapping" && <TemplateFeatureMappingScreen />}

            {activeTab === "abbreviations" && (
              <AbbreviationsSection abbreviations={abbreviations} setAbbreviations={setAbbreviations} />
            )}

            {activeTab === "users" && <UsersSection users={users} setUsers={setUsers} />}

            {activeTab === "copyedit" && (
              <CopyEditorSection
                files={files}
                setFiles={setFiles}
                projects={projects}
                templates={templates}
                setProjects={setProjects}
                setTemplates={setTemplates}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}