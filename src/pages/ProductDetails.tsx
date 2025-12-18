import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, TrendingUp, AlertTriangle, ShieldCheck, DollarSign, Activity } from 'lucide-react';
import type { Product } from '../types';
import { getRecommendation } from '../lib/dataEngine';
import { DemandSupplyChart } from '../components/dashboard/DemandSupplyChart';
import { StatCard } from '../components/dashboard/StatCard';
import { cn } from '../lib/utils';
import { useRegion } from '../context/RegionContext';

export function ProductDetails() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const { selectedRegion } = useRegion();

    const product = state?.product as Product;

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center flex-col gap-4">
                <p>Product not found (demo mode requires navigation from dashboard)</p>
                <button onClick={() => navigate('/')} className="text-indigo-600 underline">Go Home</button>
            </div>
        );
    }

    const stats = selectedRegion === 'Global' ? product.globalStats : product.regions[selectedRegion];
    const rec = getRecommendation(product, selectedRegion);
    const daysOfStock = (stats.stockLevel / stats.dailySalesVelocity).toFixed(1);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/')}
                    className="p-2 rounded-full hover:bg-slate-200 transition-colors"
                >
                    <ArrowLeft className="w-6 h-6 text-slate-600" />
                </button>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        {product.name}
                        <span className="text-sm font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded-md border border-slate-200">
                            ID: {id}
                        </span>
                    </h1>
                    <p className="text-slate-500 uppercase tracking-widest text-xs font-bold mt-1">
                        {product.category} • {selectedRegion} View
                    </p>
                </div>
                <div className="ml-auto flex items-center gap-3">
                    <div className={cn(
                        "px-4 py-2 rounded-lg font-bold flex items-center gap-2",
                        rec.action === 'URGENT_REORDER' ? "bg-red-100 text-red-700" :
                            rec.action === 'RUN_PROMOTION' ? "bg-yellow-100 text-yellow-700" :
                                rec.action === 'BUY_CAUTIOUSLY' ? "bg-orange-100 text-orange-700" :
                                    "bg-green-100 text-green-700"
                    )}>
                        {rec.action === 'URGENT_REORDER' && <AlertTriangle className="w-5 h-5" />}
                        {rec.action === 'HEALTHY' && <ShieldCheck className="w-5 h-5" />}
                        {rec.action.replace('_', ' ')}
                    </div>
                </div>
            </div>

            {/* Deep Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Stock Coverage"
                    value={`${daysOfStock} Days`}
                    trend={`Lead time: ${product.leadTimeDays}d`}
                    trendDirection={parseFloat(daysOfStock) < product.leadTimeDays ? "down" : "up"}
                    icon={<Clock className="w-5 h-5" />}
                    className={parseFloat(daysOfStock) < product.leadTimeDays ? "bg-red-50 border-red-200" : "bg-emerald-50 border-emerald-200"}
                />
                <StatCard
                    title="Daily Velocity"
                    value={`${stats.dailySalesVelocity.toFixed(1)} units`}
                    trend="Avg. Daily Sales"
                    trendDirection="neutral"
                    icon={<Activity className="w-5 h-5" />}
                />
                <StatCard
                    title="Web Demand Saturation"
                    value={`${stats.webDemandIndex.toFixed(0)}%`}
                    trend="Online Search Vol."
                    trendDirection="up"
                    icon={<TrendingUp className="w-5 h-5" />}
                />
                <StatCard
                    title="Revenue Potential"
                    value={`$${(stats.stockLevel * product.price).toLocaleString()}`}
                    trend={`@ $${product.price}/unit`}
                    trendDirection="neutral"
                    icon={<DollarSign className="w-5 h-5" />}
                />
            </div>

            {/* Main Chart Section */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Market Analysis ({selectedRegion})</h3>
                    <div className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                        Internal Stock: {stats.stockLevel} units
                    </div>
                </div>
                <DemandSupplyChart selectedProduct={product} />
                <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-600 text-sm">
                    <strong>Regional Insight:</strong> {rec.reason}
                    <br />
                    Competitor saturation in {selectedRegion} is at <strong>{stats.marketSaturation.toFixed(0)}%</strong>.
                    {stats.marketSaturation > 70 ? " High competition detected, consider price matching." : " Low competition, opportunity to capture market."}
                </div>
            </div>
        </div>
    );
}
