import { Bot } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="p-2 rounded-lg bg-primary text-primary-foreground">
        <Bot className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold text-primary">Visionary BI</h1>
    </div>
  );
}
