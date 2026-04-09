import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Task } from '@/src/types';
import { suggestSubtasks } from '@/src/lib/gemini';
import { motion, AnimatePresence } from 'motion/react';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateSubtasks: (id: string, subtasks: string[]) => void;
  key?: string;
}

export function TaskCard({ task, onToggle, onDelete, onUpdateSubtasks }: TaskCardProps) {
  const [isExpanding, setIsExpanding] = React.useState(false);
  const [isLoadingAI, setIsLoadingAI] = React.useState(false);

  const handleAISuggest = async () => {
    if (task.subtasks?.length) return;
    setIsLoadingAI(true);
    const subtasks = await suggestSubtasks(task.title);
    onUpdateSubtasks(task.id, subtasks);
    setIsLoadingAI(false);
    setIsExpanding(true);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <Card className={`group transition-all duration-300 border-none shadow-sm hover:shadow-md ${task.completed ? 'bg-muted/50' : 'bg-white'}`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Checkbox
              checked={task.completed}
              onCheckedChange={() => onToggle(task.id)}
              className="h-5 w-5 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                {task.title}
              </p>
              {task.subtasks && task.subtasks.length > 0 && (
                <Badge variant="secondary" className="mt-1 text-[10px] h-4 px-1.5 font-normal bg-blue-50 text-blue-600 border-blue-100">
                  {task.subtasks.length} subtasks
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {!task.completed && !task.subtasks?.length && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-purple-500 hover:text-purple-600 hover:bg-purple-50"
                  onClick={handleAISuggest}
                  disabled={isLoadingAI}
                >
                  <Sparkles className={`h-4 w-4 ${isLoadingAI ? 'animate-pulse' : ''}`} />
                </Button>
              )}
              {task.subtasks && task.subtasks.length > 0 && (
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8"
                  onClick={() => setIsExpanding(!isExpanding)}
                >
                  {isExpanding ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>
              )}
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => onDelete(task.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {isExpanding && task.subtasks && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pl-9 space-y-2 border-l-2 border-muted ml-2.5">
                  {task.subtasks.map((sub, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                      {sub}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}
