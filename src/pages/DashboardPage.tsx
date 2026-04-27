import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Droplets, 
  Thermometer, 
  Bug, 
  CheckSquare, 
  Wallet, 
  ScrollText, 
  Camera, 
  BookOpen, 
  LogOut,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Sprout
} from 'lucide-react';
import { useFarmer } from '@/contexts/FarmerContext';
import { CROP_TYPES } from '@/data/cropData';
import { toast } from 'sonner';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { farmer, cropDetails, logout } = useFarmer();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const selectedCrop = CROP_TYPES.find(c => c.value === cropDetails?.cropType);

  if (!cropDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sprout className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">Welcome, {farmer?.name}!</h2>
          <p className="text-muted-foreground mb-8">
            You haven't set up your crop details yet. Please complete the setup to get personalized recommendations.
          </p>
          <button 
            onClick={() => navigate('/crop-setup')}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            Complete Crop Setup
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', active: true },
    { id: 'water', label: 'Water & Fertilizer', icon: Droplets, path: '/recommendations' },
    { id: 'weather', label: 'Weather Alerts', icon: Thermometer, path: '/weather' },
    { id: 'pest', label: 'Pest & Disease', icon: Bug, path: '/pest-advisory' },
    { id: 'checklist', label: 'Daily Checklist', icon: CheckSquare, path: '/checklist' },
    { id: 'expense', label: 'Expense Tracker', icon: Wallet, path: '/expenses' },
    { id: 'schemes', label: 'Govt. Schemes', icon: ScrollText, path: '/schemes' },
    { id: 'diagnosis', label: 'Crop Diagnosis', icon: Camera, path: '/diagnosis' },
    { id: 'knowledge', label: 'Knowledge Hub', icon: BookOpen, path: '/knowledge' },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <Sprout className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold">KisanSaathi</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">किसान साथी</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-sm font-bold text-foreground truncate">{farmer?.name}</h2>
            <p className="text-xs text-muted-foreground truncate">{farmer?.district}, {farmer?.state}</p>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  item.active 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-border">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Overview</h1>
            <p className="text-muted-foreground">Welcome back to your farm dashboard</p>
          </div>
          <div className="flex items-center gap-3 bg-card p-3 rounded-xl border border-border shadow-sm">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
              <Sprout className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Current Crop</p>
              <p className="font-bold text-foreground">{selectedCrop?.label || cropDetails.cropType}</p>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="card-elevated p-6 border-l-4 border-l-primary">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Droplets className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Normal
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Water Need</p>
            <h3 className="text-2xl font-bold text-foreground">12L / day</h3>
            <p className="text-xs text-muted-foreground mt-2">Next irrigation tomorrow 6:00 AM</p>
          </div>

          <div className="card-elevated p-6 border-l-4 border-l-warning">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-warning/10 rounded-xl">
                <Thermometer className="w-6 h-6 text-warning" />
              </div>
              <span className="text-xs font-bold text-warning bg-warning/10 px-2 py-1 rounded-full flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Warning
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Weather Alert</p>
            <h3 className="text-2xl font-bold text-foreground">Heatwave</h3>
            <p className="text-xs text-muted-foreground mt-2">Expected temp: 42°C for next 3 days</p>
          </div>

          <div className="card-elevated p-6 border-l-4 border-l-success">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-success/10 rounded-xl">
                <Wallet className="w-6 h-6 text-success" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Monthly Expenses</p>
            <h3 className="text-2xl font-bold text-foreground">₹4,250</h3>
            <p className="text-xs text-muted-foreground mt-2">15% lower than last month</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Daily Tasks */}
          <div className="card-elevated p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-primary" />
                Today's Tasks
              </h2>
              <button 
                onClick={() => navigate('/checklist')}
                className="text-primary text-sm font-medium hover:underline"
              >
                View all
              </button>
            </div>
            <div className="space-y-4">
              {[
                { task: 'Check soil moisture level', completed: true },
                { task: 'Apply urea (2nd dose) if scheduled', completed: false },
                { task: 'Inspect for yellow rust symptoms', completed: false },
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/50 transition-all hover:bg-muted/50">
                  <div className={`w-5 h-5 rounded border ${task.completed ? 'bg-primary border-primary flex items-center justify-center' : 'border-muted-foreground'}`}>
                    {task.completed && <div className="w-2 h-2 bg-primary-foreground rounded-full" />}
                  </div>
                  <span className={`text-sm ${task.completed ? 'text-muted-foreground line-through' : 'text-foreground font-medium'}`}>
                    {task.task}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/diagnosis')}
              className="p-6 rounded-2xl bg-earth/10 border border-earth/20 flex flex-col items-center text-center gap-3 transition-all hover:bg-earth/20 hover:scale-[1.02]"
            >
              <div className="w-14 h-14 rounded-full bg-earth/20 flex items-center justify-center">
                <Camera className="w-8 h-8 text-earth" />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">Scan Crop</p>
                <p className="text-[10px] text-muted-foreground">Identify diseases instantly</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/pest-advisory')}
              className="p-6 rounded-2xl bg-accent/10 border border-accent/20 flex flex-col items-center text-center gap-3 transition-all hover:bg-accent/20 hover:scale-[1.02]"
            >
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
                <Bug className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">Pest Advisory</p>
                <p className="text-[10px] text-muted-foreground">Local pest alerts & solutions</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/schemes')}
              className="p-6 rounded-2xl bg-primary/10 border border-primary/20 flex flex-col items-center text-center gap-3 transition-all hover:bg-primary/20 hover:scale-[1.02]"
            >
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                <ScrollText className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">Schemes</p>
                <p className="text-[10px] text-muted-foreground">Government subsidies</p>
              </div>
            </button>

            <button 
              onClick={() => navigate('/knowledge')}
              className="p-6 rounded-2xl bg-success/10 border border-success/20 flex flex-col items-center text-center gap-3 transition-all hover:bg-success/20 hover:scale-[1.02]"
            >
              <div className="w-14 h-14 rounded-full bg-success/20 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-success" />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">Learn</p>
                <p className="text-[10px] text-muted-foreground">Farming guides & tips</p>
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
