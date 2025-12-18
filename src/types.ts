export type RecommendationType = 'URGENT_REORDER' | 'RUN_PROMOTION' | 'HEALTHY' | 'BUY_CAUTIOUSLY';

export interface RegionStats {
    stockLevel: number;
    dailySalesVelocity: number;
    webDemandIndex: number;
    marketSaturation: number;
}

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    leadTimeDays: number;
    minStockThreshold: number;

    // Regional Data
    globalStats: RegionStats;
    regions: Record<string, RegionStats>;

    lastUpdated: string;
}

export interface Recommendation {
    action: RecommendationType;
    score: number;
    reason: string;
}
