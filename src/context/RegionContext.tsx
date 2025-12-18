import { createContext, useContext, useState, type ReactNode } from 'react';

export type Region = 'Global' | 'North' | 'South' | 'East' | 'West';

interface RegionContextType {
    selectedRegion: Region;
    setSelectedRegion: (region: Region) => void;
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

export function RegionProvider({ children }: { children: ReactNode }) {
    const [selectedRegion, setSelectedRegion] = useState<Region>('Global');

    return (
        <RegionContext.Provider value={{ selectedRegion, setSelectedRegion }}>
            {children}
        </RegionContext.Provider>
    );
}

export function useRegion() {
    const context = useContext(RegionContext);
    if (context === undefined) {
        throw new Error('useRegion must be used within a RegionProvider');
    }
    return context;
}
