import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Droplets, 
  Bug, 
  CheckSquare, 
  Wallet, 
  Building2, 
  Camera, 
  Search, 
  LogOut,
  Menu,
  X,
  Leaf,
  CloudSun
} from 'lucide-react';
import { useFarmer } from '@/contexts/FarmerContext';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/recommendations', icon: Droplets, label: 'Water & Fertilizer' },
  { path: '/weather', icon: CloudSun, label: 'Weather Alerts' },
  { path: '/pest-advisory', icon: Bug, label: 'Pest & Disease' },
  { path: '/checklist', icon: CheckSquare, label: 'Daily Checklist' },
  { path: '/expenses', icon: Wallet, label: 'Expense Tracker' },
  { path: '/schemes', icon: Building2, label: 'Govt. Schemes' },
  { path: '/diagnosis', icon: Camera, label: 'Crop Diagnosis' },
  { path: '/knowledge', icon: Search, label: 'Knowledge Hub' },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { farmer, logout } = useFarmer();

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-sidebar text-sidebar-foreground"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-64 bg-sidebar z-40 transform transition-transform duration-300 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sidebar-primary flex items-center justify-center">
                <Leaf className="w-6 h-6 text-sidebar-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-sidebar-foreground">KisanSaathi</h1>
                <p className="text-xs text-sidebar-foreground/70">किसान साथी</p>
              </div>
            </div>
          </div>

          {/* Farmer info */}
          {farmer && (
            <div className="px-4 py-3 border-b border-sidebar-border">
              <p className="text-sm font-medium text-sidebar-foreground">{farmer.name}</p>
              <p className="text-xs text-sidebar-foreground/70">{farmer.village || farmer.district}, {farmer.state}</p>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      cn('nav-item', isActive && 'nav-item-active')
                    }
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-sidebar-border">
            <button
              onClick={logout}
              className="nav-item w-full text-left hover:bg-destructive/20 hover:text-destructive"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
