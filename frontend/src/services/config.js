/**
 * Central Configuration Manager for RF Converter API and WebSocket Backend Endpoints
 */

const STORAGE_KEY = 'rf_backend_url';

export function getBackendUrl() {
  // 1. Check local storage override set by user in UI
  const storedUrl = localStorage.getItem(STORAGE_KEY);
  if (storedUrl && storedUrl.trim()) {
    return cleanUrl(storedUrl);
  }

  // 2. Check environment variables (VITE_API_URL or VITE_SOCKET_URL)
  const envApiUrl = import.meta.env.VITE_API_URL;
  if (envApiUrl && envApiUrl.trim()) {
    return cleanUrl(envApiUrl);
  }

  const envSocketUrl = import.meta.env.VITE_SOCKET_URL;
  if (envSocketUrl && envSocketUrl.trim()) {
    return cleanUrl(envSocketUrl);
  }

  // 3. Development local fallback
  if (import.meta.env.DEV) {
    return 'http://localhost:5000';
  }

  // 4. Production fallback to window location origin
  return cleanUrl(window.location.origin);
}

export function getApiBaseUrl() {
  const backendUrl = getBackendUrl();
  return backendUrl.endsWith('/api') ? backendUrl : `${backendUrl}/api`;
}

export function setBackendUrl(url) {
  if (!url || !url.trim()) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, cleanUrl(url));
  }
}

export function clearBackendUrl() {
  localStorage.removeItem(STORAGE_KEY);
}

function cleanUrl(url) {
  let cleaned = url.trim().replace(/\/+$/, '');
  if (cleaned.endsWith('/api')) {
    cleaned = cleaned.substring(0, cleaned.length - 4);
  }
  return cleaned;
}
