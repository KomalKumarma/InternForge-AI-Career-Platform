import { useEffect, useRef, useState } from "react";
import api from "../services/api";
import "./ResumeAnalysisPanel.css";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const EMPTY_DATA = {
  personal_info: {},
  summary: "",
  skills: { technical_skills: [], soft_skills: [], tools_frameworks: [] },
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  career_recommendation: ""
};

const PERSONAL_FIELDS = [
  ["name", "Full name"],
  ["email", "Email address"],
  ["phone", "Phone number"],
  ["location", "Location"],
  ["linkedin", "LinkedIn profile"],
  ["github", "GitHub profile"],
  ["portfolio", "Portfolio website"]
];

const EXPERTISE_TERMS = [
  ["AI & machine learning", ["machine learning", "deep learning", "tensorflow", "pytorch", "llm", "artificial intelligence"]],
  ["Web development", ["react", "javascript", "typescript", "html", "css", "node", "web"]],
  ["Data & analytics", ["data", "sql", "pandas", "numpy", "analytics"]],
  ["Cloud & infrastructure", ["aws", "azure", "gcp", "cloud", "docker", "kubernetes"]],
  ["Backend development", ["fastapi", "django", "flask", "java", "python", "api", "backend"]]
];

function toList(value) {
  if (Array.isArray(value)) return value;
  return typeof value === "string" && value.trim() ? [value] : [];
}

function parseList(value) {
  return value.split(/[,\n;|]+/).map((item) => item.trim()).filter(Boolean);
}

function hasValue(value) {
  if (Array.isArray(value)) return value.some(hasValue);
  if (value && typeof value === "object") return Object.values(value).some(hasValue);
  return typeof value === "string" ? Boolean(value.trim()) : Boolean(value);
}

function formatFileSize(bytes) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function updateArrayItem(items, index, field, value, parseAsList = false) {
  return items.map((item, itemIndex) => {
    if (itemIndex !== index) return item;
    return { ...item, [field]: parseAsList ? parseList(value) : value };
  });
}

function EditableInput({ label, value, onChange, multiline = false }) {
  const fieldValue = typeof value === "string" ? value : "";
  const commonProps = {
    value: fieldValue,
    onChange: (event) => onChange(event.target.value),
    placeholder: `Add ${label.toLowerCase()}`
  };

  return (
    <label className="resume-field">
      <span>{label}</span>
      {multiline ? <textarea {...commonProps} rows={3} /> : <input {...commonProps} />}
    </label>
  );
}

function EditableListEditor({ label, values, onChange }) {
  return (
    <EditableInput
      label={label}
      value={toList(values).join(", ")}
      onChange={(value) => onChange(parseList(value))}
      multiline
    />
  );
}

