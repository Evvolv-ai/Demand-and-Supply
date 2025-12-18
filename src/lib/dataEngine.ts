import type { Product, Recommendation, RegionStats } from "../types";
import type { Region } from "../context/RegionContext";

const CATEGORIES = ["Electronics", "Fashion", "Home & Garden", "Beauty", "Sports"];
const PRODUCT_NAMES = [
    "Wireless Earbuds", "Smart Watch", "Running Shoes", "Yoga Mat", "Blender",
    "Coffee Maker", "Gaming Mouse", "Mechanical Keyboard", "Face Serum", "Backpack"
];

const REGIONS: Region[] = ['North', 'South', 'East', 'West'];

// Helper to get random int
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export function generateMockProducts(count: number = 10): Product[] {
    return Array.from({ length: count }).map((_, i) => {
        const name = PRODUCT_NAMES[i % PRODUCT_NAMES.length];

        // Generate regional stats
        const regions: Record<string, RegionStats> = {};
        let totalStock = 0;
        let totalVelocity = 0;
        let totalDemand = 0;
        let totalSat = 0;

        REGIONS.forEach(region => {
            // Variance: make some products high demand in certain regions
            const demandBias = (i % 4 === REGIONS.indexOf(region)) ? 30 : 0;

            const stats = {
                stockLevel: randomInt(0, 150),
                dailySalesVelocity: randomInt(1, 20),
                webDemandIndex: Math.min(100, randomInt(10, 60) + demandBias),
                marketSaturation: randomInt(10, 90)
            };

            regions[region] = stats;
            totalStock += stats.stockLevel;
            totalVelocity += stats.dailySalesVelocity;
            totalDemand += stats.webDemandIndex;
            totalSat += stats.marketSaturation;
        });

        return {
            id: `prod_${i + 1}`,
            name: `${name} ${String.fromCharCode(65 + i)}`,
            category: CATEGORIES[i % CATEGORIES.length],
            price: randomInt(20, 500),
            leadTimeDays: randomInt(3, 14),
            minStockThreshold: randomInt(10, 50),
            globalStats: {
                stockLevel: totalStock,
                dailySalesVelocity: totalVelocity / REGIONS.length,
                webDemandIndex: totalDemand / REGIONS.length,
                marketSaturation: totalSat / REGIONS.length
            },
            regions,
            lastUpdated: new Date().toISOString()
        };
    });
}

export function getRecommendation(product: Product, region: Region = 'Global'): Recommendation {
    const stats = region === 'Global' ? product.globalStats : product.regions[region];
    const { stockLevel, webDemandIndex, marketSaturation, dailySalesVelocity } = stats;
    const { leadTimeDays } = product;

    const daysOfStock = stockLevel / dailySalesVelocity;

    // Logic 1: URGENT REORDER
    if (daysOfStock < leadTimeDays && webDemandIndex > 60) {
        return {
            action: 'URGENT_REORDER',
            score: 95,
            reason: `Stock will run out in ${daysOfStock.toFixed(0)} days. Demand is high in this region.`
        };
    }

    // Logic 2: RUN PROMOTION
    if (daysOfStock > 60 && webDemandIndex < 40) {
        return {
            action: 'RUN_PROMOTION',
            score: 80,
            reason: `Overstocked (${daysOfStock.toFixed(0)} days cover) with falling regional demand.`
        };
    }

    // Logic 3: BUY CAUTIOUSLY
    if (webDemandIndex > 80 && marketSaturation > 80) {
        return {
            action: 'BUY_CAUTIOUSLY',
            score: 60,
            reason: "High regional demand, but market is saturated with competitors."
        };
    }

    return {
        action: 'HEALTHY',
        score: 10,
        reason: "Regional supply meets demand. No immediate action."
    };
}
