export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  subtasks?: string[];
}

export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export interface TimerState {
  mode: TimerMode;
  timeLeft: number;
  isActive: boolean;
}
