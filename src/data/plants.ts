export interface Plant {
    id: string;
    commonName: string;
    scientificName: string;
    imageUrl: string;
    difficulty: 1 | 2 | 3 | 4 | 5; // 1 = Easy, 5 = Expert
    water: 1 | 2 | 3 | 4 | 5; // 1 = Low, 5 = High
    sun: 'low' | 'partial' | 'direct';
    isAirPurifying: boolean;
    isPetSafe: boolean;
    isBeginnerFriendly: boolean;
    description: string;
    price?: number; // Optional since it's a template, but useful for UI
}

export const plants: Plant[] = [
    {
        id: '1',
        commonName: 'Snake Plant',
        scientificName: 'Dracaena trifasciata',
        imageUrl: 'https://images.unsplash.com/photo-1599598425947-330449553649?auto=format&fit=crop&q=80',
        difficulty: 1,
        water: 1,
        sun: 'low',
        isAirPurifying: true,
        isPetSafe: false,
        isBeginnerFriendly: true,
        description: 'The ultimate beginner plant. Thrives on neglect and purifies the air.',
    },
    {
        id: '2',
        commonName: 'Monstera',
        scientificName: 'Monstera deliciosa',
        imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80',
        difficulty: 2,
        water: 3,
        sun: 'partial',
        isAirPurifying: true,
        isPetSafe: false,
        isBeginnerFriendly: false,
        description: 'Iconic split leaves that bring a tropical vibe to any room.',
    },
    {
        id: '3',
        commonName: 'Spider Plant',
        scientificName: 'Chlorophytum comosum',
        imageUrl: 'https://images.unsplash.com/photo-1572688484279-a0e275df9ae0?auto=format&fit=crop&q=80',
        difficulty: 1,
        water: 2,
        sun: 'partial',
        isAirPurifying: true,
        isPetSafe: true,
        isBeginnerFriendly: true,
        description: 'Fast-growing, pet-safe, and produces cute "spiderettes".',
    },
    {
        id: '4',
        commonName: 'Fiddle Leaf Fig',
        scientificName: 'Ficus lyrata',
        imageUrl: 'https://images.unsplash.com/photo-1597054887204-74898fc822b0?auto=format&fit=crop&q=80',
        difficulty: 4,
        water: 3,
        sun: 'direct',
        isAirPurifying: false,
        isPetSafe: false,
        isBeginnerFriendly: false,
        description: 'A stunning statement piece that demands attention and bright light.',
    },
    {
        id: '5',
        commonName: 'ZZ Plant',
        scientificName: 'Zamioculcas zamiifolia',
        imageUrl: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&q=80',
        difficulty: 1,
        water: 1,
        sun: 'low',
        isAirPurifying: true,
        isPetSafe: false,
        isBeginnerFriendly: true,
        description: 'Shiny, waxy leaves that look polished. Extremely drought tolerant.',
    }
];
