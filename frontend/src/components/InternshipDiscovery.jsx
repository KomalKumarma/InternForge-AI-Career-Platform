import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const CATEGORY_DEFINITIONS = [
  {
    label: "AI & Machine Learning",
    terms: ["artificial intelligence", "machine learning", "deep learning", " ai ", "llm"]
  },
  {
    label: "Data Science & Analytics",
    terms: ["data science", "data analytics", "data analyst", "analytics"]
  },
  {
    label: "Web Development",
    terms: ["web development", "frontend", "front-end", "full stack", "full-stack", "web developer"]
  },
  {
    label: "Cloud Computing & DevOps",
    terms: ["cloud", "devops", "site reliability", "infrastructure"]
  },
  {
    label: "Software Development",
    terms: ["software engineering", "software development", "backend", "back-end", "mobile development"]
  }
];

const getJobKey = (job) => {
  const id = job?.id;
  if (id !== undefined && id !== null) return `id:${id}`;
  return `title:${String(job?.title || "").trim().toLowerCase()}|company:${String(job?.company || "").trim().toLowerCase()}`;
};

function deduplicateInternships(internships) {
  const seenIds = new Set();
  const seenListings = new Set();

  return internships.filter((job) => {
    const key = getJobKey(job);
    const listingKey = `${String(job?.title || "").trim().toLowerCase()}|${String(job?.company || "").trim().toLowerCase()}`;
    if (seenIds.has(key) || (job?.title && job?.company && seenListings.has(listingKey))) return false;
    seenIds.add(key);
    if (job?.title && job?.company) seenListings.add(listingKey);
    return true;
  });
}

function getCategory(job) {
  const categorySource = `${job?.domain || ""} ${job?.title || ""}`.trim().toLowerCase();
  if (!categorySource) return "Other Available Internships";

  const normalized = ` ${categorySource.replace(/[^a-z0-9+#.-]+/g, " ")} `;
  return CATEGORY_DEFINITIONS.find((category) =>
    category.terms.some((term) => normalized.includes(term))
  )?.label || "Other Available Internships";
}

function splitSkills(skills) {
  if (Array.isArray(skills)) return skills.map((skill) => String(skill).trim()).filter(Boolean);
  if (typeof skills !== "string") return [];
  return skills.split(/[,;|/\n]+/).map((skill) => skill.trim()).filter(Boolean);
}

function validExternalUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function InternshipCard({ internship, onViewDetails }) {
  const company = internship.company || "Company details unavailable";
  const logo = validExternalUrl(internship.company_logo_url || internship.logo_url);
  const skills = splitSkills(internship.required_skills);

  return (
    <article className="internship-card">
      <button
        type="button"
        className="internship-card-content"
        onClick={() => onViewDetails(internship)}
        aria-label={`View details for ${internship.title || "internship"} at ${company}`}
      >
        <div className="internship-card-heading">
          {logo ? (
            <img className="internship-company-logo" src={logo} alt="" loading="lazy" />
          ) : (
            <span className="internship-company-placeholder" aria-hidden="true">
              {company.slice(0, 1).toUpperCase()}
            </span>
          )}
          <div className="internship-card-title-group">
            <h3>{internship.title || "Internship title unavailable"}</h3>
            <p>{company}</p>
          </div>
        </div>

        <div className="internship-card-meta">
          {(internship.location || internship.work_mode) && (
            <span>{[internship.location, internship.work_mode].filter(Boolean).join(" · ")}</span>
          )}
          {internship.duration && <span>{internship.duration}</span>}
          {internship.stipend && <span>{internship.stipend}</span>}
        </div>

        {internship.description && <p className="internship-card-description">{internship.description}</p>}

        {skills.length > 0 && (
          <div className="internship-skill-chips" aria-label="Required skills">
            {skills.slice(0, 4).map((skill) => <span key={skill}>{skill}</span>)}
            {skills.length > 4 && <span>+{skills.length - 4}</span>}
          </div>
        )}
      </button>
      <div className="internship-card-footer">
        <button type="button" className="internship-details-button" onClick={() => onViewDetails(internship)}>
          View Details <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

function InternshipCarousel({ title, internships, onViewDetails }) {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="internship-category" aria-label={title}>
      <div className="internship-category-heading">
        <h3>{title}</h3>
        <div className="internship-category-actions">
          <Link to="/knowledge-base" className="internship-view-all">View All</Link>
          <button type="button" aria-label={`Scroll ${title} left`} onClick={() => scroll(-1)}>‹</button>
          <button type="button" aria-label={`Scroll ${title} right`} onClick={() => scroll(1)}>›</button>
        </div>
      </div>
      <div className="internship-carousel-track" ref={trackRef}>
        {internships.map((internship) => (
          <InternshipCard
            key={getJobKey(internship)}
            internship={internship}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </section>
  );
}

function InternshipDetailModal({ internship, loading, error, onClose }) {
  if (!internship) return null;

  const applicationUrl = validExternalUrl(internship.application_url || internship.apply_url);
  const skills = splitSkills(internship.required_skills);
  const optionalDetails = [
    ["Application deadline", internship.application_deadline || internship.deadline],
    ["Education requirements", internship.education_requirements],
    ["Experience requirements", internship.experience_requirements],
    ["Preferred skills", internship.preferred_skills],
    ["Responsibilities", internship.responsibilities],
    ["Interview process", internship.interview_process]
  ].filter(([, value]) => value);

  return (
    <div
      className="internship-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="internship-detail-modal" role="dialog" aria-modal="true" aria-labelledby="internship-detail-title">
        <button type="button" className="internship-modal-close" onClick={onClose} aria-label="Close internship details">×</button>
        {loading && <div className="internship-detail-loading" role="status">Loading full internship details…</div>}
        {error && <p className="internship-detail-error" role="alert">{error}</p>}

        <span className="landing-kicker">Internship details</span>
        <h2 id="internship-detail-title">{internship.title || "Internship"}</h2>
        <p className="internship-detail-company">{internship.company || "Company details unavailable"}</p>

        <div className="internship-detail-meta">
          {[internship.location, internship.work_mode, internship.duration, internship.stipend]
            .filter(Boolean)
            .map((item) => <span key={item}>{item}</span>)}
        </div>

        {internship.description && (
          <div className="internship-detail-block">
            <h3>About this internship</h3>
            <p>{internship.description}</p>
          </div>
        )}
        {internship.requirements && (
          <div className="internship-detail-block">
            <h3>Requirements</h3>
            <p>{internship.requirements}</p>
          </div>
        )}
        {skills.length > 0 && (
          <div className="internship-detail-block">
            <h3>Required skills</h3>
            <div className="internship-skill-chips">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </div>
        )}
        {optionalDetails.map(([label, value]) => (
          <div className="internship-detail-block" key={label}>
            <h3>{label}</h3>
            <p>{value}</p>
          </div>
        ))}
        {applicationUrl && (
          <a className="hero-primary internship-apply-button" href={applicationUrl} target="_blank" rel="noreferrer">
            Apply Now <span aria-hidden="true">↗</span>
          </a>
        )}
      </section>
    </div>
  );
}

export default function InternshipDiscovery() {
  const [internships, setInternships] = useState([]);
  const [recommendationIds, setRecommendationIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const detailRequestRef = useRef(0);

  useEffect(() => {
    let active = true;

    const loadInternships = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await api.get("/api/knowledge-base/internships");
        const jobs = deduplicateInternships(response.data?.internships || []);
        if (!active) return;
        setInternships(jobs);

        if (localStorage.getItem("access_token")) {
          try {
            const matchesResponse = await api.get("/matching/compatibility");
            if (!active) return;
            setRecommendationIds(
              (matchesResponse.data?.matches || [])
                .map((match) => match.internship_id)
                .filter((id) => id !== undefined && id !== null)
            );
          } catch (matchingError) {
            if (matchingError.response?.status !== 404) {
              console.warn("Could not load personalized internship recommendations:", matchingError);
            }
            if (active) setRecommendationIds([]);
          }
        } else {
          setRecommendationIds([]);
        }
      } catch (fetchError) {
        if (active) {
          setError(fetchError.response?.data?.detail || "Internships could not be loaded. Please try again.");
          setInternships([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadInternships();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    if (!selectedInternship) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedInternship(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedInternship]);

  const carouselGroups = useMemo(() => {
    const internshipsById = new Map(internships.map((job) => [String(job.id), job]));
    const recommended = [...new Set(recommendationIds.map(String))]
      .map((id) => internshipsById.get(id))
      .filter(Boolean)
      .slice(0, 6);
    const included = new Set(recommended.map(getJobKey));
    const groups = recommended.length > 0
      ? [{ title: "Recommended for You", internships: recommended }]
      : [];

    CATEGORY_DEFINITIONS.forEach(({ label }) => {
      const jobs = internships.filter((job) => {
        if (included.has(getJobKey(job)) || getCategory(job) !== label) return false;
        included.add(getJobKey(job));
        return true;
      });
      if (jobs.length > 0) groups.push({ title: label, internships: jobs });
    });

    const otherJobs = internships.filter((job) => {
      if (included.has(getJobKey(job))) return false;
      included.add(getJobKey(job));
      return true;
    });
    if (otherJobs.length > 0) {
      groups.push({ title: "Other Available Internships", internships: otherJobs });
    }

    return groups;
  }, [internships, recommendationIds]);

  const viewDetails = async (internship) => {
    const requestId = detailRequestRef.current + 1;
    detailRequestRef.current = requestId;
    setSelectedInternship(internship);
    setDetailLoading(true);
    setDetailError("");
    try {
      const response = await api.get(`/api/knowledge-base/internships/${internship.id}`);
      if (detailRequestRef.current === requestId) setSelectedInternship(response.data);
    } catch (detailFetchError) {
      if (detailRequestRef.current === requestId) {
        setDetailError(detailFetchError.response?.data?.detail || "Full details could not be loaded. Showing available listing information.");
      }
    } finally {
      if (detailRequestRef.current === requestId) setDetailLoading(false);
    }
  };

  return (
    <section className="internship-discovery" aria-labelledby="internship-discovery-title">
      <div className="internship-discovery-header">
        <div>
          <span className="landing-kicker">Opportunities from our database</span>
          <h2 id="internship-discovery-title">Find your <em>next opportunity.</em></h2>
          <p>Explore current internships and see the details before you apply.</p>
        </div>
        <Link to="/knowledge-base" className="internship-discovery-view-all">Browse all internships <span aria-hidden="true">→</span></Link>
      </div>

      {loading && (
        <div className="internship-skeleton-list" aria-label="Loading internships">
          {[0, 1, 2].map((row) => (
            <div className="internship-skeleton-row" key={row}>
              <span className="internship-skeleton-title" />
              <div>{[0, 1, 2].map((card) => <span className="internship-skeleton-card" key={card} />)}</div>
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="internship-discovery-state" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setReloadKey((key) => key + 1)}>Try again</button>
        </div>
      )}

      {!loading && !error && internships.length === 0 && (
        <div className="internship-discovery-state">
          <p>No internships are available right now. Please check back soon.</p>
        </div>
      )}

      {!loading && !error && internships.length > 0 && (
        <div className="internship-carousel-list">
          {carouselGroups.map((group) => (
            <InternshipCarousel
              key={group.title}
              title={group.title}
              internships={group.internships}
              onViewDetails={viewDetails}
            />
          ))}
        </div>
      )}

      <InternshipDetailModal
        internship={selectedInternship}
        loading={detailLoading}
        error={detailError}
        onClose={() => {
          detailRequestRef.current += 1;
          setSelectedInternship(null);
          setDetailLoading(false);
        }}
      />
    </section>
  );
}
