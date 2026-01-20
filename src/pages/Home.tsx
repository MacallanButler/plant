import { motion } from 'framer-motion';
import { ArrowRight, Sun, Droplets, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative py-12 md:py-24 lg:py-32 overflow-hidden">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
                <div className="space-y-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl rounded-3xl md:text-6xl font-bold tracking-tight text-nursery-green mb-4">
                            Bring nature home, <br />
                            <span className="text-nursery-terra">effortlessly.</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-[600px]">
                            Curated plants for easy living. Whether you're a beginner or a green thumb, find your perfect leafy companion.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link to="/catalog">
                            <Button size="lg" variant="nursery" className="w-full sm:w-auto gap-2">
                                Start Growing <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                        <Link to="/guide">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto">
                                Beginner Guide
                            </Button>
                        </Link>
                    </motion.div>

                    <div className="pt-8 flex gap-8 text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Sun className="w-5 h-5 text-nursery-terra" /> Sun-Loved
                        </div>
                        <div className="flex items-center gap-2">
                            <Droplets className="w-5 h-5 text-blue-400" /> Easy Care
                        </div>
                        <div className="flex items-center gap-2">
                            <Heart className="w-5 h-5 text-red-400" /> Pet Safe
                        </div>
                    </div>
                </div>

                <div className="relative">
                    {/* Decorative blobs */}
                    <div className="absolute top-0 right-0 w-72 h-72 bg-nursery-sage/20 rounded-full blur-3xl -z-10 animate-float" />
                    <div className="absolute bottom-0 left-0 w-56 h-56 bg-nursery-terra/10 rounded-full blur-3xl -z-10 animate-sway" />

                    {/* Hero Image / Antigravity elements */}
                    <div className="relative h-[400px] w-full">
                        <motion.div
                            className="absolute top-10 right-10 z-20"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        >
                            <Card className="w-48 overflow-hidden bg-white/80 backdrop-blur border-none shadow-xl transform rotate-3">
                                <img
                                    src="https://images.unsplash.com/photo-1599598425947-330449553649?auto=format&fit=crop&q=80&w=300"
                                    alt="Snake Plant"
                                    className="w-full h-48 object-cover"
                                />
                                <CardContent className="p-3 text-center">
                                    <p className="font-bold text-nursery-dark">Snake Plant</p>
                                    <p className="text-xs text-muted-foreground">Hard to kill</p>
                                </CardContent>
                            </Card>
                        </motion.div>

                        <motion.div
                            className="absolute bottom-10 left-10 z-10"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                        >
                            <Card className="w-40 overflow-hidden bg-white/80 backdrop-blur border-none shadow-xl transform -rotate-3">
                                <img
                                    src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=300"
                                    alt="Monstera"
                                    className="w-full h-40 object-cover"
                                />
                                <CardContent className="p-3 text-center">
                                    <p className="font-bold text-nursery-dark">Monstera</p>
                                    <p className="text-xs text-muted-foreground">The classic</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Home = () => {
    return (
        <div className="space-y-20">
            <Hero />
            {/* Featured Section Placeholder */}
            <section className="text-center space-y-8">
                <h2 className="text-3xl font-bold text-nursery-green">Why Choose Us?</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <Card className="border-none shadow-none bg-transparent">
                        <CardContent className="pt-6">
                            <div className="mx-auto w-12 h-12 bg-nursery-sage/30 rounded-full flex items-center justify-center mb-4">
                                <Sun className="w-6 h-6 text-nursery-dark" />
                            </div>
                            <h3 className="font-semibold mb-2">Locally Grown</h3>
                            <p className="text-muted-foreground">Acclimated to our climate for better health.</p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-none bg-transparent">
                        <CardContent className="pt-6">
                            <div className="mx-auto w-12 h-12 bg-nursery-sage/30 rounded-full flex items-center justify-center mb-4">
                                <Heart className="w-6 h-6 text-nursery-dark" />
                            </div>
                            <h3 className="font-semibold mb-2">Hand Picked</h3>
                            <p className="text-muted-foreground">Every plant is inspected for pests and quality.</p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-none bg-transparent">
                        <CardContent className="pt-6">
                            <div className="mx-auto w-12 h-12 bg-nursery-sage/30 rounded-full flex items-center justify-center mb-4">
                                <Droplets className="w-6 h-6 text-nursery-dark" />
                            </div>
                            <h3 className="font-semibold mb-2">Lifetime Support</h3>
                            <p className="text-muted-foreground">Questions? Bring it back and we'll help.</p>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    );
};

export default Home;
