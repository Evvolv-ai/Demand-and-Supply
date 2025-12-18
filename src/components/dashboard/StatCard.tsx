import React from 'react';
import { cn } from '../../lib/utils';

interface StatCardProps {
    title: string;
    value: string;
    trend?: string;
    trendDirection?: 'up' | 'down' | 'neutral';
    icon: React.ReactNode;
    className?: string;
}

export function StatCard({ title, value, trend, trendDirection, icon, className }: StatCardProps) {
    return (
        <div className={cn("p-6 rounded-2xl bg-white/50 backdrop-blur-md border border-slate-200 shadow-sm hover:shadow-md transition-all", className)}>
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-slate-500">{title}</p>
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    {icon}
                </div>
            </div>
            <div className="flex items-end justify-between">
                <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
                {trend && (
                    <span className={cn(
                        "text-xs font-medium px-2 py-1 rounded-full",
                        trendDirection === 'up' ? "bg-green-100 text-green-700" :
                            trendDirection === 'down' ? "bg-red-100 text-red-700" :
                                "bg-slate-100 text-slate-600"
                    )}>
                        {trend}
                    </span>
                )}
            </div>
        </div>
    );
}
