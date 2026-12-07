import { useCallback, useEffect, useRef, useState } from "react";
import api from "../services/api";
import AuthContext from "./AuthContextValue";
import {
  AUTH_SESSION_CHANGED_EVENT,
  AUTH_SESSION_EXPIRED_EVENT,
  clearAuthSession,
  getAccessToken,
  persistUserDetails,
} from "../services/authSession";

export function AuthProvider({ children }) {
  const [status, setStatus] = useState("initializing");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const validationRequest = useRef(null);
  const validationGeneration = useRef(0);

  const validateSession = useCallback(() => {
    const token = getAccessToken();
    if (!token) {
      validationGeneration.current += 1;
      validationRequest.current = null;
      clearAuthSession({ emit: false });
      setUser(null);
      setError("");
      setStatus("anonymous");
      return Promise.resolve(null);
    }

    if (validationRequest.current?.token === token) {
      return validationRequest.current.promise;
    }

    const generation = validationGeneration.current + 1;
    validationGeneration.current = generation;
    setStatus("initializing");
    setError("");

    const request = api
      .get("/api/auth/me")
      .then(({ data }) => {
        if (validationGeneration.current !== generation || getAccessToken() !== token) {
          return null;
        }
        persistUserDetails(data);
        setUser(data);
        setStatus("authenticated");
        return data;
      })
      .catch((requestError) => {
        if (validationGeneration.current !== generation) {
          return null;
        }
        if ([401, 403].includes(requestError.response?.status)) {
          clearAuthSession({ emit: false });
          setUser(null);
          setError("");
          setStatus("anonymous");
        } else {
          setError("Unable to verify your session. Check your connection and try again.");
          setStatus("unavailable");
        }
        return null;
      })
      .finally(() => {
        if (validationRequest.current?.generation === generation) {
          validationRequest.current = null;
        }
      });

    validationRequest.current = { token, generation, promise: request };
    return request;
  }, []);

  const handleExpiredSession = useCallback((event) => {
    if (event.detail && getAccessToken() !== event.detail) {
      return;
    }
    validationGeneration.current += 1;
    validationRequest.current = null;
    clearAuthSession({ emit: false });
    setUser(null);
    setError("");
    setStatus("anonymous");
  }, []);

  useEffect(() => {
    window.addEventListener(AUTH_SESSION_CHANGED_EVENT, validateSession);
    window.addEventListener(AUTH_SESSION_EXPIRED_EVENT, handleExpiredSession);
    let active = true;
    queueMicrotask(() => {
      if (active) validateSession();
    });

    return () => {
      active = false;
      window.removeEventListener(AUTH_SESSION_CHANGED_EVENT, validateSession);
      window.removeEventListener(AUTH_SESSION_EXPIRED_EVENT, handleExpiredSession);
    };
  }, [handleExpiredSession, validateSession]);

  return (
    <AuthContext.Provider value={{ status, user, error, retry: validateSession }}>
      {children}
    </AuthContext.Provider>
  );
}
