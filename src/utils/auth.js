const DEMO_SESSION_KEY = 'template.demoSession';

export function isDemoSession() {
  return localStorage.getItem(DEMO_SESSION_KEY) === 'active';
}

export function storeDemoAuth() {
  localStorage.setItem(DEMO_SESSION_KEY, 'active');
}

export function clearDemoAuth() {
  localStorage.removeItem(DEMO_SESSION_KEY);
}
