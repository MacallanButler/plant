import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-nursery-cream flex flex-col font-sans text-nursery-dark relative overflow-x-hidden">
            {/* Background Texture/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-nursery-pale/50 to-nursery-cream -z-10 pointer-events-none" />

            <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-nursery-sage/20">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <NavLink to="/" className="flex items-center gap-2 text-nursery-green hover:opacity-80 transition-opacity">
                        <Leaf className="w-6 h-6 fill-current" />
                        <span className="text-xl font-bold tracking-tight">Pot & Petal</span>
                    </NavLink>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        <NavLink to="/" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-nursery-green", isActive ? "text-nursery-green" : "text-muted-foreground")}>
                            Home
                        </NavLink>
                        <NavLink to="/catalog" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-nursery-green", isActive ? "text-nursery-green" : "text-muted-foreground")}>
                            Plants
                        </NavLink>
                        <NavLink to="/guide" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-nursery-green", isActive ? "text-nursery-green" : "text-muted-foreground")}>
                            Beginner Guide
                        </NavLink>
                        <NavLink to="/about" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-nursery-green", isActive ? "text-nursery-green" : "text-muted-foreground")}>
                            About
                        </NavLink>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </Button>
                </div>
            </header>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-nursery-sage/20 shadow-lg z-40 p-4 flex flex-col gap-4"
                    >
                        <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium p-2 hover:bg-muted rounded-md">Home</NavLink>
                        <NavLink to="/catalog" onClick={() => setIsMenuOpen(false)} className="text-base font-medium p-2 hover:bg-muted rounded-md">Plants</NavLink>
                        <NavLink to="/guide" onClick={() => setIsMenuOpen(false)} className="text-base font-medium p-2 hover:bg-muted rounded-md">Beginner Guide</NavLink>
                        <NavLink to="/about" onClick={() => setIsMenuOpen(false)} className="text-base font-medium p-2 hover:bg-muted rounded-md">About</NavLink>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 container mx-auto px-4 py-8">
                <Outlet />
            </main>

            <footer className="border-t border-nursery-sage/20 bg-white/50 py-8">
                <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Pot & Petal Nursery. Growing with love.</p>
                </div>
            </footer>
        </div>
    );
};
