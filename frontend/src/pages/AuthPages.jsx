import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import InternshipDiscovery from "../components/InternshipDiscovery";
import { setAuthSession } from "../services/authSession";
import "./LandingPage.css";

export function LandingPage() {
  return (
    <div className="landing-page landing-v2">
      <nav className="landing-nav" aria-label="Main navigation">
        <Link to="/" className="landing-logo-link" aria-label="Career Sync home">
          <span className="landing-logo-mark" aria-hidden="true">A</span>
          <span className="landing-brand-name">Career Sync</span>
        </Link>

        <div className="landing-nav-center">
          <a href="#top" className="nav-menu-link">Home</a>
          <a href="#modules" className="nav-menu-link">Features</a>
          <a href="#how-it-works" className="nav-menu-link">How It Works</a>
          <a href="#about" className="nav-menu-link">About</a>
        </div>

        <div className="landing-nav-links">
          <Link to="/login" className="nav-login">
            Sign In
          </Link>
          <Link to="/register" className="nav-register">
            Get Started Free
          </Link>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-content">
          <h1>
            <span className="hero-eyebrow">Your personal AI career partner</span>
            Your next<br />
            career move,<br />
            <em>starts right here.</em>
          </h1>
          <p>
            Find internships that fit your skills. Build a stronger resume. Prepare
            for interviews with your personal AI career coach.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="hero-primary">
              Get Started Free <span aria-hidden="true">→</span>
            </Link>
            <a href="#modules" className="hero-secondary">
              <span aria-hidden="true">▷</span> See the companion
            </a>
          </div>
          <div className="hero-note">
            <span aria-hidden="true">✓</span>
            Thoughtful tools for your first big move
          </div>
        </div>

        <div className="hero-dashboard" aria-label="Illustrative example of the career dashboard, with sample data">
          <div className="preview-dashboard">
            <div className="preview-dashboard-header">
              <strong>Career Dashboard <span className="preview-example-label">Example</span></strong>
              <span className="preview-avatar">A</span>
            </div>

            <div className="preview-score-card">
              <div className="preview-score-label">
                <span>Resume Score</span>
                <strong>86</strong>
              </div>
              <div className="preview-progress-track">
                <span />
              </div>
            </div>

            <div className="preview-stats">
              <div>
                <strong>24</strong>
                <span>Matches Found</span>
              </div>
              <div>
                <strong>7</strong>
                <span>Applications</span>
              </div>
            </div>

            <div className="preview-top-match">
              <span className="preview-label">Top Match</span>
              <strong>Software Engineering Intern</strong>
              <span>Hyderabad · Hybrid</span>
            </div>
          </div>

          <div className="preview-float preview-skills">
            <span className="preview-label">Top Skills</span>
            <ul>
              <li>Python <b>✓</b></li>
              <li>React <b>✓</b></li>
              <li>Machine Learning <b>✓</b></li>
            </ul>
          </div>

          <div className="preview-float preview-interview">
            <span className="preview-label">Interview Prep</span>
            <div className="preview-session-scores">
              <b>80%</b>
              <b>95%</b>
              <b>70%</b>
            </div>
            <span className="preview-sessions-done">3 sessions done</span>
          </div>
        </div>
      </section>

      <section id="modules" className="offer-section">
        <div className="landing-section-heading">
          <span className="landing-kicker">What we offer</span>
          <h2>Everything you need to <em>land the role.</em></h2>
          <p>From resume parsing to interview prep — a complete AI-powered toolkit built for students.</p>
        </div>

        <div className="offer-grid">
          <article className="offer-card">
            <span className="offer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
                <path d="M19 3v4m-2-2h4" />
              </svg>
            </span>
            <h3>Resume Intelligence</h3>
            <p>Upload once. Our AI parses your resume and extracts skills, experience, and education in seconds.</p>
          </article>

          <article className="offer-card">
            <span className="offer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z" />
              </svg>
            </span>
            <h3>Internship Matching</h3>
            <p>Semantic search finds internships that fit your profile — not just keyword matches.</p>
          </article>

          <article className="offer-card">
            <span className="offer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 18v4m-4 0h8M5 10a7 7 0 0 0 14 0M9 10V6a3 3 0 0 1 6 0v4a3 3 0 0 1-6 0Z" />
              </svg>
            </span>
            <h3>Interview Preparation</h3>
            <p>Practice technical questions, prepare for HR rounds, and follow a roadmap built around your goals.</p>
          </article>

          <article className="offer-card">
            <span className="offer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6M8 13h8m-8 4h8" />
              </svg>
            </span>
            <h3>AI Cover Letters</h3>
            <p>Create tailored cover letters for each opportunity and make every application feel personal.</p>
          </article>
        </div>
      </section>

      <InternshipDiscovery />

      <section id="how-it-works" className="process-section">
        <div className="landing-section-heading">
          <span className="landing-kicker">The process</span>
          <h2>Three steps to your <em>next opportunity.</em></h2>
          <p>Start where you are. We’ll help you find a next step that feels like yours.</p>
        </div>

        <div className="process-grid">
          <article className="process-card">
            <span className="offer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 16V4m-4 4 4-4 4 4M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
              </svg>
            </span>
            <span className="process-number">01</span>
            <h3>Upload Your Resume</h3>
            <p>Upload your PDF or DOCX resume. Get a clear view of your skills, experience, education, and projects.</p>
          </article>

          <article className="process-card">
            <span className="offer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <circle cx="11" cy="11" r="3" />
                <path d="m16 16 5 5" />
              </svg>
            </span>
            <span className="process-number">02</span>
            <h3>Get Matched Instantly</h3>
            <p>Explore opportunities selected for your strengths, interests, and career direction.</p>
          </article>

          <article className="process-card">
            <span className="offer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
              </svg>
            </span>
            <span className="process-number">03</span>
            <h3>Prepare & Apply</h3>
            <p>Practice for interviews and prepare a focused application for every opportunity.</p>
          </article>
        </div>
      </section>

      <section className="landing-close">
        <div className="landing-close-content">
          <span className="landing-kicker">Made for the first big move</span>
          <h2>Your story is just beginning. <em>Let's make it a great one.</em></h2>
          <p>Build a clearer profile, discover internships, and prepare with confidence for what comes next.</p>
          <Link to="/register" className="hero-primary">
            Get Started Free <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <footer id="about" className="landing-footer-modern landing-footer-simple">
        <div className="landing-footer-main">
          <div>
            <Link to="/" className="landing-footer-brand">
              <span className="landing-logo-mark" aria-hidden="true">A</span>
              <span>Career Sync</span>
            </Link>
            <p>Find internships, strengthen your resume, and prepare for what comes next.</p>
          </div>
          <nav className="landing-footer-links" aria-label="Footer navigation">
            <a href="#modules">Features</a>
            <a href="#how-it-works">How It Works</a>
            <Link to="/login">Sign In</Link>
            <Link to="/register">Get Started</Link>
          </nav>
        </div>
        <div className="landing-footer-bottom">
          <span>© 2026 Career Sync</span>
          <span>Made for students building their next chapter.</span>
        </div>
      </footer>
    </div>
  );
}

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const stateRedirect = location.state?.from;
  const redirectCandidate =
    (typeof stateRedirect === "string" && stateRedirect) ||
    searchParams.get("redirect") ||
    "/dashboard";
  const redirectPath =
    redirectCandidate.startsWith("/") && !redirectCandidate.startsWith("//")
      ? redirectCandidate
      : "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (searchParams.get("registered") === "true") {
      setSuccessMsg("🎉 Account created successfully! Please enter your password to sign in.");
      const emailParam = searchParams.get("email");
      if (emailParam) {
        setEmail(emailParam);
      }
    }
  }, [searchParams]);

  const getModuleTitle = (path) => {
    switch (path) {
      case "/profile": return "Student Profile & Resumes";
      case "/resume-parser": return "Resume Analysis";
      case "/knowledge-base": return "Internship Opportunities";
      case "/job-matching": return "Internship Matching";
      case "/skill-gap": return "Career Planning";
      case "/customizer": return "Resume & Cover Letter Tools";
      case "/interview-prep": return "Interview Preparation";
      case "/career-assistant": return "AI Career Assistant";
      default: return null;
    }
  };

  const handleLogin = async (e) => {
    e?.preventDefault();
    if (!email.trim() || !password) return;

    setLoading(true);
    setErrorMsg("");
    try {
      const formData = new URLSearchParams();
      formData.append("username", email.trim());
      formData.append("password", password);

      const response = await api.post("/api/auth/login", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      const user = response.data.user ?? response.data;
      const token = response.data.access_token;

      if (!token) throw new Error("No token received.");

      setAuthSession(token, user);

      navigate(redirectPath, { replace: true });
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "Invalid email or password. Please try again.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      {/* LEFT SHOWCASE HERO */}
      <div className="auth-hero-pane">
        <div className="hero-pane-glow"></div>
        <div className="hero-pane-content">
          <Link to="/" className="hero-brand-link">
            <div className="hero-brand-badge">Career Sync</div>
          </Link>

          <h1 className="hero-pane-title">
            Land Your Dream Internship with <span>Autonomous AI</span>.
          </h1>

          <p className="hero-pane-desc">
            Your personalized career launchpad: semantic RAG job matching, real-time resume ATS optimization, STAR behavioral interview coaching, and continuous AI mentorship.
          </p>

          {/* Floating UI Feature Cards */}
          <div className="hero-feature-cards">
            <div className="h-card">
              <div className="h-card-icon">🎯</div>
              <div className="h-card-body">
                <div className="h-card-header">
                  <strong>Compatibility Score: 94%</strong>
                  <span className="badge-match-h">Top Match</span>
                </div>
                <small>Matched: Python, FastAPI, Docker, SQL, Git</small>
              </div>
            </div>

            <div className="h-card">
              <div className="h-card-icon">🎙️</div>
              <div className="h-card-body">
                <div className="h-card-header">
                  <strong>Mock Interview Evaluator</strong>
                  <span className="badge-score-h">Score: 9/10</span>
                </div>
                <small>"Strong non-blocking I/O explanation with async loop metrics."</small>
              </div>
            </div>

            <div className="h-card">
              <div className="h-card-icon">💼</div>
              <div className="h-card-body">
                <div className="h-card-header">
                  <strong>Internship Opportunities</strong>
                  <span className="badge-tech-h">Verified</span>
                </div>
                <small>12+ verified tech tracks with grounded domain intelligence</small>
              </div>
            </div>
          </div>

          <div className="hero-stats-strip">
            <div className="stat-pill">
              <strong>Career</strong>
              <span>Support</span>
            </div>
            <div className="stat-pill">
              <strong>12+</strong>
              <span>Job Domains</span>
            </div>
            <div className="stat-pill">
              <strong>24/7</strong>
              <span>AI Mentorship</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT AUTH CARD PANE */}
      <div className="auth-form-pane">
        <div className="auth-card-modern">
          <div className="auth-card-top-nav">
            <Link to="/" className="auth-back-pill">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              Home
            </Link>
            <span className="auth-secure-tag">🔒 Secure Portal</span>
          </div>

          <div className="auth-header-block">
            <h2>Welcome Back</h2>
            <p>Enter your credentials to continue</p>
          </div>

          {getModuleTitle(redirectPath) && (
            <div className="auth-target-banner">
              <span className="target-badge-icon">👉</span>
              <div>
                Please sign in to open: <strong>{getModuleTitle(redirectPath)}</strong>
              </div>
            </div>
          )}

          {successMsg && <div className="auth-alert-success">{successMsg}</div>}
          {errorMsg && <div className="auth-alert-error">{errorMsg}</div>}

          <form onSubmit={handleLogin} className="auth-form-clean">
            <div className="input-group-modern">
              <label htmlFor="login-email">Email Address</label>
              <div className="input-with-icon">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </span>
                <input
                  id="login-email"
                  type="email"
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group-modern">
              <div className="label-row-between">
                <label htmlFor="login-password">Password</label>
                <Link to="/forgot-password" className="link-forgot">
                  Forgot password?
                </Link>
              </div>
              <div className="input-with-icon">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </span>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn-toggle-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-auth-gradient" disabled={loading}>
              {loading ? (
                <span className="btn-loading-flex">
                  <span className="spinner-sm"></span> Signing In...
                </span>
              ) : (
                "Sign In to Portal →"
              )}
            </button>
          </form>

          <div className="auth-footer-block">
            <p>
              Don't have an account?{" "}
              <Link
                to={`/register${redirectPath !== "/dashboard" ? `?redirect=${encodeURIComponent(redirectPath)}` : ""}`}
                className="auth-link-bold"
              >
                Create Free Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


export function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get("redirect") || "/dashboard";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Real-time criteria validation
  const isLengthValid = password.length >= 8 && password.length <= 128;
  const isUpperValid = /[A-Z]/.test(password);
  const isLowerValid = /[a-z]/.test(password);
  const isNumberValid = /[0-9]/.test(password);
  const isSpecialValid = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`"'/\\]/.test(password);
  const isNoSpaceValid = !/\s/.test(password) && password.length > 0;
  const isAllPasswordCriteriaMet =
    isLengthValid &&
    isUpperValid &&
    isLowerValid &&
    isNumberValid &&
    isSpecialValid &&
    isNoSpaceValid;

  const isGmail = email.trim().toLowerCase().endsWith("@gmail.com") || email.trim().toLowerCase().endsWith("@googlemail.com");

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!isAllPasswordCriteriaMet) {
      setErrorMsg("Password must be 8-128 characters, include uppercase and lowercase letters, a number, a special character, and no spaces.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/api/auth/register", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: password
      });

      // Redirect back to login page
      const redirectQuery =
        redirectPath !== "/dashboard" ? `&redirect=${encodeURIComponent(redirectPath)}` : "";
      navigate(
        `/login?registered=true&email=${encodeURIComponent(email.trim().toLowerCase())}${redirectQuery}`,
        { replace: true }
      );
    } catch (err) {
      setErrorMsg(err.response?.data?.detail || "Registration failed. Please verify your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      {/* LEFT HERO BRAND PANE */}
      <div className="auth-hero-pane">
        <div className="hero-pane-glow"></div>
        <div className="hero-pane-content">
          <Link to="/" className="hero-brand-link">
            <div className="hero-brand-badge">Career Sync</div>
          </Link>

          <h1 className="hero-pane-title">
            Build your next career step with <span>personalized support</span>.
          </h1>

          <p className="hero-pane-desc">
            Create your free student account to parse your resume, diagnose skill gaps, auto-tailor application materials, and practice role-specific technical interviews.
          </p>

          <div className="hero-feature-cards">
            <div className="h-card">
              <div className="h-card-icon">🚀</div>
              <div className="h-card-body">
                <div className="h-card-header">
                  <strong>Zero Cost for Students</strong>
                  <span className="badge-match-h">100% Free</span>
                </div>
                <small>Full access to AI Mock Interviews & RAG Matching</small>
              </div>
            </div>

            <div className="h-card">
              <div className="h-card-icon">⚡</div>
              <div className="h-card-body">
                <div className="h-card-header">
                  <strong>ATS Resume Customizer</strong>
                  <span className="badge-score-h">High Impact</span>
                </div>
                <small>Keyword enrichment & quantified bullet generation</small>
              </div>
            </div>

            <div className="h-card">
              <div className="h-card-icon">📋</div>
              <div className="h-card-body">
                <div className="h-card-header">
                  <strong>Kanban Tracking Board</strong>
                  <span className="badge-tech-h">Organized</span>
                </div>
                <small>Never miss an interview round or application deadline</small>
              </div>
            </div>
          </div>

          <div className="hero-stats-strip">
            <div className="stat-pill">
              <strong>12+</strong>
              <span>Tracks</span>
            </div>
            <div className="stat-pill">
              <strong>100%</strong>
              <span>Automated</span>
            </div>
            <div className="stat-pill">
              <strong>Career</strong>
              <span>Tools</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT AUTH CARD PANE */}
      <div className="auth-form-pane">
        <div className="auth-card-modern">
          <div className="auth-card-top-nav">
            <Link to="/" className="auth-back-pill">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              Home
            </Link>
            <span className="auth-secure-tag">✨ Instant Setup</span>
          </div>

          <div className="auth-header-block">
            <h2>Create Account</h2>
            <p>Join the next generation AI internship acceleration platform</p>
          </div>

          {errorMsg && <div className="auth-alert-error">⚠️ {errorMsg}</div>}

          <form onSubmit={handleRegister} className="auth-form-clean">
            <div className="input-group-modern">
              <label htmlFor="reg-name">Full Name</label>
              <div className="input-with-icon">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </span>
                <input
                  id="reg-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group-modern">
              <div className="label-row-between">
                <label htmlFor="reg-email">Gmail Address</label>
                {email && (
                  <span className={`email-format-badge ${isGmail ? "badge-valid" : "badge-warn"}`}>
                    {isGmail ? "✓ Valid Gmail" : "⚠️ Use @gmail.com"}
                  </span>
                )}
              </div>
              <div className="input-with-icon">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </span>
                <input
                  id="reg-email"
                  type="email"
                  placeholder="Enter your Gmail address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group-modern">
              <label htmlFor="reg-password">Password</label>
              <div className="input-with-icon">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </span>
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn-toggle-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

            </div>

            <button
              type="submit"
              className="btn-auth-gradient"
              disabled={loading}
              title="Create Account"
            >
              {loading ? (
                <span className="btn-loading-flex">
                  <span className="spinner-sm"></span> Creating Account...
                </span>
              ) : (
                "Create Free Account →"
              )}
            </button>
          </form>

          <div className="auth-footer-block">
            <p>
              Already registered?{" "}
              <Link
                to={`/login${redirectPath !== "/dashboard" ? `?redirect=${encodeURIComponent(redirectPath)}` : ""}`}
                className="auth-link-bold"
              >
                Sign In to Portal
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // OTP State
  const [otpStep, setOtpStep] = useState(1); // 1 = enter email, 2 = enter otp & new pwd
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");

  // Password fields
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const cleanEmail = email.trim().toLowerCase();
  const isGmail = cleanEmail.endsWith("@gmail.com") || cleanEmail.endsWith("@googlemail.com");

  // Real-time criteria validation
  const isLengthValid = newPassword.length >= 8 && newPassword.length <= 128;
  const isUpperValid = /[A-Z]/.test(newPassword);
  const isLowerValid = /[a-z]/.test(newPassword);
  const isNumberValid = /[0-9]/.test(newPassword);
  const isSpecialValid = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`"'/\\]/.test(newPassword);
  const isNoSpaceValid = !/\s/.test(newPassword) && newPassword.length > 0;
  const isMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const isAllCriteriaMet =
    isLengthValid &&
    isUpperValid &&
    isLowerValid &&
    isNumberValid &&
    isSpecialValid &&
    isNoSpaceValid &&
    isMatch;

  // Handle Send OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError("");
    if (!cleanEmail) return;
    if (!isGmail) {
      setError("Password reset is strictly available ONLY for registered Gmail accounts (@gmail.com).");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/api/auth/send-otp", { email: cleanEmail });
      setGeneratedOtp(res.data.otp_code || "");
      setEnteredOtp(res.data.otp_code || ""); // auto-fill for instant convenience
      setOtpStep(2);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to generate verification code. Please check your registered Gmail address.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Verify OTP & Reset
  const handleVerifyOTPAndReset = async (e) => {
    e.preventDefault();
    setError("");
    if (!enteredOtp || enteredOtp.length !== 6) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }
    if (!isAllCriteriaMet) {
      setError(
        !isMatch
          ? "Passwords do not match."
          : "Password must be 8-128 characters, include uppercase and lowercase letters, a number, a special character, and no spaces."
      );
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/api/auth/verify-otp-reset", {
        email: cleanEmail,
        otp: enteredOtp.trim(),
        new_password: newPassword
      });
      setSuccessMsg(res.data.message || "Password updated successfully!");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.detail || "Verification failed. Please check the code and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      <div className="auth-hero-pane">
        <div className="hero-pane-glow"></div>
        <div className="hero-pane-content">
          <Link to="/" className="hero-brand-link">
            <div className="hero-brand-badge">Career Sync</div>
          </Link>
          <h1 className="hero-pane-title">
            6-Digit Code <span>Reset</span>.
          </h1>
          <p className="hero-pane-desc">
            Enter your registered Gmail account to generate a secure 6-digit verification code and reset your password instantly.
          </p>
          <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>
              <span>⚡</span> <span><strong>Instant Verification</strong>: 6-digit code for instant verification</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>
              <span>🛡️</span> <span><strong>Registered Gmail Only</strong>: Verified accounts only (@gmail.com)</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "rgba(255,255,255,0.85)" }}>
              <span>🔒</span> <span><strong>Enterprise Criteria</strong>: Uppercase, lowercase, numbers & symbols</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-form-pane">
        <div className="auth-card-modern">
          <div className="auth-card-top-nav">
            <Link to="/login" className="auth-back-pill">
              ← Back to Sign In
            </Link>
            <span className="auth-secure-tag">🛡️ Registered Gmail Only</span>
          </div>

          <div className="auth-header-block">
            <h2>Reset Your Password</h2>
            <p>
              {otpStep === 1
                ? "Enter your registered Gmail account to receive your 6-digit verification code"
                : `Enter the 6-digit code generated for ${cleanEmail}`}
            </p>
          </div>

          {error && (
            <div className="alert-banner alert-error" style={{ marginBottom: "16px" }}>
              ⚠️ {error}
            </div>
          )}

          {successMsg && (
            <div style={{
              background: "#ecfdf5",
              border: "1px solid #6ee7b7",
              color: "#065f46",
              padding: "16px",
              borderRadius: "10px",
              textAlign: "center",
              marginBottom: "16px"
            }}>
              <div style={{ fontSize: "24px", marginBottom: "6px" }}>🎉</div>
              <strong style={{ fontSize: "15px" }}>{successMsg}</strong>
              <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#047857" }}>
                Redirecting you to sign in...
              </p>
            </div>
          )}

          {!successMsg && (
            <div>
              {otpStep === 1 ? (
                <form onSubmit={handleSendOTP} className="auth-form-clean">
                  <div className="input-group-modern">
                    <div className="label-row-between">
                      <label htmlFor="otp-email">Registered Gmail Address *</label>
                      <span className="auth-hint-pill">🔒 @gmail.com only</span>
                    </div>
                    <div className="input-with-icon">
                      <span className="input-icon">✉️</span>
                      <input
                        id="otp-email"
                        type="email"
                        placeholder="e.g. bharathkumarjm16@gmail.com"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(""); }}
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-auth-gradient"
                    disabled={loading || (email.length > 0 && !isGmail)}
                  >
                    {loading ? "Generating Code..." : "Generate 6-Digit Code →"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTPAndReset} className="auth-form-clean">
                  <div style={{
                    background: "#fef3c7",
                    border: "1px solid #fcd34d",
                    borderRadius: "8px",
                    padding: "12px 14px",
                    marginBottom: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  }}>
                    <div>
                      <div style={{ fontSize: "11px", color: "#92400e", fontWeight: "700", textTransform: "uppercase" }}>Your 6-Digit Code</div>
                      <div style={{ fontSize: "20px", fontWeight: "900", letterSpacing: "4px", color: "#78350f" }}>
                        {generatedOtp}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEnteredOtp(generatedOtp)}
                      style={{
                        background: "#f59e0b",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "6px",
                        padding: "6px 12px",
                        fontSize: "12px",
                        fontWeight: "700",
                        cursor: "pointer"
                      }}
                    >
                      ⚡ Auto-Fill
                    </button>
                  </div>

                  <div className="input-group-modern">
                    <label htmlFor="otp-input">Enter 6-Digit Verification Code *</label>
                    <input
                      id="otp-input"
                      type="text"
                      maxLength="6"
                      placeholder="e.g. 482910"
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ""))}
                      style={{
                        letterSpacing: "6px",
                        fontSize: "18px",
                        fontWeight: "800",
                        textAlign: "center"
                      }}
                      required
                    />
                  </div>

                  <div className="input-group-modern">
                    <div className="label-row-between">
                      <label htmlFor="otp-pwd">New Password *</label>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ background: "none", border: "none", color: "#e58046", fontSize: "12px", cursor: "pointer", fontWeight: "600" }}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                    <input
                      id="otp-pwd"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter strong new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div className="input-group-modern">
                    <label htmlFor="otp-confirm-pwd">Confirm New Password *</label>
                    <input
                      id="otp-confirm-pwd"
                      type={showPassword ? "text" : "password"}
                      placeholder="Re-enter new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-auth-gradient"
                    disabled={loading || enteredOtp.length !== 6}
                  >
                    {loading ? "Verifying & Updating..." : "Verify Code & Reset Password →"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpStep(1)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#8b7264",
                      fontSize: "12px",
                      marginTop: "10px",
                      width: "100%",
                      cursor: "pointer"
                    }}
                  >
                    ← Change email or request new code
                  </button>
                </form>
              )}
            </div>
          )}

          <div className="auth-footer-block" style={{ marginTop: "20px" }}>
            <p>
              Remembered your password?{" "}
              <Link to="/login" className="auth-link-bold">
                Back to Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [verifying, setVerifying] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [verifyError, setVerifyError] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Real-time criteria validation
  const isLengthValid = newPassword.length >= 8 && newPassword.length <= 128;
  const isUpperValid = /[A-Z]/.test(newPassword);
  const isLowerValid = /[a-z]/.test(newPassword);
  const isNumberValid = /[0-9]/.test(newPassword);
  const isSpecialValid = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?~`"'/\\]/.test(newPassword);
  const isNoSpaceValid = !/\s/.test(newPassword) && newPassword.length > 0;
  const isMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const isAllPasswordCriteriaMet =
    isLengthValid &&
    isUpperValid &&
    isLowerValid &&
    isNumberValid &&
    isSpecialValid &&
    isNoSpaceValid &&
    isMatch;

  useEffect(() => {
    if (!token) {
      setVerifying(false);
      setTokenValid(false);
      setVerifyError("No reset token provided. Please request a new password reset link from your registered Gmail.");
      return;
    }

    const verifyToken = async () => {
      try {
        const res = await api.post("/api/auth/verify-reset-token", { token });
        setUserInfo(res.data);
        setTokenValid(true);
      } catch (err) {
        setTokenValid(false);
        setVerifyError(err.response?.data?.detail || "Invalid or expired password reset link. Please request a new one.");
      } finally {
        setVerifying(false);
      }
    };

    verifyToken();
  }, [token]);

  const handleReset = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!isAllPasswordCriteriaMet) {
      if (!isMatch) {
        setSubmitError("Passwords do not match. Please ensure both fields are identical.");
      } else {
        setSubmitError("Password must be 8-128 characters, include uppercase and lowercase letters, a number, a special character, and no spaces.");
      }
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/api/auth/reset-password", {
        token,
        new_password: newPassword
      });
      setSubmitSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2500);
    } catch (err) {
      setSubmitError(err.response?.data?.detail || "Failed to update password. The reset link may have expired.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-split-wrapper">
      <div className="auth-hero-pane">
        <div className="hero-pane-glow"></div>
        <div className="hero-pane-content">
          <Link to="/" className="hero-brand-link">
            <div className="hero-brand-badge">Career Sync</div>
          </Link>
          <h1 className="hero-pane-title">
            Choose a New <span>Password</span>.
          </h1>
          <p className="hero-pane-desc">
            Keep your account secure with enterprise-grade password criteria. Your new password will grant access to your Career Sync workspace.
          </p>
        </div>
      </div>

      <div className="auth-form-pane">
        <div className="auth-card-modern">
          <div className="auth-card-top-nav">
            <Link to="/login" className="auth-back-pill">
              ← Back to Sign In
            </Link>
            <span className="auth-secure-tag">🛡️ Verified Session</span>
          </div>

          <div className="auth-header-block">
            <h2>Set New Password</h2>
            {userInfo?.email ? (
              <p>
                Updating credentials for registered Gmail: <strong>{userInfo.email}</strong>
              </p>
            ) : (
              <p>Enter your new compliant password below</p>
            )}
          </div>

          {verifying ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div className="auth-spinner" style={{ margin: "0 auto 16px" }}></div>
              <p style={{ color: "#8b7264", fontSize: "14px" }}>Verifying reset security token...</p>
            </div>
          ) : !tokenValid ? (
            <div className="direct-reset-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "36px", marginBottom: "12px" }}>⚠️</div>
              <h3 style={{ margin: "0 0 8px", color: "#2a190f", fontSize: "18px" }}>Reset Link Expired or Invalid</h3>
              <p style={{ color: "#ef4444", fontSize: "13.5px", margin: "0 0 20px" }}>{verifyError}</p>
              <Link to="/forgot-password" className="btn-auth-gradient" style={{ display: "inline-block", textDecoration: "none" }}>
                Request New Reset Link →
              </Link>
            </div>
          ) : submitSuccess ? (
            <div className="direct-reset-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "36px", marginBottom: "12px" }}>🎉</div>
              <h3 style={{ margin: "0 0 8px", color: "#2a190f", fontSize: "18px" }}>Password Reset Complete!</h3>
              <p style={{ color: "#10b981", fontSize: "13.5px", margin: "0 0 20px" }}>
                Your account password has been updated securely. Redirecting you to sign in...
              </p>
              <Link to="/login" className="btn-auth-gradient" style={{ display: "inline-block", textDecoration: "none" }}>
                Sign In Now →
              </Link>
            </div>
          ) : (
            <form onSubmit={handleReset} className="auth-form-clean">
              {submitError && (
                <div className="alert-banner alert-error" style={{ marginBottom: "16px" }}>
                  ⚠️ {submitError}
                </div>
              )}

              <div className="input-group-modern">
                <label htmlFor="new-password">New Password</label>
                <div className="input-with-icon">
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </span>
                  <input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password (min 8 chars)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    disabled={submitting}
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

              </div>

              <div className="input-group-modern">
                <div className="label-row-between">
                  <label htmlFor="confirm-password">Confirm New Password</label>
                  {confirmPassword.length > 0 && (
                    <span className={`pwd-match-badge ${isMatch ? "match-yes" : "match-no"}`}>
                      {isMatch ? "✓ Passwords Match" : "✕ Do Not Match"}
                    </span>
                  )}
                </div>
                <div className="input-with-icon">
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </span>
                  <input
                    id="confirm-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Repeat your new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    disabled={submitting}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-auth-gradient"
                disabled={submitting}
                title="Update Password"
              >
                {submitting ? (
                  <span className="btn-loading-flex">
                    <span className="spinner-sm"></span> Updating Password...
                  </span>
                ) : "Update Password & Sign In →"}
              </button>
            </form>
          )}

          <div className="auth-footer-block">
            <p>
              Remembered your credentials?{" "}
              <Link to="/login" className="auth-link-bold">
                Back to Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
