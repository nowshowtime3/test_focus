import * as React from 'react';
import { Timer } from '@/src/components/Timer';
import { TaskCard } from '@/src/components/TaskCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { Plus, ListTodo, History, Settings2 } from 'lucide-react';
import { Task } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [tasks, setTasks] = React.useState<Task[]>(() => {
    const saved = localStorage.getItem('focus-flow-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [newTaskTitle, setNewTaskTitle] = React.useState('');

  React.useEffect(() => {
    localStorage.setItem('focus-flow-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: newTaskTitle.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    toast.success('Task added');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    toast.error('Task deleted');
  };

  const updateSubtasks = (id: string, subtasks: string[]) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, subtasks } : t));
    toast.success('AI breakdown complete');
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-foreground font-sans selection:bg-primary/10">
      <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-primary mb-2"
            >
              Focus Flow
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              Stay intentional. Get things done.
            </motion.p>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Session</p>
              <p className="text-sm font-medium">#1 Focus Time</p>
            </div>
            <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
              <Settings2 className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Timer */}
          <div className="lg:col-span-5 sticky top-8">
            <Timer />
            <div className="mt-8 p-6 rounded-3xl bg-primary/5 border border-primary/10">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-primary/60 mb-4">Daily Progress</h3>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold">{completedTasks.length}</span>
                <span className="text-muted-foreground pb-1">/ {tasks.length} tasks</span>
              </div>
              <div className="h-2 w-full bg-primary/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: tasks.length ? `${(completedTasks.length / tasks.length) * 100}%` : 0 }}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Tasks */}
          <div className="lg:col-span-7 space-y-8">
            <form onSubmit={addTask} className="relative group">
              <Input
                placeholder="What are you working on?"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="h-14 pl-6 pr-16 rounded-2xl border-2 border-transparent bg-white shadow-sm focus-visible:ring-0 focus-visible:border-primary transition-all text-lg"
              />
              <Button 
                type="submit"
                size="icon" 
                className="absolute right-2 top-2 h-10 w-10 rounded-xl shadow-lg shadow-primary/20"
                disabled={!newTaskTitle.trim()}
              >
                <Plus className="h-6 w-6" />
              </Button>
            </form>

            <Tabs defaultValue="active" className="w-full">
              <div className="flex items-center justify-between mb-4">
                <TabsList className="bg-white/50 backdrop-blur-sm p-1 rounded-xl border">
                  <TabsTrigger value="active" className="rounded-lg px-6 data-[state=active]:shadow-sm">
                    <ListTodo className="w-4 h-4 mr-2" />
                    Active
                  </TabsTrigger>
                  <TabsTrigger value="completed" className="rounded-lg px-6 data-[state=active]:shadow-sm">
                    <History className="w-4 h-4 mr-2" />
                    History
                  </TabsTrigger>
                </TabsList>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {activeTasks.length} Remaining
                </span>
              </div>

              <TabsContent value="active" className="mt-0">
                <ScrollArea className="h-[500px] pr-4 -mr-4">
                  <div className="space-y-3 pb-4">
                    <AnimatePresence mode="popLayout">
                      {activeTasks.length > 0 ? (
                        activeTasks.map((task) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            onToggle={toggleTask}
                            onDelete={deleteTask}
                            onUpdateSubtasks={updateSubtasks}
                          />
                        ))
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-center py-20 bg-white/30 rounded-3xl border-2 border-dashed"
                        >
                          <p className="text-muted-foreground">No active tasks. Time to relax or add one!</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="completed" className="mt-0">
                <ScrollArea className="h-[500px] pr-4 -mr-4">
                  <div className="space-y-3 pb-4">
                    <AnimatePresence mode="popLayout">
                      {completedTasks.length > 0 ? (
                        completedTasks.map((task) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            onToggle={toggleTask}
                            onDelete={deleteTask}
                            onUpdateSubtasks={updateSubtasks}
                          />
                        ))
                      ) : (
                        <div className="text-center py-20 bg-white/30 rounded-3xl border-2 border-dashed">
                          <p className="text-muted-foreground">No completed tasks yet.</p>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}
