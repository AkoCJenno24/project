import * as React from 'react';
import { cn } from '../../lib/utils';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(({ className, src, alt, fallback, ...props }, ref) => (
  <div className={cn('relative inline-flex h-10 w-10 overflow-hidden rounded-full bg-slate-100 text-sm font-semibold text-slate-500', className)} ref={ref} {...props}>
    {src ? (
      <img src={src} alt={alt || 'Avatar'} className="h-full w-full object-cover" />
    ) : (
      <div className="flex h-full w-full items-center justify-center bg-slate-200 text-slate-700">{fallback || 'AB'}</div>
    )}
  </div>
));

Avatar.displayName = 'Avatar';

export { Avatar };
