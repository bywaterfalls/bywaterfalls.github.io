import { AlertTriangle } from 'lucide-react';

export function AmberBanner({
  title,
  children,
  className = '',
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={`wf-amber-banner flex items-start gap-2.5 px-4 py-3 text-xs leading-relaxed sm:text-sm ${className}`}
    >
      <AlertTriangle
        className="mt-0.5 h-4 w-4 shrink-0 text-wf-amber-text"
        aria-hidden="true"
      />
      <div>
        {title ? <strong className="font-semibold">{title}: </strong> : null}
        {children}
      </div>
    </div>
  );
}
