import { Outlet } from 'react-router-dom';
import AppShell from './AppShell';

export default function MainLayout({ children, outletContext, ...shellProps }) {
  return (
    <AppShell {...shellProps}>
      {children ?? <Outlet context={outletContext} />}
    </AppShell>
  );
}
