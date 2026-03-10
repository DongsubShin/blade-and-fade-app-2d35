import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, Contact2, BarChart3, Settings, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';

export const AdminLayout: React.FC = () => {
  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Overview' },
    { to: '/admin/queue', icon: Users, label: 'Live Queue' },
    { to: '/admin/clients', icon: Contact2, label: 'Clients (CRM)' },
    { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-[240px] border-r border-slate-200 flex flex-col h-full bg-white z-20">
        <div className="p-6">
          <span className="text-xl font-bold text-[#1A1A1A] tracking-tight">Blade & Fade</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-8 overflow-y-auto">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">Main Menu</p>
            <div className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  className={({ isActive }) => cn(
                    "flex items-center px-3 py-2 rounded-lg transition-colors text-sm font-medium",
                    isActive 
                      ? "bg-slate-100 text-[#1A1A1A]" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};