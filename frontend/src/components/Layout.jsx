import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearAuthSession } from "../services/authSession";
import api from "../services/api";
import "./Layout.css";

function NavigationIcon({ name }) {
  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="8" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="11" width="7" height="10" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    internship: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2" />
      </>
    ),
    resume: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8m-8 4h8" />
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
    assistant: (
      <>
        <path d="m12 3 2 5.5 5.5 2-5.5 2L12 18l-2-5.5-5.5-2 5.5-2L12 3Z" />
        <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </>
    ),
    resources: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
        <path d="M4 5.5v16M8 7h8m-8 4h8" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
      </>
    ),
    notifications: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />
  };

  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function AppNavigationLink({ to, icon, children, active, onClick }) {
  return (
    <Link
      to={to}
      className={`app-nav-link${active ? " is-active" : ""}`}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
    >
      <NavigationIcon name={icon} />
      <span>{children}</span>
    </Link>
  );
}

export default function Layout({ children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notificationsLoaded, setNotificationsLoaded] = useState(false);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [notificationError, setNotificationError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const userName = localStorage.getItem("user_name") || "Student";
  const userEmail = localStorage.getItem("user_email") || "";
  const avatar = userName.trim().charAt(0).toUpperCase() || "S";
  const closeMobileNav = () => setMobileNavOpen(false);

  const logout = () => {
    clearAuthSession();
    navigate("/login", { replace: true });
  };

  const loadNotifications = async () => {
    if (notificationsLoaded || notificationsLoading) return;

    setNotificationsLoading(true);
    setNotificationError("");
    try {
      const response = await api.get("/notifications/");
      setNotifications(Array.isArray(response.data) ? response.data : []);
      setNotificationsLoaded(true);
    } catch (error) {
      setNotificationError(
        error.response?.data?.detail || "Could not load notifications. Please try again."
      );
    } finally {
      setNotificationsLoading(false);
    }
  };

  const markNotificationRead = async (notificationId) => {
    setNotificationError("");
    try {
      await api.put(`/notifications/${notificationId}/read`);
      setNotifications((current) =>
        current.map((notification) =>
          notification.id === notificationId
            ? { ...notification, is_read: 1 }
            : notification
        )
      );
    } catch (error) {
      setNotificationError(
        error.response?.data?.detail || "Could not update this notification."
      );
    }
  };

  const unreadCount = notifications.filter((notification) => !notification.is_read).length;
  const resumeSectionActive = ["/profile", "/resume-parser", "/customizer"]
    .includes(location.pathname);

  return (
    <div className="app">
      <main className="main app-main">
        <header className="topbar app-topbar">
          <Link to="/dashboard" className="app-brand" onClick={closeMobileNav}>
            <span className="app-brand-mark" aria-hidden="true">C</span>
            <span>Career<br />Sync</span>
          </Link>

          <nav
            id="primary-navigation"
            className={`app-primary-nav${mobileNavOpen ? " is-open" : ""}`}
            aria-label="Primary navigation"
          >
            <AppNavigationLink
              to="/dashboard"
              icon="dashboard"
              active={location.pathname === "/dashboard"}
              onClick={closeMobileNav}
            >
              Dashboard
            </AppNavigationLink>
            <AppNavigationLink
              to="/job-matching"
              icon="internship"
              active={location.pathname === "/job-matching"}
              onClick={closeMobileNav}
            >
              Internships
            </AppNavigationLink>

            <details className={`app-nav-dropdown${resumeSectionActive ? " is-active" : ""}`}>
              <summary>
                <NavigationIcon name="resume" />
                <span>Resume &amp; CV</span>
                <NavigationIcon name="chevron" />
              </summary>
              <div className="app-nav-dropdown-menu">
                <Link to="/profile" onClick={closeMobileNav}>Profile &amp; Resumes</Link>
                <Link to="/resume-parser" onClick={closeMobileNav}>Resume Parser</Link>
                <Link to="/customizer" onClick={closeMobileNav}>Resume &amp; CV Builder</Link>
              </div>
            </details>

            <AppNavigationLink
              to="/skill-gap"
              icon="skills"
              active={location.pathname === "/skill-gap"}
              onClick={closeMobileNav}
            >
              Skill Gap
            </AppNavigationLink>
            <AppNavigationLink
              to="/interview-prep"
              icon="interview"
              active={location.pathname === "/interview-prep"}
              onClick={closeMobileNav}
            >
              Interview Prep
            </AppNavigationLink>
            <AppNavigationLink
              to="/career-assistant"
              icon="assistant"
              active={location.pathname === "/career-assistant"}
              onClick={closeMobileNav}
            >
              AI Assistant
            </AppNavigationLink>
            <AppNavigationLink
              to="/knowledge-base"
              icon="resources"
              active={location.pathname === "/knowledge-base"}
              onClick={closeMobileNav}
            >
              Resources
            </AppNavigationLink>
          </nav>

          <div className="app-header-tools">
            <Link
              to="/profile"
              className="app-icon-control"
              aria-label="Profile settings"
              title="Profile settings"
            >
              <NavigationIcon name="settings" />
            </Link>

            <details
              className="app-notification-menu"
              onToggle={(event) => {
                if (event.currentTarget.open) loadNotifications();
              }}
            >
              <summary
                className="app-icon-control"
                aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
                title="Notifications"
              >
                <NavigationIcon name="notifications" />
                {unreadCount > 0 && <span className="app-notification-count">{unreadCount}</span>}
              </summary>
              <div className="app-notification-dropdown">
                <div className="app-notification-heading">
                  <strong>Notifications</strong>
                  {unreadCount > 0 && <span>{unreadCount} unread</span>}
                </div>
                {notificationError && (
                  <p className="app-notification-message is-error" role="alert">{notificationError}</p>
                )}
                {notificationsLoading ? (
                  <p className="app-notification-message" role="status">Loading notifications…</p>
                ) : notifications.length === 0 && !notificationError ? (
                  <p className="app-notification-message">You’re all caught up.</p>
                ) : (
                  <div className="app-notification-list">
                    {notifications.slice(0, 6).map((notification) => (
                      <button
                        type="button"
                        key={notification.id}
                        className={`app-notification-item${notification.is_read ? " is-read" : ""}`}
                        onClick={() => {
                          if (!notification.is_read) markNotificationRead(notification.id);
                        }}
                      >
                        <span className="app-notification-dot" />
                        <span>
                          <strong>{notification.title}</strong>
                          <small>{notification.message}</small>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </details>

            <details className="app-account-menu">
              <summary aria-label={`Account menu for ${userName}`}>
                <span className="app-account-avatar">{avatar}</span>
                <span className="app-account-name">{userName}</span>
                <NavigationIcon name="chevron" />
              </summary>
              <div className="app-account-dropdown">
                <div className="app-account-details">
                  <strong>{userName}</strong>
                  {userEmail && <span>{userEmail}</span>}
                </div>
                <Link to="/profile">
                  <NavigationIcon name="profile" />
                  Profile &amp; Resumes
                </Link>
                <button type="button" onClick={logout}>Sign out</button>
              </div>
            </details>

            <button
              type="button"
              className={`app-nav-toggle${mobileNavOpen ? " is-open" : ""}`}
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileNavOpen}
              aria-controls="primary-navigation"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </header>

        {mobileNavOpen && (
          <button
            type="button"
            className="app-nav-backdrop"
            onClick={closeMobileNav}
            aria-label="Close navigation menu"
          />
        )}

        <div className="page-content">{children}</div>

        <footer className="app-footer">
          <div className="app-footer-content">
            <div className="app-footer-left">
              <span className="app-footer-logo">
                Career <span>Sync</span>
              </span>
              <span className="footer-dot">•</span>
              <span className="app-footer-copy">© 2026 Career Sync.</span>
            </div>

            <div className="app-footer-center">
              <span className="footer-engine-tag">
                <span className="engine-dot"></span> Your career toolkit
              </span>
            </div>

            <div className="app-footer-links">
              <Link to="/knowledge-base">Internship Opportunities</Link>
              <Link to="/job-matching">Matching</Link>
              <Link to="/skill-gap">Skill Gap</Link>
              <Link to="/customizer">CV Generator</Link>
              <Link to="/interview-prep">Interview Prep</Link>
              <Link to="/career-assistant">Career Sync AI</Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
