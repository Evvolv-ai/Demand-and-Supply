import type { Product } from '../../types';
import type { RecommendationType } from '../../types';
import { cn } from '../../lib/utils';
import { getRecommendation } from '../../lib/dataEngine';
import { useRegion } from '../../context/RegionContext';

interface InventoryTableProps {
    products: Product[];
    onSelectProduct: (product: Product) => void;
    selectedProductId: string | null;
}

const getStatusBadge = (action: RecommendationType) => {
    switch (action) {
        case 'URGENT_REORDER':
            return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-bold whitespace-nowrap">REORDER</span>;
        case 'RUN_PROMOTION':
            return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-bold whitespace-nowrap">SALE</span>;
        case 'BUY_CAUTIOUSLY':
            return <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-bold whitespace-nowrap">CAUTION</span>;
        default:
            return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold whitespace-nowrap">OK</span>;
    }
}

export function InventoryTable({ products, onSelectProduct, selectedProductId }: InventoryTableProps) {
    const { selectedRegion } = useRegion();

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                            <th className="p-4 font-semibold text-slate-400">#</th>
                            <th className="p-4 font-semibold">Product</th>
                            <th className="p-4 font-semibold text-right">Stock</th>
                            <th className="p-4 font-semibold text-right">Velocity</th>
                            <th className="p-4 font-semibold text-right">Web Demand</th>
                            <th className="p-4 font-semibold text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {products.map((product, idx) => {
                            const stats = selectedRegion === 'Global' ? product.globalStats : product.regions[selectedRegion];
                            const rec = getRecommendation(product, selectedRegion);

                            return (
                                <tr
                                    key={product.id}
                                    onClick={() => onSelectProduct(product)}
                                    className={cn(
                                        "cursor-pointer hover:bg-indigo-50/50 transition-colors group",
                                        selectedProductId === product.id ? "bg-indigo-50" : ""
                                    )}
                                >
                                    <td className="p-4 text-xs font-mono text-slate-300">{idx + 1}</td>
                                    <td className="p-4">
                                        <div className="font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">{product.name}</div>
                                        <div className="text-xs text-slate-500">{product.category}</div>
                                    </td>
                                    <td className="p-4 text-right font-mono text-slate-600">
                                        <span className={cn(stats.stockLevel < product.leadTimeDays * stats.dailySalesVelocity ? "text-red-500 font-bold" : "")}>
                                            {stats.stockLevel.toFixed(0)}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right font-mono text-slate-600">{stats.dailySalesVelocity.toFixed(1)}/d</td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <span className="text-[10px] font-mono text-slate-400">{stats.webDemandIndex.toFixed(0)}%</span>
                                            <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className={cn("h-full rounded-full transition-all duration-1000", stats.webDemandIndex > 70 ? "bg-red-500" : "bg-indigo-500")}
                                                    style={{ width: `${stats.webDemandIndex}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-center">
                                        {getStatusBadge(rec.action)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
