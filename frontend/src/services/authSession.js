export const AUTH_SESSION_CHANGED_EVENT = "career-sync:auth-session-changed";
export const AUTH_SESSION_EXPIRED_EVENT = "career-sync:auth-session-expired";

const userStorageKeys = {
  id: "user_id",
  name: "user_name",
  email: "user_email",
  role: "user_role",
};

export function getAccessToken() {
  return localStorage.getItem("access_token");
}

export function persistUserDetails(user = {}) {
  Object.entries(userStorageKeys).forEach(([field, storageKey]) => {
    const value = user[field];
    if (value !== undefined && value !== null) {
      localStorage.setItem(storageKey, String(value));
    } else {
      localStorage.removeItem(storageKey);
    }
  });
}

export function setAuthSession(token, user) {
  localStorage.setItem("access_token", token);
  persistUserDetails(user);
  window.dispatchEvent(new Event(AUTH_SESSION_CHANGED_EVENT));
}

export function clearAuthSession({ emit = true } = {}) {
  localStorage.removeItem("access_token");
  Object.values(userStorageKeys).forEach((storageKey) => {
    localStorage.removeItem(storageKey);
  });

  if (emit) {
    window.dispatchEvent(new Event(AUTH_SESSION_CHANGED_EVENT));
  }
}
