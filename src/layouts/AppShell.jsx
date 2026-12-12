import Header from '../components/layout/Header';
import MobileNavigation from '../components/layout/MobileNavigation';
import Sidebar from '../components/layout/Sidebar';

export default function AppShell({
  brandName = 'Template',
  logoSrc,
  navigationItems = [],
  mobileNavigationItems = navigationItems.slice(0, 3),
  sidebarCollapsed = false,
  onToggleSidebar,
  headerTitle,
  userName,
  userEmail,
  avatarUrl,
  profileItems = [],
  avatarInputRef,
  onAvatarChange,
  children,
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800">
      <Sidebar
        brandName={brandName}
        logoSrc={logoSrc}
        items={navigationItems}
        collapsed={sidebarCollapsed}
        onToggle={onToggleSidebar}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Header
          title={headerTitle}
          userName={userName}
          userEmail={userEmail}
          avatarUrl={avatarUrl}
          profileItems={profileItems}
          avatarInputRef={avatarInputRef}
          onAvatarChange={onAvatarChange}
        />
        <main className="min-h-0 flex-1 overflow-y-auto p-4 pb-20 lg:p-6 lg:pb-6">
          {children}
        </main>
      </div>

      <MobileNavigation items={navigationItems} primaryItems={mobileNavigationItems} />
    </div>
  );
}
