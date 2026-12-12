export const branding = {
  name: import.meta.env.VITE_APP_NAME?.trim() || 'Template',
  logo: import.meta.env.VITE_APP_LOGO?.trim() || '',
  favicon: import.meta.env.VITE_APP_FAVICON?.trim() || `${import.meta.env.BASE_URL}favicon.svg`,
};

export function applyBranding() {
  document.title = branding.name;
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    document.head.appendChild(favicon);
  }
  favicon.href = branding.favicon;
}
