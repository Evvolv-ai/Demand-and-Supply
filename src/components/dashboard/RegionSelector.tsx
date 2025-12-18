import { ChevronDown, Globe } from 'lucide-react';
import { useRegion, type Region } from '../../context/RegionContext';
import { cn } from '../../lib/utils';
import { useState } from 'react';

const REGIONS: Region[] = ['Global', 'North', 'South', 'East', 'West'];

export function RegionSelector() {
    const { selectedRegion, setSelectedRegion } = useRegion();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm"
            >
                <div className="p-1 rounded bg-indigo-50 text-indigo-600">
                    <Globe className="w-3.5 h-3.5" />
                </div>
                <span className="text-slate-700 min-w-[60px] text-left">{selectedRegion} View</span>
                <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", isOpen && "rotate-180")} />
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-20 py-2 animate-in fade-in zoom-in duration-200">
                        {REGIONS.map((region) => (
                            <button
                                key={region}
                                onClick={() => {
                                    setSelectedRegion(region);
                                    setIsOpen(false);
                                }}
                                className={cn(
                                    "w-full text-left px-4 py-2 text-sm transition-colors hover:bg-slate-50",
                                    selectedRegion === region ? "text-indigo-600 font-bold bg-indigo-50/50" : "text-slate-600"
                                )}
                            >
                                {region}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
