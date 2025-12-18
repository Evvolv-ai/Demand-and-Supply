import { ArrowRight, AlertTriangle, TrendingDown, Tag } from 'lucide-react';
import type { Recommendation } from '../../types';
import { cn } from '../../lib/utils';

interface ActionCenterProps {
    recommendations: { productName: string; rec: Recommendation }[];
}

export function ActionCenter({ recommendations }: ActionCenterProps) {
    // Sort by urgency score
    const sortedRecs = [...recommendations].sort((a, b) => b.rec.score - a.rec.score);
    const topRecs = sortedRecs.slice(0, 3);

    return (
        <div className="h-full p-6 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl text-white shadow-xl overflow-hidden relative">
            {/* Decorative Background */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <div className="w-2 h-8 bg-indigo-500 rounded-full" />
                    AI Action Center
                </h2>

                <div className="space-y-4">
                    {topRecs.map(({ productName, rec }, idx) => (
                        <div key={idx} className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/15 transition-colors cursor-pointer group">
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        {rec.action === 'URGENT_REORDER' && <AlertTriangle className="w-4 h-4 text-red-400" />}
                                        {rec.action === 'RUN_PROMOTION' && <Tag className="w-4 h-4 text-yellow-400" />}
                                        {rec.action === 'BUY_CAUTIOUSLY' && <TrendingDown className="w-4 h-4 text-orange-400" />}
                                        <span className={cn(
                                            "text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                                            rec.action === 'URGENT_REORDER' ? "bg-red-500/20 text-red-200" :
                                                rec.action === 'RUN_PROMOTION' ? "bg-yellow-500/20 text-yellow-200" :
                                                    "bg-orange-500/20 text-orange-200"
                                        )}>
                                            {rec.action.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <h4 className="font-semibold text-lg">{productName}</h4>
                                    <p className="text-sm text-indigo-200 mt-1 line-clamp-2">{rec.reason}</p>
                                </div>
                                <div className="p-2 bg-indigo-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {topRecs.length === 0 && (
                    <div className="text-center py-10 opacity-50">
                        All systems healthy. No urgent actions.
                    </div>
                )}
            </div>
        </div>
    );
}
