import { motion, AnimatePresence } from 'framer-motion';
import { Shovel, Droplets, Sun, Sprout, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

// Guide Data
const guides = [
    {
        id: 'soil',
        title: 'Soil Basics',
        icon: Shovel,
        color: 'text-amber-600',
        content: `Don't use garden soil for indoor plants! It's too heavy and can bring in pests. Instead, use a potting mix. For most plants, a standard high-quality potting mix works wonders. Succulents need "cactus mix" which drains faster.`
    },
    {
        id: 'water',
        title: 'Watering 101',
        icon: Droplets,
        color: 'text-blue-500',
        content: `The #1 killer of houseplants is overwatering. Most plants prefer to dry out slightly between waterings. Stick your finger an inch into the soil – if it feels dry, it's time to water. If it's damp, wait a few days.`
    },
    {
        id: 'light',
        title: 'Let There Be Light',
        icon: Sun,
        color: 'text-yellow-500',
        content: `Low light doesn't mean no light! All plants need light to eat. South-facing windows are brightest (good for succulents), while North-facing are dimmer (good for snake plants). East/West are the happy medium.`
    },
    {
        id: 'planters',
        title: 'Choosing a Pot',
        icon: Sprout,
        color: 'text-green-600',
        content: `Always choose a pot with drainage holes. If you find a cute pot without holes (a cachepot), keep the plant in its plastic nursery pot and just set it inside the decorative one. This prevents root rot.`
    }
];

export const Guide = () => {
    const [openGuide, setOpenGuide] = useState<string | null>(null);

    return (
        <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in duration-700">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-nursery-green">Growing Together</h1>
                <p className="text-muted-foreground text-lg">Simple tips to help your green friends thrive, not just survive.</p>
            </div>

            <div className="grid gap-4">
                {guides.map((guide) => {
                    const isOpen = openGuide === guide.id;
                    const Icon = guide.icon;

                    return (
                        <motion.div
                            key={guide.id}
                            initial={false}
                            className="overflow-hidden"
                        >
                            <Card
                                className={cn(
                                    "cursor-pointer border-l-4 transition-all duration-300 hover:shadow-md",
                                    isOpen ? "border-l-nursery-green scale-[1.02]" : "border-l-transparent"
                                )}
                                onClick={() => setOpenGuide(isOpen ? null : guide.id)}
                            >
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className={cn("mt-1 p-2 rounded-full bg-slate-100", guide.color)}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between pb-2">
                                            <h3 className="font-bold text-lg text-nursery-dark">{guide.title}</h3>
                                            {isOpen ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                                        </div>

                                        <AnimatePresence>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <p className="text-muted-foreground leading-relaxed pt-2 border-t border-dashed border-slate-200 mt-2">
                                                        {guide.content}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {!isOpen && (
                                            <p className="text-sm text-muted-foreground line-clamp-1">
                                                {guide.content}
                                            </p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>

            {/* Beginner Tip Section */}
            <div className="bg-nursery-green/10 rounded-2xl p-8 text-center space-y-4">
                <h2 className="text-2xl font-bold text-nursery-dark">Still Unsure?</h2>
                <p className="text-muted-foreground">Don't worry, every expert gardener has killed a few plants. It's part of the process! Start with something easy like a Snake Plant or ZZ Plant.</p>
            </div>
        </div>
    );
};

export default Guide;
