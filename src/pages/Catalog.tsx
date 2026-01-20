import { useState, useMemo, type ChangeEvent } from 'react';
import { plants } from '@/data/plants';
import { PlantCard } from '@/components/PlantCard';
import { FilterBar, type Filters } from '@/components/FilterBar';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const Catalog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState<Filters>({
        difficulty: null,
        water: null,
        sun: null,
        isPetSafe: false,
        isAirPurifying: false
    });

    const filteredPlants = useMemo(() => {
        return plants.filter(plant => {
            // Text Search
            const matchesSearch = plant.commonName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase());

            // Filters
            const matchesDifficulty = filters.difficulty ? (
                filters.difficulty === 1 ? plant.difficulty <= 2 : // Easy covers 1-2
                    filters.difficulty === 3 ? plant.difficulty === 3 : // Medium
                        plant.difficulty >= 4 // Hard covers 4-5
            ) : true;

            const matchesSun = filters.sun ? plant.sun === filters.sun : true;
            const matchesPet = filters.isPetSafe ? plant.isPetSafe : true;
            const matchesAir = filters.isAirPurifying ? plant.isAirPurifying : true;

            return matchesSearch && matchesDifficulty && matchesSun && matchesPet && matchesAir;
        });
    }, [searchQuery, filters]);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
                <h1 className="text-4xl font-bold text-nursery-green">Find Your Companion</h1>
                <p className="text-muted-foreground">Browse our collection of hand-picked, healthy plants waiting for a new home.</p>

                {/* Search Bar */}
                <div className="relative max-w-md mx-auto">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by name..."
                        className="pl-9 bg-white/50 backdrop-blur-sm border-nursery-sage/30 focus-visible:ring-nursery-green"
                        value={searchQuery}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <FilterBar filters={filters} setFilters={setFilters} />

            {/* Results Grid */}
            {filteredPlants.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredPlants.map((plant, index) => (
                        <PlantCard key={plant.id} plant={plant} index={index} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="text-muted-foreground text-lg">No plants found matching your criteria.</p>
                    <button
                        onClick={() => {
                            setSearchQuery('');
                            setFilters({ difficulty: null, water: null, sun: null, isPetSafe: false, isAirPurifying: false });
                        }}
                        className="text-nursery-green hover:underline mt-2"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default Catalog;
