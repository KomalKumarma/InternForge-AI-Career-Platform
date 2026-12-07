import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import { LandingPage, Login, Register, ForgotPassword, ResetPassword } from "./pages/AuthPages";
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./pages/ProfilePage";
import ResumeParserPage from "./pages/ResumeParserPage";
import KnowledgeBasePage from "./pages/KnowledgeBasePage";
import JobMatchingPage from "./pages/JobMatchingPage";
import SkillGapPage from "./pages/SkillGapPage";
import CustomizerPage from "./pages/CustomizerPage";
import InterviewPrepPage from "./pages/InterviewPrepPage";
import CareerAssistantPage from "./pages/CareerAssistantPage";
import { AuthProvider } from "./contexts/AuthContext";
import useAuth from "./contexts/useAuth";

import "./App.css";

function ProtectedRoute({ children }) {
  const location = useLocation();
  const { status, error, retry } = useAuth();

  if (status === "initializing") {
    return (
      <div className="auth-session-state" role="status" aria-live="polite">
        Restoring your session…
      </div>
    );
  }

  if (status === "unavailable") {
    return (
      <div className="auth-session-state" role="alert">
        <p>{error}</p>
        <button type="button" className="btn-primary" onClick={retry}>
          Try again
        </button>
      </div>
    );
  }

  if (status !== "authenticated") {
    return (
      <Navigate
        to="/login"
        state={{ from: `${location.pathname}${location.search}${location.hash}` }}
        replace
      />
    );
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
        {/* PUBLIC AUTH ROUTES */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resume-parser"
          element={
            <ProtectedRoute>
              <ResumeParserPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/knowledge-base"
          element={
            <ProtectedRoute>
              <KnowledgeBasePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/job-matching"
          element={
            <ProtectedRoute>
              <JobMatchingPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/skill-gap"
          element={
            <ProtectedRoute>
              <SkillGapPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/customizer"
          element={
            <ProtectedRoute>
              <CustomizerPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/interview-prep"
          element={
            <ProtectedRoute>
              <InterviewPrepPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/career-assistant"
          element={
            <ProtectedRoute>
              <CareerAssistantPage />
            </ProtectedRoute>
          }
        />

        {/* BACKWARDS COMPATIBILITY REDIRECTS */}
        <Route path="/application-tracker" element={<Navigate to="/dashboard" replace />} />
        <Route path="/resume" element={<Navigate to="/profile" replace />} />
        <Route path="/analysis" element={<Navigate to="/skill-gap" replace />} />
        <Route path="/internships" element={<Navigate to="/knowledge-base" replace />} />
        <Route path="/cv" element={<Navigate to="/customizer" replace />} />
        <Route path="/tasks" element={<Navigate to="/dashboard" replace />} />
        <Route path="/submissions" element={<Navigate to="/dashboard" replace />} />
        <Route path="/code-review" element={<Navigate to="/interview-prep" replace />} />
        <Route path="/feedback" element={<Navigate to="/career-assistant" replace />} />
        <Route path="/training" element={<Navigate to="/interview-prep" replace />} />
        <Route path="/progress" element={<Navigate to="/dashboard" replace />} />

        {/* CATCH-ALL */}
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
