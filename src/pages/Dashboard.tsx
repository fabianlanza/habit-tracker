import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { getHabits } from '@/services/api';
import { Habit } from '@/types';
import HabitCard from '@/components/habits/HabitCard';

export default function Dashboard() {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [loading, setLoading] = useState(true);

    // Datos de prueba para diseño
    const habitsDePrueba = [
        {
            _id: '1',
            name: 'Hacer ejercicio',
            emoji: '💪',
            category: 'Salud',
            color: '#10b981',
            frequency: 'daily' as const,
            customDays: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            _id: '2',
            name: 'Leer 30 minutos',
            emoji: '📚',
            category: 'Aprendizaje',
            color: '#f59e0b',
            frequency: 'daily' as const,
            customDays: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            _id: '3',
            name: 'Tomar agua',
            emoji: '💧',
            category: 'Salud',
            color: '#3b82f6',
            frequency: 'daily' as const,
            customDays: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];

    // Estado para tracking de completados
    const [completedHabits, setCompletedHabits] = useState<Set<string>>(new Set(['1', '3']));

    useEffect(() => {
        loadHabits();
    }, []);

    const loadHabits = async () => {
        try {
            const data = await getHabits();
            setHabits(data);
        } catch (error) {
            console.error('Error loading habits:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleHabit = (habitId: string) => {
        setCompletedHabits(prev => {
            const newSet = new Set(prev);
            if (newSet.has(habitId)) {
                newSet.delete(habitId);
            } else {
                newSet.add(habitId);
            }
            return newSet;
        });
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    Mis Hábitos
                </h1>
                <p className="text-gray-600">
                    {new Date().toLocaleDateString('es-ES', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}
                </p>
            </div>

            {/* Habits List */}
            <div className="space-y-4">
                {habitsDePrueba.map((habit, index) => (
                    <HabitCard
                        key={habit._id}
                        habit={habit}
                        streak={index === 0 ? 12 : index === 1 ? 5 : 3}
                        completedToday={completedHabits.has(habit._id)}
                        onToggle={() => toggleHabit(habit._id)}
                    />
                ))}
            </div>

            {/* Add Habit Button */}
            <button className="mt-6 w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Plus size={24} />
                Agregar Nuevo Hábito
            </button>
        </div>
    );
}
