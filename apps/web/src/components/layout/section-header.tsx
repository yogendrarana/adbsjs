import { cn } from '@/lib/utils';

function Crosshair({ className }: { className: string }) {
  return (
    <svg
      width="7"
      height="7"
      viewBox="0 0 7 7"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none absolute text-muted-foreground/60', className)}
    >
      <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function SectionHeader({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative flex items-center border-y border-dashed border-border bg-hatch px-6 py-3',
        className
      )}
    >
      <Crosshair className="-top-[3.5px] -left-[3.5px]" />
      <Crosshair className="-top-[3.5px] -right-[3.5px]" />
      <Crosshair className="-bottom-[3.5px] -left-[3.5px]" />
      <Crosshair className="-bottom-[3.5px] -right-[3.5px]" />
      <h2 className="border bg-background px-2.5 py-0.5 text-lg font-bold tracking-tight text-foreground">
        {title}
      </h2>
    </div>
  );
}
