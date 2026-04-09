import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { TimerMode } from '@/src/types';

const MODES = {
  work: { label: 'Focus', duration: 25 * 60, icon: Brain },
  shortBreak: { label: 'Short Break', duration: 5 * 60, icon: Coffee },
  longBreak: { label: 'Long Break', duration: 15 * 60, icon: Coffee },
};

export function Timer() {
  const [mode, setMode] = React.useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = React.useState(MODES.work.duration);
  const [isActive, setIsActive] = React.useState(false);

  React.useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play sound or notification here
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode].duration);
  };

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(MODES[newMode].duration);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((MODES[mode].duration - timeLeft) / MODES[mode].duration) * 100;

  return (
    <Card className="w-full max-w-md mx-auto overflow-hidden border-none shadow-xl bg-white/50 backdrop-blur-sm">
      <CardHeader className="text-center pb-2">
        <div className="flex justify-center gap-2 mb-4">
          {(Object.keys(MODES) as TimerMode[]).map((m) => {
            const Icon = MODES[m].icon;
            return (
              <Button
                key={m}
                variant={mode === m ? 'default' : 'ghost'}
                size="sm"
                onClick={() => switchMode(m)}
                className="rounded-full px-4"
              >
                <Icon className="w-4 h-4 mr-2" />
                {MODES[m].label}
              </Button>
            );
          })}
        </div>
        <CardTitle className="text-7xl font-light tracking-tighter tabular-nums">
          {formatTime(timeLeft)}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 pt-4">
        <Progress value={progress} className="h-1" />
        <div className="flex justify-center gap-4">
          <Button
            size="lg"
            variant="outline"
            className="w-32 rounded-full border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            onClick={toggleTimer}
          >
            {isActive ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
            {isActive ? 'Pause' : 'Start'}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full hover:bg-secondary"
            onClick={resetTimer}
          >
            <RotateCcw className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
