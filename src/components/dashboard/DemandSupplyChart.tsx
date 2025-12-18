import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Product } from '../../types';
import { useRegion } from '../../context/RegionContext';

interface DemandSupplyChartProps {
    selectedProduct: Product | null;
}

// Generate mock history for a product based on region
const generateHistory = (product: Product | null, region: string) => {
    if (!product) return [];

    const stats = region === 'Global' ? product.globalStats : product.regions[region];
    const points = [];
    const today = new Date();

    for (let i = 14; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);

        // Randomize slightly around the current stats
        const randomFactor = (Math.random() - 0.5) * 5;

        points.push({
            date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            sales: Math.max(0, stats.dailySalesVelocity + randomFactor),
            webDemand: Math.max(0, Math.min(100, stats.webDemandIndex + randomFactor * 2)),
        });
    }
    return points;
};

export function DemandSupplyChart({ selectedProduct }: DemandSupplyChartProps) {
    const { selectedRegion } = useRegion();
    const data = generateHistory(selectedProduct, selectedRegion);

    if (!selectedProduct) {
        return (
            <div className="h-64 flex items-center justify-center text-slate-400 bg-white/50 backdrop-blur-sm rounded-2xl border border-dashed border-slate-300">
                Select a product to view trends
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-in zoom-in duration-300">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Demand vs Sales ({selectedRegion})</h3>
                    <p className="text-sm text-slate-500">14-day trend analysis</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-indigo-500" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase">My Sales</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Demand</span>
                    </div>
                </div>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                        <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                        <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                            itemStyle={{ padding: '2px 0' }}
                        />
                        <Area
                            yAxisId="left"
                            type="monotone"
                            dataKey="sales"
                            name="Units Sold"
                            stroke="#6366f1"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorSales)"
                        />
                        <Area
                            yAxisId="right"
                            type="monotone"
                            dataKey="webDemand"
                            name="Demand Index"
                            stroke="#f43f5e"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorDemand)"
                            strokeDasharray="5 5"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
