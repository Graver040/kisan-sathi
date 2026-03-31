import { CheckSquare, Calendar, Droplets, Leaf, Search, RotateCcw } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { useFarmer } from '@/contexts/FarmerContext';

export default function ChecklistPage() {
  const { checklist, toggleChecklistItem } = useFarmer();

  const dailyTasks = checklist.filter(item => item.frequency === 'daily');
  const weeklyTasks = checklist.filter(item => item.frequency === 'weekly');
  const completedCount = checklist.filter(item => item.completed).length;
  const progressPercentage = (completedCount / checklist.length) * 100;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'watering':
        return <Droplets className="w-4 h-4 text-water" />;
      case 'fertilizing':
        return <Leaf className="w-4 h-4 text-primary" />;
      case 'inspection':
        return <Search className="w-4 h-4 text-secondary" />;
      default:
        return <CheckSquare className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Daily Crop Checklist
            </h1>
            <p className="text-muted-foreground mt-1">
              Track your daily and weekly farming activities
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('en-IN', { 
                weekday: 'long', 
                day: 'numeric', 
                month: 'long' 
              })}
            </span>
          </div>
        </div>

        {/* Progress Card */}
        <div className="card-farm gradient-primary text-primary-foreground">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-80">Today's Progress</p>
              <p className="text-3xl font-bold">{completedCount} / {checklist.length}</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">{Math.round(progressPercentage)}%</p>
              <p className="text-sm opacity-80">Complete</p>
            </div>
          </div>
          <div className="h-3 bg-primary-foreground/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          {progressPercentage === 100 && (
            <p className="text-center mt-4 text-sm opacity-90">
              🎉 Great job! You've completed all tasks for today!
            </p>
          )}
        </div>

        {/* Daily Tasks */}
        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Daily Tasks
            </h2>
            <span className="badge-primary">
              {dailyTasks.filter(t => t.completed).length}/{dailyTasks.length}
            </span>
          </div>
          <div className="space-y-2">
            {dailyTasks.map(task => (
              <div 
                key={task.id}
                onClick={() => toggleChecklistItem(task.id)}
                className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all ${
                  task.completed 
                    ? 'bg-success/10 border border-success/30' 
                    : 'bg-muted/50 hover:bg-muted border border-transparent'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  task.completed 
                    ? 'border-success bg-success' 
                    : 'border-muted-foreground hover:border-primary'
                }`}>
                  {task.completed && (
                    <CheckSquare className="w-4 h-4 text-success-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${
                    task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                  }`}>
                    {task.task}
                  </p>
                </div>
                {getCategoryIcon(task.category)}
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Tasks */}
        <div className="card-elevated">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-secondary" />
              Weekly Tasks
            </h2>
            <span className="badge-secondary">
              {weeklyTasks.filter(t => t.completed).length}/{weeklyTasks.length}
            </span>
          </div>
          <div className="space-y-2">
            {weeklyTasks.map(task => (
              <div 
                key={task.id}
                onClick={() => toggleChecklistItem(task.id)}
                className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all ${
                  task.completed 
                    ? 'bg-success/10 border border-success/30' 
                    : 'bg-muted/50 hover:bg-muted border border-transparent'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  task.completed 
                    ? 'border-success bg-success' 
                    : 'border-muted-foreground hover:border-primary'
                }`}>
                  {task.completed && (
                    <CheckSquare className="w-4 h-4 text-success-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${
                    task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                  }`}>
                    {task.task}
                  </p>
                </div>
                {getCategoryIcon(task.category)}
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="alert-info">
          <div className="flex items-start gap-3">
            <CheckSquare className="w-5 h-5 text-water shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Pro Tip</p>
              <p className="text-sm text-muted-foreground">
                Complete your checklist every day to maintain healthy crops. Regular monitoring helps catch problems early!
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
