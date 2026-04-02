import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, children, ...props }, ref) => (
    <label className={cn('inline-flex items-center gap-2', className)}>
      <input
        type="checkbox"
        ref={ref}
        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
        {...props}
      />
      <span className="text-sm text-slate-700">{children}</span>
    </label>
  )
);

Checkbox.displayName = 'Checkbox';

export { Checkbox };
