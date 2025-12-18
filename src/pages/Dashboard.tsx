import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Package, AlertCircle } from 'lucide-react';
import type { Product } from '../types';
import { generateMockProducts, getRecommendation } from '../lib/dataEngine';
import { StatCard } from '../components/dashboard/StatCard';
import { ActionCenter } from '../components/dashboard/ActionCenter';
import { InventoryTable } from '../components/dashboard/InventoryTable';
import { DemandSupplyChart } from '../components/dashboard/DemandSupplyChart';
import { useRegion } from '../context/RegionContext';

export function Dashboard() {
    const navigate = useNavigate();
    const { selectedRegion } = useRegion();
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

    useEffect(() => {
        // Simulate fetching data
        const mockData = generateMockProducts(15);
        setProducts(mockData);
        if (mockData.length > 0) {
            setSelectedProductId(mockData[0].id);
        }
    }, []);

    const selectedProduct = products.find(p => p.id === selectedProductId) || null;

    // Calculate aggregate stats for selected region
    const totalStock = products.reduce((acc, p) => {
        const stats = selectedRegion === 'Global' ? p.globalStats : p.regions[selectedRegion];
        return acc + stats.stockLevel;
    }, 0);

    const urgentActions = products.filter(p => getRecommendation(p, selectedRegion).action === 'URGENT_REORDER').length;

    const avgDemand = products.reduce((acc, p) => {
        const stats = selectedRegion === 'Global' ? p.globalStats : p.regions[selectedRegion];
        return acc + stats.webDemandIndex;
    }, 0) / (products.length || 1);

    const recommendations = products.map(p => ({
        productName: p.name,
        rec: getRecommendation(p, selectedRegion)
    })).filter(r => r.rec.action !== 'HEALTHY');

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title={selectedRegion === 'Global' ? "Total Inventory" : `${selectedRegion} Inventory`}
                    value={totalStock.toLocaleString()}
                    icon={<Package className="w-5 h-5" />}
                />
                <StatCard
                    title="Avg Web Demand"
                    value={`${avgDemand.toFixed(0)}/100`}
                    trend="+5%"
                    trendDirection="up"
                    icon={<TrendingUp className="w-5 h-5" />}
                />
                <StatCard
                    title="Urgent Reorders"
                    value={urgentActions.toString()}
                    trend={urgentActions > 0 ? "Action Needed" : "All Good"}
                    trendDirection={urgentActions > 0 ? "down" : "neutral"}
                    icon={<AlertCircle className="w-5 h-5" />}
                    className={urgentActions > 0 ? "border-red-200 bg-red-50/50" : ""}
                />
                <StatCard
                    title="Active SKUs"
                    value={products.length.toString()}
                    icon={<LayoutDashboard className="w-5 h-5" />}
                />
            </div>

            {/* Main Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Inventory List */}
                <div className="lg:col-span-2 space-y-8">
                    <InventoryTable
                        products={products}
                        selectedProductId={selectedProductId}
                        onSelectProduct={(p) => navigate(`/product/${p.id}`, { state: { product: p } })}
                    />
                </div>

                {/* Right Column: Details & Actions */}
                <div className="space-y-8">
                    <ActionCenter recommendations={recommendations} />
                    <div className="relative">
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/50 backdrop-blur-[1px] rounded-2xl opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                            <span className="bg-slate-900 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">Click list for detailed view</span>
                        </div>
                        <DemandSupplyChart selectedProduct={selectedProduct} />
                    </div>
                </div>
            </div>
        </div>
    );
}
