import { getApiBaseUrl } from './config';

async function fetchJson(url, options = {}) {
  try {
    const baseUrl = getApiBaseUrl();
    const cleanPath = url.startsWith('/') ? url : `/${url}`;
    const fullUrl = `${baseUrl}${cleanPath}`;

    const response = await fetch(fullUrl, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `API Request failed (${response.status})`);
    }
    return data;
  } catch (err) {
    console.error(`[API Error] ${url}:`, err.message);
    throw err;
  }
}

export const api = {
  getSpectrum: () => fetchJson('/rf/spectrum'),
  getConfig: () => fetchJson('/rf/config'),
  setGain: (gainDb) => fetchJson('/control/gain', { method: 'POST', body: JSON.stringify({ gainDb }) }),
  setFrequency: (centerFreqMHz) => fetchJson('/control/frequency', { method: 'POST', body: JSON.stringify({ centerFreqMHz }) }),
  setFilter: (bandwidthMHz) => fetchJson('/control/filter', { method: 'POST', body: JSON.stringify({ bandwidthMHz }) }),
  setToggles: (toggles) => fetchJson('/control/toggles', { method: 'POST', body: JSON.stringify(toggles) }),
  getAiStatus: () => fetchJson('/ai/status'),
  analyzeAi: (spectrum) => fetchJson('/ai/analyze', { method: 'POST', body: JSON.stringify({ spectrum }) }),
  getCalibrationStatus: () => fetchJson('/calibration/status'),
  startCalibration: () => fetchJson('/calibration/start', { method: 'POST' }),
  getSystemStatus: () => fetchJson('/system/status'),
  getSensors: () => fetchJson('/system/sensors'),
  getLogs: (limit = 30) => fetchJson(`/system/logs?limit=${limit}`),
  toggleMode: (mode) => fetchJson('/system/mode/toggle', { method: 'POST', body: JSON.stringify({ mode }) })
};
