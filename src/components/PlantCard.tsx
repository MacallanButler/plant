import { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Sun, Wind, PawPrint } from 'lucide-react';
import type { Plant } from '@/data/plants';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface PlantCardProps {
    plant: Plant;
    index: number;
}

export const PlantCard = ({ plant, index }: PlantCardProps) => {
    const [isHovered, setIsHovered] = useState(false);

    // Helper to render multiple icons
    const renderIcons = (count: number, Icon: React.ElementType, colorClass: string) => {
        return Array.from({ length: count }).map((_, i) => (
            <Icon key={i} className={cn("w-3 h-3 md:w-4 md:h-4", colorClass)} fill="currentColor" />
        ));
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="h-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden bg-white/80 backdrop-blur-sm group relative">

                {/* Image Section with Antigravity feel */}
                <div className="relative h-64 overflow-hidden bg-nursery-pale/30">
                    {/* Floating Badge */}
                    {plant.isBeginnerFriendly && (
                        <div className="absolute top-3 left-3 z-20">
                            <Badge variant="success" className="shadow-sm">Beginner Friendly</Badge>
                        </div>
                    )}

                    <motion.div
                        className="w-full h-full"
                        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <img
                            src={plant.imageUrl}
                            alt={plant.commonName}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    {/* Minimal Metrics Overlay (Visible on Hover or Mobile Touch) */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent flex justify-between items-end text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex gap-3">
                            <div className="flex flex-col items-center">
                                <span className="text-[10px] uppercase font-bold tracking-wider mb-1">Water</span>
                                <div className="flex gap-0.5">
                                    {renderIcons(plant.water, Droplets, "text-blue-300")}
                                </div>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[10px] uppercase font-bold tracking-wider mb-1">Light</span>
                                <div className="flex gap-0.5">
                                    <Sun className={cn("w-4 h-4", plant.sun === 'direct' ? "text-yellow-400" : plant.sun === 'partial' ? "text-yellow-200" : "text-gray-300")} fill="currentColor" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="font-bold text-lg text-nursery-dark group-hover:text-nursery-green transition-colors">{plant.commonName}</h3>
                            <p className="text-xs text-muted-foreground italic">{plant.scientificName}</p>
                        </div>
                        {/* Status Icons */}
                        <div className="flex gap-1.5">
                            {plant.isPetSafe && (
                                <div className="p-1 rounded-full bg-green-100 text-green-700" title="Pet Safe">
                                    <PawPrint className="w-3.5 h-3.5" />
                                </div>
                            )}
                            {plant.isAirPurifying && (
                                <div className="p-1 rounded-full bg-blue-100 text-blue-700" title="Air Purifying">
                                    <Wind className="w-3.5 h-3.5" />
                                </div>
                            )}
                        </div>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 md:line-clamp-3">
                        {plant.description}
                    </p>

                    <Button variant="soft" size="sm" className="w-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                        View Care Details
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
    );
};