function ResumeUploadArea({
  file,
  dragging,
  uploading,
  uploadPercent,
  onChoose,
  onDrop,
  onDragOver,
  onDragLeave,
  onRemove,
  onUpload,
  onCancel
}) {
  const inputRef = useRef(null);

  return (
    <div
      className={`resume-upload-area ${dragging ? "is-dragging" : ""}`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
    >
      <input
        ref={inputRef}
        className="resume-file-input"
        type="file"
        accept=".pdf,.docx"
        aria-label="Select a PDF or DOCX resume"
        onChange={(event) => {
          onChoose(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <span className="resume-upload-icon" aria-hidden="true">↑</span>
      <h3>{file ? "Resume ready to analyze" : "Drop your resume here"}</h3>
      <p>PDF or DOCX · 10 MB maximum. Your real resume is sent to the existing secure parser.</p>
      {file ? (
        <div className="resume-selected-file">
          <span aria-hidden="true">▤</span>
          <strong>{file.name}</strong>
          <span>{formatFileSize(file.size)}</span>
          <button type="button" onClick={onRemove} disabled={uploading}>Remove</button>
        </div>
      ) : (
        <button type="button" className="resume-browse-button" onClick={() => inputRef.current?.click()}>
          Browse files
        </button>
      )}
      {uploading && (
        <div className="resume-upload-progress" role="status" aria-live="polite">
          <div className="resume-progress-track">
            <span style={{ width: `${uploadPercent}%` }} />
          </div>
          <span>{uploadPercent < 100 ? `Uploading ${uploadPercent}%` : "Extracting resume information…"}</span>
        </div>
      )}
      {file && !uploading && (
        <div className="resume-upload-actions">
          <button type="button" className="resume-browse-button resume-browse-secondary" onClick={() => inputRef.current?.click()}>
            Replace file
          </button>
          <button type="button" className="resume-analyze-button" onClick={onUpload}>
            Extract information <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
      {onCancel && !uploading && (
        <button type="button" className="resume-cancel-replace" onClick={onCancel}>Cancel replacement</button>
      )}
    </div>
  );
}

export default function ResumeAnalysisPanel() {
  const [resumeMeta, setResumeMeta] = useState(null);
  const [draftData, setDraftData] = useState(null);
  const [file, setFile] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [replaceMode, setReplaceMode] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const data = draftData || EMPTY_DATA;
  const personalInfo = data.personal_info || {};
  const skills = data.skills || {};
  const technicalSkills = toList(skills.technical_skills);
  const toolsFrameworks = toList(skills.tools_frameworks);
  const softSkills = toList(skills.soft_skills);
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = toList(data.certifications);

  useEffect(() => {
    let active = true;

    const loadLatestResume = async () => {
      setInitialLoading(true);
      setError("");
      try {
        const resumesResponse = await api.get("/resumes/my");
        const resumes = Array.isArray(resumesResponse.data) ? resumesResponse.data : [];
        const latest = resumes.find((resume) => resume.is_active) || resumes[0];
        if (!latest) {
          if (active) {
            setResumeMeta(null);
            setDraftData(null);
          }
          return;
        }

        const extractionResponse = await api.get(`/resumes/${latest.id}/deep-extract`);
        if (active) {
          setResumeMeta({
            id: latest.id,
            filename: extractionResponse.data.filename || latest.filename,
            uploaded_at: extractionResponse.data.uploaded_at,
            is_active: extractionResponse.data.is_active
          });
          setDraftData({ ...EMPTY_DATA, ...(extractionResponse.data.data || {}) });
        }
      } catch (loadError) {
        if (active) setError(loadError.response?.data?.detail || "Your resume analysis could not be loaded.");
      } finally {
        if (active) setInitialLoading(false);
      }
    };

    loadLatestResume();
    return () => {
      active = false;
    };
  }, []);

  const checks = [
    ["Name", personalInfo.name],
    ["Email", personalInfo.email],
    ["Phone number", personalInfo.phone],
    ["Location", personalInfo.location],
    ["LinkedIn profile", personalInfo.linkedin],
    ["GitHub profile", personalInfo.github],
    ["Portfolio website", personalInfo.portfolio],
    ["Education", education],
    ["Technical skills", technicalSkills],
    ["Experience", experience],
    ["Projects", projects],
    ["Certifications", certifications]
  ];
  const missingItems = checks.filter(([, value]) => !hasValue(value)).map(([label]) => label);
  const completenessItems = [
    ["Personal information", PERSONAL_FIELDS.some(([key]) => hasValue(personalInfo[key]))],
    ["Education", hasValue(education)],
    ["Technical skills", hasValue(technicalSkills)],
    ["Experience", hasValue(experience)],
    ["Projects", hasValue(projects)],
    ["Certifications", hasValue(certifications)]
  ];

  const searchableSkills = [...technicalSkills, ...toolsFrameworks].join(" ").toLowerCase();
  const expertiseAreas = EXPERTISE_TERMS
    .filter(([, terms]) => terms.some((term) => searchableSkills.includes(term)))
    .map(([label]) => label);

  const chooseFile = (selectedFile) => {
    setError("");
    setNotice("");
    if (!selectedFile) return;
    const extension = selectedFile.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "docx"].includes(extension)) {
      setFile(null);
      setError("Unsupported file type. Please choose a PDF or DOCX resume.");
      return;
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      setFile(null);
      setError("This file is larger than 10 MB. Please choose a smaller resume.");
      return;
    }
    if (selectedFile.size === 0) {
      setFile(null);
      setError("The selected file is empty. Choose a PDF or DOCX with resume content.");
      return;
    }
    setFile(selectedFile);
  };

  const uploadResume = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);
    setUploadPercent(0);
    setError("");
    setNotice("");
    try {
      const response = await api.post("/resumes/upload", formData, {
        onUploadProgress: (event) => {
          if (event.total) setUploadPercent(Math.min(100, Math.round((event.loaded / event.total) * 100)));
        }
      });
      setResumeMeta({
        id: response.data.id,
        filename: response.data.filename,
        is_active: true
      });
      setDraftData({ ...EMPTY_DATA, ...(response.data.parsed_data || {}) });
      setFile(null);
      setReplaceMode(false);
      setNotice("Resume information extracted. Review each field and correct anything that needs updating.");
    } catch (uploadError) {
      setError(uploadError.response?.data?.detail || "The resume could not be uploaded or analyzed. Please try again.");
    } finally {
      setUploading(false);
      setUploadPercent(0);
    }
  };

  const saveExtraction = async () => {
    if (!resumeMeta?.id || !draftData) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await api.put(`/resumes/${resumeMeta.id}/deep-extract`, {
        personal_info: draftData.personal_info || {},
        summary: draftData.summary || "",
        skills: draftData.skills || {},
        experience: draftData.experience || [],
        education: draftData.education || [],
        projects: draftData.projects || [],
        certifications: draftData.certifications || [],
        career_recommendation: draftData.career_recommendation || ""
      });
      setDraftData({ ...EMPTY_DATA, ...(response.data.data || {}) });
      setNotice("Your reviewed resume information has been saved.");
    } catch (saveError) {
      setError(saveError.response?.data?.detail || "Changes could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const removeResume = async () => {
    if (!resumeMeta?.id || !window.confirm("Remove this resume and its saved analysis?")) return;
    setRemoving(true);
    setError("");
    setNotice("");
    try {
      await api.delete(`/resumes/${resumeMeta.id}`);
      setResumeMeta(null);
      setDraftData(null);
      setNotice("Resume removed. You can upload another file whenever you are ready.");
    } catch (removeError) {
      setError(removeError.response?.data?.detail || "The resume could not be removed.");
    } finally {
      setRemoving(false);
    }
  };

  const updatePersonalInfo = (field, value) => {
    setDraftData((current) => ({
      ...current,
      personal_info: { ...(current?.personal_info || {}), [field]: value }
    }));
  };

  const updateSkills = (field, value) => {
    setDraftData((current) => ({
      ...current,
      skills: { ...(current?.skills || {}), [field]: value }
    }));
  };

  const updateList = (section, index, field, value, parseAsList = false) => {
    setDraftData((current) => ({
      ...current,
      [section]: updateArrayItem(current?.[section] || [], index, field, value, parseAsList)
    }));
  };

  const removeListItem = (section, index) => {
    setDraftData((current) => ({
      ...current,
      [section]: (current?.[section] || []).filter((_, itemIndex) => itemIndex !== index)
    }));
  };

  const addListItem = (section, value) => {
    setDraftData((current) => ({
      ...current,
      [section]: [...(current?.[section] || []), value]
    }));
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files?.[0]);
  };

  const renderedAdditionalInfo = data.additional_information || {};
  const additionalLabels = [
    ["Achievements", renderedAdditionalInfo.achievements || data.achievements],
    ["Internships", renderedAdditionalInfo.internships || data.internships],
    ["Research experience", renderedAdditionalInfo.research_experience || data.research_experience],
    ["Extracurricular activities", renderedAdditionalInfo.extracurricular_activities || data.extracurricular_activities]
  ];

  return (
    <section className="resume-planning-panel" aria-labelledby="resume-planning-title">
      <div className="resume-panel-heading">
        <div>
          <span className="resume-panel-kicker">Resume analysis</span>
          <h2 id="resume-planning-title">Know what your resume <em>actually says.</em></h2>
          <p>Upload a PDF or DOCX to extract your profile, check completeness, and review every field before saving.</p>
        </div>
        {resumeMeta?.filename && <span className="resume-file-badge">{resumeMeta.filename}</span>}
      </div>

      {error && <div className="resume-panel-alert is-error" role="alert">{error}</div>}
      {notice && <div className="resume-panel-alert is-success" role="status">{notice}</div>}

      {initialLoading ? (
        <div className="resume-panel-loading" role="status">Loading your saved resume…</div>
      ) : !draftData || replaceMode ? (
        <ResumeUploadArea
          file={file}
          dragging={dragging}
          uploading={uploading}
          uploadPercent={uploadPercent}
          onChoose={chooseFile}
          onDrop={handleDrop}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false);
          }}
          onRemove={() => setFile(null)}
          onUpload={uploadResume}
          onCancel={draftData ? () => { setReplaceMode(false); setFile(null); } : null}
        />
      ) : (
        <>
          <div className="resume-extraction-note">
            <span aria-hidden="true">✓</span>
            Extracted fields are shown for your review. AI-generated summaries or suggestions are labelled separately; verify facts against your original file.
          </div>

          <div className="resume-summary-grid">
            <div className="resume-profile-summary">
              <span className="resume-summary-label">Candidate profile</span>
              <h3>{personalInfo.name || "Name not detected"}</h3>
              <p>{personalInfo.email || "Email not detected"}</p>
              {data.summary && <blockquote><strong>AI-generated summary · review</strong>{data.summary}</blockquote>}
            </div>
            <div className="resume-summary-metric"><strong>{new Set([...technicalSkills, ...toolsFrameworks, ...softSkills]).size}</strong><span>Skills detected</span></div>
            <div className="resume-summary-metric"><strong>{projects.length}</strong><span>Projects</span></div>
            <div className="resume-summary-metric"><strong>{certifications.length}</strong><span>Certifications</span></div>
          </div>

          <div className="resume-analysis-grid">
            <section className="resume-completeness-card">
              <div className="resume-subsection-heading">
                <div><h3>Resume completeness</h3><p>Sections detected in this file</p></div>
                <strong>{completenessItems.filter(([, present]) => present).length}/{completenessItems.length}</strong>
              </div>
              <div className="resume-completeness-list">
                {completenessItems.map(([label, present]) => (
                  <div className={present ? "is-present" : "is-missing"} key={label}>
                    <span aria-hidden="true">{present ? "✓" : "−"}</span>{label}
                    <small>{present ? "Found" : "Not found"}</small>
                  </div>
                ))}
              </div>
              {missingItems.length > 0 && (
                <p className="resume-missing-note">Missing or undetected: {missingItems.join(", ")}</p>
              )}
            </section>

            <section className="resume-insights-card">
              <div className="resume-subsection-heading">
                <div><h3>Resume insights</h3><p>Extracted evidence and suggestions are separated</p></div>
                <span className="resume-suggestion-badge">Review suggestions</span>
              </div>
              <div className="resume-insight-group">
                <strong>Skills found in the document</strong>
                <p>{[...technicalSkills, ...toolsFrameworks].slice(0, 6).join(", ") || "No technical skills were extracted."}</p>
              </div>
              <div className="resume-insight-group">
                <strong>Areas represented by extracted skills</strong>
                <p>{expertiseAreas.join(", ") || "No expertise area could be identified from the extracted skills."}</p>
              </div>
              <div className="resume-insight-group">
                <strong>Experience evidence</strong>
                <p>{experience.length ? `${experience.length} experience ${experience.length === 1 ? "entry" : "entries"} listed; no experience level inferred.` : "No experience entries were extracted from the file."}</p>
              </div>
              <div className="resume-insight-group">
                <strong>Projects found</strong>
                <p>{projects.map((project) => project.title).filter(Boolean).join(", ") || "No project names were extracted."}</p>
              </div>
              <div className="resume-insight-group">
                <strong>Education summary</strong>
                <p>{education.map((item) => [item.degree, item.institution, item.year].filter(Boolean).join(" · ")).filter(Boolean).join("; ") || "No education entries were extracted."}</p>
              </div>
              <div className="resume-insight-group">
                <strong>Skills you could highlight · extracted facts</strong>
                <p>{[...technicalSkills, ...toolsFrameworks].slice(0, 6).join(", ") || "No technical skills were extracted."}</p>
              </div>
              <div className="resume-suggestions">
                <strong>Suggestions — not extracted facts</strong>
                <ul>
                  {missingItems.length > 0 && <li>Review whether to add the missing details above, if they apply to you.</li>}
                  {projects.length > 0 && <li>Consider adding measurable outcomes to project descriptions if you have them.</li>}
                  {!data.summary && <li>Add a short professional summary if it would help explain your career goals.</li>}
                  {data.career_recommendation && <li>AI role suggestions to review: {data.career_recommendation}</li>}
                  {missingItems.length === 0 && projects.length === 0 && data.summary && !data.career_recommendation && (
                    <li>Review the extracted information and tailor the details to each internship application.</li>
                  )}
                </ul>
              </div>
            </section>
          </div>

          <div className="resume-editable-sections">
            <div className="resume-editable-heading">
              <div><h3>Extracted information</h3><p>Edit any field, then save the reviewed details.</p></div>
              <div className="resume-edit-actions">
                <button
                  type="button"
                  className="resume-browse-button resume-browse-secondary"
                  disabled={removing || saving}
                  onClick={() => { setReplaceMode(true); setFile(null); setError(""); setNotice(""); }}
                >
                  Replace resume
                </button>
                <button type="button" className="resume-remove-button" disabled={removing || saving} onClick={removeResume}>
                  {removing ? "Removing…" : "Remove resume"}
                </button>
                <button type="button" className="resume-save-button" disabled={saving || removing} onClick={saveExtraction}>
                  {saving ? "Saving…" : "Save reviewed information"}
                </button>
              </div>
            </div>

            <details className="resume-info-section" open>
              <summary>Personal information</summary>
              <div className="resume-field-grid">
                {PERSONAL_FIELDS.map(([key, label]) => (
                  <EditableInput key={key} label={label} value={personalInfo[key] || ""} onChange={(value) => updatePersonalInfo(key, value)} />
                ))}
              </div>
            </details>

            <details className="resume-info-section">
              <summary>Education <span>{education.length} entries</span></summary>
              {education.map((item, index) => (
                <div className="resume-entry-editor" key={`education-${index}`}>
                  <div className="resume-entry-heading"><strong>Education {index + 1}</strong><button type="button" onClick={() => removeListItem("education", index)}>Remove</button></div>
                  <div className="resume-field-grid">
                    {["institution", "degree", "year", "score"].map((field) => (
                      <EditableInput key={field} label={field === "year" ? "Graduation year / dates" : field[0].toUpperCase() + field.slice(1)} value={item[field] || ""} onChange={(value) => updateList("education", index, field, value)} />
                    ))}
                    <EditableInput label="Relevant coursework" value={toList(item.coursework || item.relevant_coursework).join(", ")} onChange={(value) => updateList("education", index, "coursework", parseList(value))} />
                  </div>
                </div>
              ))}
              <button type="button" className="resume-add-entry" onClick={() => addListItem("education", { institution: "", degree: "", year: "", score: "", coursework: [] })}>+ Add education entry</button>
            </details>

            <details className="resume-info-section">
              <summary>Technical skills</summary>
              <div className="resume-field-grid">
                <EditableListEditor label="Programming languages / technical skills" values={technicalSkills} onChange={(value) => updateSkills("technical_skills", value)} />
                <EditableListEditor label="Frameworks, libraries, databases, cloud & tools" values={toolsFrameworks} onChange={(value) => updateSkills("tools_frameworks", value)} />
                <EditableListEditor label="Soft skills" values={softSkills} onChange={(value) => updateSkills("soft_skills", value)} />
              </div>
            </details>

            <details className="resume-info-section">
              <summary>Experience <span>{experience.length} entries</span></summary>
              {experience.map((item, index) => (
                <div className="resume-entry-editor" key={`experience-${index}`}>
                  <div className="resume-entry-heading"><strong>Experience {index + 1}</strong><button type="button" onClick={() => removeListItem("experience", index)}>Remove</button></div>
                  <div className="resume-field-grid">
                    {["company", "role", "duration", "location"].map((field) => (
                      <EditableInput key={field} label={field[0].toUpperCase() + field.slice(1)} value={item[field] || ""} onChange={(value) => updateList("experience", index, field, value)} />
                    ))}
                    <EditableListEditor label="Responsibilities and achievements" values={item.bullets} onChange={(value) => updateList("experience", index, "bullets", value)} />
                  </div>
                </div>
              ))}
              <button type="button" className="resume-add-entry" onClick={() => addListItem("experience", { company: "", role: "", duration: "", location: "", bullets: [] })}>+ Add experience</button>
            </details>

            <details className="resume-info-section">
              <summary>Projects <span>{projects.length} entries</span></summary>
              {projects.map((item, index) => (
                <div className="resume-entry-editor" key={`project-${index}`}>
                  <div className="resume-entry-heading"><strong>Project {index + 1}</strong><button type="button" onClick={() => removeListItem("projects", index)}>Remove</button></div>
                  <div className="resume-field-grid">
                    <EditableInput label="Project name" value={item.title || item.name || ""} onChange={(value) => updateList("projects", index, "title", value)} />
                    <EditableInput label="Project links" value={item.link || ""} onChange={(value) => updateList("projects", index, "link", value)} />
                    <EditableListEditor label="Technologies used" values={item.tech_stack || item.technologies} onChange={(value) => updateList("projects", index, "tech_stack", value)} />
                    <EditableInput label="Project description" value={item.description || ""} onChange={(value) => updateList("projects", index, "description", value)} multiline />
                  </div>
                </div>
              ))}
              <button type="button" className="resume-add-entry" onClick={() => addListItem("projects", { title: "", description: "", tech_stack: [], link: "" })}>+ Add project</button>
            </details>

            <details className="resume-info-section">
              <summary>Certifications <span>{certifications.length} entries</span></summary>
              <EditableListEditor label="Certification names" values={certifications} onChange={(value) => setDraftData((current) => ({ ...current, certifications: value }))} />
            </details>

            <details className="resume-info-section">
              <summary>Additional information</summary>
              <div className="resume-additional-grid">
                {additionalLabels.map(([label, value]) => (
                  <div key={label}>
                    <strong>{label}</strong>
                    <p>{toList(value).join(", ") || "Not detected in the uploaded resume."}</p>
                  </div>
                ))}
              </div>
            </details>

            <details className="resume-info-section">
              <summary>Summary, experience, and AI role suggestions</summary>
              <div className="resume-field-grid">
                <div className="resume-summary-evidence">
                  <strong>Experience summary</strong>
                  <p>{experience.map((item) => [item.role, item.company, item.duration].filter(Boolean).join(" · ")).filter(Boolean).join("; ") || "No experience entries were extracted."}</p>
                </div>
                <EditableInput
                  label="AI-generated summary — verify before using"
                  value={data.summary || ""}
                  onChange={(value) => setDraftData((current) => ({ ...current, summary: value }))}
                  multiline
                />
                <EditableInput
                  label="AI role suggestions — suggestions, not qualifications"
                  value={data.career_recommendation || ""}
                  onChange={(value) => setDraftData((current) => ({ ...current, career_recommendation: value }))}
                  multiline
                />
              </div>
            </details>
          </div>
        </>
      )}
    </section>
  );
}
