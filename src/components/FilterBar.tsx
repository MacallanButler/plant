import { Button } from './ui/button';
import { Sun, Brain, Wind, PawPrint, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Dispatch, SetStateAction } from 'react';

export interface Filters {
    difficulty: number | null;
    water: number | null;
    sun: string | null;
    isPetSafe: boolean;
    isAirPurifying: boolean;
}

interface FilterBarProps {
    filters: Filters;
    setFilters: Dispatch<SetStateAction<Filters>>;
}

export const FilterBar = ({ filters, setFilters }: FilterBarProps) => {

    const toggleFilter = (key: keyof Filters, value: any) => {
        setFilters(prev => ({
            ...prev,
            [key]: prev[key] === value ? null : value
        }));
    };

    const toggleBool = (key: keyof Filters) => {
        setFilters(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const clearFilters = () => {
        setFilters({
            difficulty: null,
            water: null,
            sun: null,
            isPetSafe: false,
            isAirPurifying: false
        });
    };

    const hasActiveFilters = Object.values(filters).some(v => v !== null && v !== false);

    return (
        <div className="space-y-4 mb-8">
            <div className="flex flex-wrap gap-2 items-center justify-center">
                {/* Difficulty */}
                <div className="flex bg-white rounded-full p-1 shadow-sm border">
                    {[1, 3, 5].map((level) => (
                        <Button
                            key={level}
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleFilter('difficulty', level)} // Simplified: 1=Easy, 3=Med, 5=Hard
                            className={cn(
                                "rounded-full h-8 px-3 text-xs gap-1.5",
                                filters.difficulty === level ? "bg-nursery-green text-white hover:bg-nursery-green hover:text-white" : "text-muted-foreground"
                            )}
                        >
                            <Brain className="w-3.5 h-3.5" />
                            {level === 1 ? 'Easy' : level === 3 ? 'Medium' : 'Hard'}
                        </Button>
                    ))}
                </div>

                {/* Light */}
                <div className="flex bg-white rounded-full p-1 shadow-sm border">
                    {['low', 'partial', 'direct'].map((level) => (
                        <Button
                            key={level}
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleFilter('sun', level)}
                            className={cn(
                                "rounded-full h-8 px-3 text-xs gap-1.5 capitalize",
                                filters.sun === level ? "bg-yellow-400 text-yellow-900 hover:bg-yellow-400" : "text-muted-foreground"
                            )}
                        >
                            <Sun className="w-3.5 h-3.5" />
                            {level} Light
                        </Button>
                    ))}
                </div>

                {/* Toggles */}
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleBool('isPetSafe')}
                    className={cn(
                        "rounded-full h-10 border-dashed",
                        filters.isPetSafe ? "border-solid border-green-500 bg-green-50 text-green-700" : "text-muted-foreground"
                    )}
                >
                    <PawPrint className="w-4 h-4 mr-1.5" /> Pet Safe
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleBool('isAirPurifying')}
                    className={cn(
                        "rounded-full h-10 border-dashed",
                        filters.isAirPurifying ? "border-solid border-blue-500 bg-blue-50 text-blue-700" : "text-muted-foreground"
                    )}
                >
                    <Wind className="w-4 h-4 mr-1.5" /> Air Purifying
                </Button>

                {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground hover:text-red-500">
                        <X className="w-4 h-4 mr-1" /> Clear All
                    </Button>
                )}
            </div>
        </div>
    );
};
