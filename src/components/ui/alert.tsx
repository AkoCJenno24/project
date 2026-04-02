import * as React from 'react';
import { Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive' | 'warning' | 'success';
}

const variantClasses: Record<NonNullable<AlertProps['variant']>, string> = {
  default: 'bg-slate-50 border-slate-200 text-slate-700',
  destructive: 'bg-red-50 border-red-200 text-red-700',
  warning: 'bg-orange-50 border-orange-200 text-orange-700',
  success: 'bg-emerald-50 border-emerald-200 text-emerald-700'
};

const variantIcon: Record<NonNullable<AlertProps['variant']>, React.ReactNode> = {
  default: <Info className="h-4 w-4" />,
  destructive: <XCircle className="h-4 w-4" />, 
  warning: <AlertTriangle className="h-4 w-4" />,
  success: <CheckCircle className="h-4 w-4" />
};

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(({ title, description, variant = 'default', className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex gap-3 rounded-lg border p-4', variantClasses[variant], className)}
    role="alert"
    {...props}
  >
    <div className="mt-0.5">{variantIcon[variant]}</div>
    <div>
      <p className="font-semibold">{title}</p>
      {description ? <p className="text-sm">{description}</p> : null}
    </div>
  </div>
));

Alert.displayName = 'Alert';

export { Alert };
