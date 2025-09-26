import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export default function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <div className={cn("mb-6", className)}>
      <h2 className="text-3xl font-bold tracking-tight text-primary">{title}</h2>
      {description && (
        <p className="mt-1 text-lg text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
