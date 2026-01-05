'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'subtle' | 'strong' | 'liquid';
    glow?: 'none' | 'primary' | 'success' | 'warning';
    children: React.ReactNode;
}

export function GlassCard({
    variant = 'default',
    glow = 'none',
    className,
    children,
    style,
    ...props
}: GlassCardProps) {
    // Inline styles for liquid variant to guarantee backdrop-filter works
    const liquidStyles: React.CSSProperties = variant === 'liquid' ? {
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: '1px solid rgba(255, 255, 255, 0.6)',
        boxShadow: '0 12px 48px -8px rgba(0, 0, 0, 0.15), inset 0 2px 0 rgba(255, 255, 255, 0.9)',
    } : {};

    return (
        <div
            className={cn(
                'rounded-2xl transition-all duration-300',
                {
                    glass: variant === 'default',
                    'glass-subtle': variant === 'subtle',
                    'glass-strong': variant === 'strong',
                    'glow-primary': glow === 'primary',
                    'glow-success': glow === 'success',
                    'glow-warning': glow === 'warning',
                },
                className
            )}
            style={{ ...liquidStyles, ...style }}
            {...props}
        >
            {children}
        </div>
    );
}

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'primary' | 'subtle' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

export function GlassButton({
    variant = 'default',
    size = 'md',
    className,
    children,
    ...props
}: GlassButtonProps) {
    return (
        <button
            className={cn(
                'font-medium rounded-xl transition-all duration-200 active:scale-95',
                {
                    'glass hover:bg-white/30': variant === 'default',
                    'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'primary',
                    'glass-subtle hover:bg-white/40': variant === 'subtle',
                    'hover:bg-white/10': variant === 'ghost',
                },
                {
                    'px-3 py-1.5 text-sm': size === 'sm',
                    'px-4 py-2 text-sm': size === 'md',
                    'px-6 py-3 text-base': size === 'lg',
                },
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

export function GlassInput({
    icon,
    className,
    ...props
}: GlassInputProps) {
    return (
        <div className={cn('relative flex items-center', className)}>
            {icon && (
                <div className="absolute left-3 text-muted-foreground pointer-events-none">
                    {icon}
                </div>
            )}
            <input
                className={cn(
                    'w-full glass rounded-xl px-4 py-3 text-sm placeholder:text-muted-foreground',
                    'focus:outline-none focus:ring-2 focus:ring-primary/30',
                    icon && 'pl-10'
                )}
                {...props}
            />
        </div>
    );
}

interface StatusBadgeProps {
    status: 'active' | 'pending' | 'expired' | 'passed' | 'warning' | 'violation';
    children: React.ReactNode;
}

export function StatusBadge({ status, children }: StatusBadgeProps) {
    const colors = {
        active: 'bg-green-500/15 text-green-600 border-green-500/30',
        pending: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30',
        expired: 'bg-red-500/15 text-red-600 border-red-500/30',
        passed: 'bg-green-500/15 text-green-600 border-green-500/30',
        warning: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30',
        violation: 'bg-red-500/15 text-red-600 border-red-500/30',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                colors[status]
            )}
        >
            {children}
        </span>
    );
}

interface KPICardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon?: React.ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
}

export function KPICard({ title, value, subtitle, icon, trend, trendValue }: KPICardProps) {
    return (
        <GlassCard className="p-3 sm:p-4 relative overflow-hidden min-h-[100px]">
            <div className="flex flex-col h-full">
                <p className="text-xs sm:text-sm text-muted-foreground leading-tight">{title}</p>
                <p className="text-xl sm:text-2xl font-semibold mt-1">{value}</p>
                {subtitle && (
                    <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
                )}
                {trend && trendValue && (
                    <p
                        className={cn(
                            'text-xs font-medium mt-auto pt-1',
                            trend === 'up' && 'text-green-500',
                            trend === 'down' && 'text-red-500',
                            trend === 'neutral' && 'text-muted-foreground'
                        )}
                    >
                        {trend === 'up' && '↑'}
                        {trend === 'down' && '↓'}
                        {trend === 'neutral' && '→'} {trendValue}
                    </p>
                )}
            </div>
            {icon && (
                <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-primary/10 text-primary opacity-60">
                    {icon}
                </div>
            )}
        </GlassCard>
    );
}

interface InsightCardProps {
    type: 'warning' | 'info' | 'success' | 'action';
    title: string;
    message: string;
    actionLabel?: string;
    onAction?: () => void;
}

export function InsightCard({ type, title, message, actionLabel, onAction }: InsightCardProps) {
    const colors = {
        warning: 'border-l-yellow-500',
        info: 'border-l-blue-500',
        success: 'border-l-green-500',
        action: 'border-l-purple-500',
    };

    const icons = {
        warning: '⚠️',
        info: 'ℹ️',
        success: '✓',
        action: '→',
    };

    return (
        <GlassCard className={cn('p-4 border-l-4', colors[type])}>
            <div className="flex items-start gap-3">
                <span className="text-lg">{icons[type]}</span>
                <div className="flex-1">
                    <h4 className="font-medium text-sm">{title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{message}</p>
                    {actionLabel && (
                        <button
                            onClick={onAction}
                            className="text-xs font-medium text-primary mt-2 hover:underline"
                        >
                            {actionLabel}
                        </button>
                    )}
                </div>
            </div>
        </GlassCard>
    );
}
