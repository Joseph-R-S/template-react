import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { NavLink } from 'react-router-dom';

function BrandMark({ name, logoSrc }) {
  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt=""
        className="h-9 w-9 shrink-0 rounded-xl object-cover"
      />
    );
  }

  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 font-semibold text-white">
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

export default function Sidebar({
  brandName = 'Template',
  logoSrc,
  items = [],
  collapsed = false,
  onToggle,
}) {
  return (
    <aside
      className={`hidden h-full shrink-0 flex-col border-r border-slate-800 bg-slate-900 p-4 text-slate-300 transition-[width] duration-200 lg:flex ${
        collapsed ? 'w-[72px] items-center' : 'w-64'
      }`}
    >
      <div
        className={`mb-5 flex h-12 w-full items-center border-b border-slate-800 pb-3 pt-1 ${
          collapsed ? 'justify-center px-0' : 'justify-between gap-2 px-2'
        }`}
      >
        {collapsed ? (
          <button
            type="button"
            onClick={onToggle}
            className="group relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            aria-label={`Expandir navegação de ${brandName}`}
            title={`Expandir navegação de ${brandName}`}
          >
            <BrandMark name={brandName} logoSrc={logoSrc} />
            <PanelLeftOpen
              size={20}
              className="absolute opacity-0 transition-opacity group-hover:opacity-100"
            />
          </button>
        ) : (
          <>
            <div className="flex min-w-0 items-center gap-2">
              <BrandMark name={brandName} logoSrc={logoSrc} />
              <span className="truncate text-sm font-bold tracking-wide text-white">
                {brandName}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggle}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              aria-label="Minimizar navegação"
              title="Minimizar navegação"
            >
              <PanelLeftClose size={18} />
            </button>
          </>
        )}
      </div>

      <nav
        className={`flex w-full flex-col gap-1 ${collapsed ? 'items-center' : ''}`}
        aria-label="Navegação principal"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              title={collapsed ? item.label : undefined}
              aria-label={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center rounded-lg text-sm transition-colors ${
                  collapsed
                    ? 'h-10 w-10 justify-center'
                    : 'w-full gap-3 px-3 py-2'
                } ${
                  isActive
                    ? 'bg-blue-600 font-medium text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {Icon && <Icon size={18} className="shrink-0" />}
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
