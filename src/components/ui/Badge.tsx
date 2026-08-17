import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'safe' | 'warning' | 'suspicious' | 'danger' | 'neutral';
  className?: string;
}

export function Badge({ children, variant = 'neutral', className, ...props }: BadgeProps) {
  const variantStyles = {
    beginner: 'bg-safeGreen/10 text-safeGreen border-safeGreen/30',
    intermediate: 'bg-warningYellow/10 text-warningYellow border-warningYellow/30',
    advanced: 'bg-suspiciousOrange/10 text-suspiciousOrange border-suspiciousOrange/30',
    expert: 'bg-dangerRed/10 text-dangerRed border-dangerRed/30',
    safe: 'bg-safeGreen/10 text-safeGreen border-safeGreen/30',
    warning: 'bg-warningYellow/10 text-warningYellow border-warningYellow/30',
    suspicious: 'bg-suspiciousOrange/10 text-suspiciousOrange border-suspiciousOrange/30',
    danger: 'bg-dangerRed/10 text-dangerRed border-dangerRed/30',
    neutral: 'bg-accentCyan/10 text-accentCyan border-accentCyan/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono border',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}