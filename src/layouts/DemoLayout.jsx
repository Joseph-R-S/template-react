import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Moon, Sun } from 'lucide-react';
import { branding } from '../config/branding';
import { useTheme } from '../contexts/useTheme';
import { clearDemoAuth } from '../utils/auth';
import MainLayout from './MainLayout';

const navigationItems = [
  { to: '/dashboard', label: 'Painel', icon: LayoutDashboard },
];

export default function DemoLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => localStorage.getItem('sidebarCollapsed') === 'true'
  );
  const currentPage = navigationItems.find((item) => item.to === location.pathname);

  const toggleSidebar = () => {
    const nextCollapsed = !sidebarCollapsed;
    localStorage.setItem('sidebarCollapsed', String(nextCollapsed));
    setSidebarCollapsed(nextCollapsed);
  };

  const profileItems = [
    {
      key: 'theme',
      label: theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro',
      icon: theme === 'dark' ? Sun : Moon,
      onClick: toggleTheme,
    },
    {
      key: 'logout',
      label: 'Sair',
      icon: LogOut,
      danger: true,
      onClick: () => {
        clearDemoAuth();
        navigate('/login', { replace: true });
      },
    },
  ];

  return (
    <MainLayout
      brandName={branding.name}
      logoSrc={branding.logo}
      navigationItems={navigationItems}
      sidebarCollapsed={sidebarCollapsed}
      onToggleSidebar={toggleSidebar}
      headerTitle={currentPage?.label}
      userName="Administrador"
      profileItems={profileItems}
    />
  );
}
