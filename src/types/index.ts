export interface Habit {
    _id: string;
    name: string;
    emoji: string;
    category: 'Salud' | 'Productividad' | 'Bienestar' | 'Aprendizaje' | 'Otro';
    color: string;
    frequency: 'daily' | 'custom';
    customDays: string[];
    createdAt: string;
    updatedAt: string;
}

export interface Completion {
    _id: string;
    habitId: string;
    date: string;
    completed: boolean;
    createdAt: string;
}

export interface HabitWithStreak extends Habit {
    currentStreak: number;
    completedToday: boolean;
}

export interface HabitStats {
    totalCompleted: number;
    currentStreak: number;
    bestStreak: number;
    completionRate: number;
}
