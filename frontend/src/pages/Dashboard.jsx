import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../services/api";
import "./Dashboard.css";

function Icon({ name, size = 20 }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  const paths = {
    profile: (
      <>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
      </>
    ),
    resume: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8m-8 4h8" />
      </>
    ),
    opportunity: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    skills: (
      <>
        <path d="M4 20h16" />
        <rect x="5" y="12" width="3" height="8" rx="1" />
        <rect x="10.5" y="8" width="3" height="12" rx="1" />
        <rect x="16" y="4" width="3" height="16" rx="1" />
      </>
    ),
    interview: (
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 10a7 7 0 0 0 14 0m-7 7v4m-4 0h8" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
        <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    check: <path d="m5 12 4 4L19 6" />
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...common}
    >
      {paths[name]}
    </svg>
  );
}

function getErrorMessage(error, fallback) {
  return error?.response?.data?.detail || error?.message || fallback;
}

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [matches, setMatches] = useState([]);
  const [matchTotal, setMatchTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadErrors, setLoadErrors] = useState([]);

  useEffect(() => {
    let active = true;

    const fetchDashboardData = async () => {
      const results = await Promise.allSettled([
        api.get("/api/profile/me"),
        api.get("/resumes/my"),
        api.get("/matching/compatibility")
      ]);

      if (!active) return;

      const errors = [];
      const [profileResult, resumeResult, matchResult] = results;

      if (profileResult.status === "fulfilled") {
        const nextProfile = profileResult.value.data;
        setProfile(nextProfile);
        if (nextProfile?.active_resume_id) {
          localStorage.setItem("resume_id", String(nextProfile.active_resume_id));
        }
      } else {
        errors.push(getErrorMessage(profileResult.reason, "Could not load your profile."));
      }

      if (resumeResult.status === "fulfilled") {
        setResumes(Array.isArray(resumeResult.value.data) ? resumeResult.value.data : []);
      } else {
        errors.push(getErrorMessage(resumeResult.reason, "Could not load your resumes."));
      }

      if (matchResult.status === "fulfilled") {
        const data = matchResult.value.data;
        setMatches(Array.isArray(data?.matches) ? data.matches : []);
        setMatchTotal(Number.isFinite(data?.total_matches) ? data.total_matches : data?.matches?.length || 0);
      } else if (matchResult.reason?.response?.status !== 404) {
        errors.push(getErrorMessage(matchResult.reason, "Could not load internship matches."));
      }

      setLoadErrors(errors);
      setLoading(false);
    };

    fetchDashboardData();
    return () => {
      active = false;
    };
  }, []);

  const skills = Array.isArray(profile?.skills) ? profile.skills : [];
  const activeResume = resumes.find((resume) => resume.is_active)
    || resumes.find((resume) => resume.id === profile?.active_resume_id)
    || resumes[0];
  const hasResume = Boolean(activeResume || profile?.active_resume_filename);
  const topMatch = matches[0];
  const displayName = profile?.name || localStorage.getItem("user_name") || "there";

  const checklist = useMemo(() => [
    { label: "Profile details", complete: Boolean(profile?.name && (profile?.university || profile?.degree)) },
    { label: "Career direction", complete: Boolean(profile?.target_role) },
    { label: "Resume uploaded", complete: hasResume },
    { label: "Skills added", complete: skills.length > 0 },
    { label: "Internship matches", complete: matchTotal > 0 }
  ], [profile, hasResume, skills.length, matchTotal]);

  const completedItems = checklist.filter((item) => item.complete).length;
  const completionPercent = Math.round((completedItems / checklist.length) * 100);

  const nextSteps = [];
  if (!hasResume) {
    nextSteps.push({ title: "Add your resume", detail: "Upload a resume to build your profile.", to: "/profile", icon: "resume" });
  }
  if (!profile?.target_role) {
    nextSteps.push({ title: "Choose a target role", detail: "Set a career direction for more relevant matches.", to: "/profile", icon: "target" });
  }
  if (skills.length === 0) {
    nextSteps.push({ title: "Review your skills", detail: "Add skills or extract them from your resume.", to: "/resume-parser", icon: "skills" });
  }
  if (matchTotal === 0) {
    nextSteps.push({ title: "Explore internships", detail: "Check opportunities and find your next step.", to: "/knowledge-base", icon: "opportunity" });
  }
  if (nextSteps.length === 0) {
    nextSteps.push(
      { title: "Practice an interview", detail: "Prepare for your target role with a focused practice session.", to: "/interview-prep", icon: "interview" },
      { title: "Explore more opportunities", detail: "Review internships that match your profile.", to: "/job-matching", icon: "opportunity" }
    );
  }

  const tools = [
    {
      title: "Internship matching",
      description: topMatch
        ? `${topMatch.title} is your top match at ${topMatch.compatibility_score}% compatibility.`
        : matchTotal
          ? `${matchTotal} opportunities match your profile.`
          : "Find roles that fit your skills and career direction.",
      to: "/job-matching",
      action: matchTotal ? "View matches" : "Find opportunities",
      icon: "opportunity",
      tone: "orange"
    },
    {
      title: "Resume analysis",
      description: hasResume
        ? `Review the details extracted from ${activeResume?.filename || profile?.active_resume_filename || "your resume"}.`
        : "Upload a resume to review your skills and experience.",
      to: hasResume ? "/resume-parser" : "/profile",
      action: hasResume ? "Review resume" : "Upload resume",
      icon: "resume",
      tone: "peach"
    },
    {
      title: "Interview preparation",
      description: "Practice role-specific technical and behavioral questions.",
      to: "/interview-prep",
      action: "Start practicing",
      icon: "interview",
      tone: "green"
    }
  ];

  return (
    <Layout>
      <div className="dashboard-page">
        <section className="dashboard-welcome">
          <div className="dashboard-welcome-copy">
            <span className="dashboard-eyebrow">YOUR CAREER OVERVIEW</span>
            <h1>Welcome back, {displayName} <span aria-hidden="true">👋</span></h1>
            <p>
              {profile?.target_role
                ? `Your next steps toward ${profile.target_role}.`
                : "A clear view of your profile, opportunities, and next steps."}
            </p>
          </div>
          <div className="dashboard-welcome-actions">
            <Link to="/knowledge-base" className="dashboard-button dashboard-button-light">
              <Icon name="opportunity" size={17} />
              Explore internships
            </Link>
            <Link to="/profile" className="dashboard-button dashboard-button-outline">
              <Icon name="profile" size={17} />
              Update profile
            </Link>
          </div>
        </section>

        {loadErrors.length > 0 && (
          <div className="dashboard-data-alert" role="status">
            Some dashboard information could not be loaded: {loadErrors.join(" ")}
          </div>
        )}

        <section className="dashboard-stat-grid" aria-label="Career summary">
          <Link to="/job-matching" className="dashboard-stat-card">
            <span className="dashboard-stat-icon orange"><Icon name="opportunity" size={21} /></span>
            <span className="dashboard-stat-copy">
              <span className="dashboard-stat-label">Matched internships</span>
              <strong>{loading ? "…" : matchTotal}</strong>
              <small>{matchTotal === 1 ? "opportunity found" : "opportunities found"}</small>
            </span>
          </Link>
          <Link to="/resume-parser" className="dashboard-stat-card">
            <span className="dashboard-stat-icon peach"><Icon name="skills" size={21} /></span>
            <span className="dashboard-stat-copy">
              <span className="dashboard-stat-label">Skills in profile</span>
              <strong>{loading ? "…" : skills.length}</strong>
              <small>{skills.length === 1 ? "skill available" : "skills available"}</small>
            </span>
          </Link>
          <Link to={hasResume ? "/resume-parser" : "/profile"} className="dashboard-stat-card">
            <span className="dashboard-stat-icon green"><Icon name="resume" size={21} /></span>
            <span className="dashboard-stat-copy">
              <span className="dashboard-stat-label">Resumes</span>
              <strong>{loading ? "…" : resumes.length || (hasResume ? 1 : 0)}</strong>
              <small>{hasResume ? "ready to review" : "upload to get started"}</small>
            </span>
          </Link>
          <Link to="/profile" className="dashboard-stat-card">
            <span className="dashboard-stat-icon sand"><Icon name="target" size={21} /></span>
            <span className="dashboard-stat-copy">
              <span className="dashboard-stat-label">Profile strength</span>
              <strong>{loading ? "…" : `${completionPercent}%`}</strong>
              <small>{completedItems} of {checklist.length} setup steps</small>
            </span>
          </Link>
        </section>

        <section className="dashboard-overview-grid">
          <article className="dashboard-panel dashboard-progress-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-section-kicker">YOUR PROFILE</span>
                <h2>Career readiness</h2>
                <p>Complete these steps to get more from your companion.</p>
              </div>
              <Link to="/profile" className="dashboard-text-link">View profile <Icon name="arrow" size={15} /></Link>
            </div>
            <div className="dashboard-progress-content">
              <div className="dashboard-progress-score">
                <strong>{loading ? "…" : `${completionPercent}%`}</strong>
                <span>profile strength</span>
              </div>
              <div className="dashboard-checklist">
                {checklist.map((item) => (
                  <div className="dashboard-check-row" key={item.label}>
                    <span className={`dashboard-check ${item.complete ? "is-complete" : ""}`}>
                      {item.complete && <Icon name="check" size={13} />}
                    </span>
                    <span>{item.label}</span>
                    <span className={`dashboard-check-status ${item.complete ? "is-complete" : ""}`}>
                      {item.complete ? "Complete" : "To do"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="dashboard-progress-track"
              role="progressbar"
              aria-label="Career profile setup"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completionPercent}
            >
              <span style={{ width: `${completionPercent}%` }} />
            </div>
          </article>

          <article className="dashboard-panel dashboard-profile-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-section-kicker">PROFILE CHECKLIST</span>
                <h2>Your progress</h2>
              </div>
              <span className="dashboard-progress-badge">{completedItems}/{checklist.length}</span>
            </div>
            <div className="dashboard-profile-content">
              <div
                className="dashboard-progress-ring"
                style={{ "--progress": `${completionPercent}%` }}
                role="img"
                aria-label={`${completionPercent}% career profile setup complete`}
              >
                <div>
                  <strong>{loading ? "…" : `${completionPercent}%`}</strong>
                  <span>complete</span>
                </div>
              </div>
              <div className="dashboard-profile-checks">
                {checklist.slice(0, 4).map((item) => (
                  <div className="dashboard-profile-check" key={item.label}>
                    <span className={item.complete ? "is-complete" : ""}>
                      {item.complete ? <Icon name="check" size={13} /> : null}
                    </span>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
            <Link to="/profile" className="dashboard-panel-footer-link">
              Improve your profile <Icon name="arrow" size={15} />
            </Link>
          </article>
        </section>

        <section className="dashboard-lower-grid">
          <div className="dashboard-tools-column">
            <div className="dashboard-section-heading">
              <div>
                <span className="dashboard-section-kicker">PICK UP WHERE YOU LEFT OFF</span>
                <h2>Your career toolkit</h2>
              </div>
              <Link to="/career-assistant" className="dashboard-text-link">Ask your mentor <Icon name="arrow" size={15} /></Link>
            </div>
            <div className="dashboard-tool-grid">
              {tools.map((tool) => (
                <Link to={tool.to} className="dashboard-tool-card" key={tool.title}>
                  <span className={`dashboard-tool-icon ${tool.tone}`}><Icon name={tool.icon} size={21} /></span>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                  <span className="dashboard-tool-action">{tool.action}<Icon name="arrow" size={15} /></span>
                </Link>
              ))}
            </div>
          </div>

          <article className="dashboard-panel dashboard-next-panel">
            <div className="dashboard-panel-heading">
              <div>
                <span className="dashboard-section-kicker">A GOOD NEXT STEP</span>
                <h2>Keep moving forward</h2>
              </div>
              <span className="dashboard-next-spark"><Icon name="spark" size={18} /></span>
            </div>
            <div className="dashboard-next-list">
              {nextSteps.slice(0, 3).map((step, index) => (
                <Link to={step.to} className="dashboard-next-item" key={step.title}>
                  <span className="dashboard-next-number">0{index + 1}</span>
                  <span className="dashboard-next-icon"><Icon name={step.icon} size={17} /></span>
                  <span className="dashboard-next-copy">
                    <strong>{step.title}</strong>
                    <small>{step.detail}</small>
                  </span>
                  <Icon name="arrow" size={16} />
                </Link>
              ))}
            </div>
          </article>
        </section>
      </div>
    </Layout>
  );
}
