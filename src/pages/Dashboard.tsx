import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { getHabits, toggleHabitCompletion, deleteHabit } from '@/services/api';
import { Habit } from '@/types';
import HabitCard from '@/components/habits/HabitCard';
import Modal from '@/components/ui/Modal';
import AddHabitForm from '@/components/habits/AddHabitForm';

export default function Dashboard() {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Estado para tracking de completados (esto idealmente vendría del backend también)
    const [completedHabits, setCompletedHabits] = useState<Set<string>>(new Set());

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

    const handleToggleHabit = async (habitId: string, today: string) => {
        // Optimistic update
        //Le Decimos a react, "Haz el cambio ya"
        setCompletedHabits(prev => {
            const newSet = new Set(prev);
            if (newSet.has(habitId)) {
                newSet.delete(habitId);
            } else {
                newSet.add(habitId);
            }
            return newSet;
        });


        try {
            //enviamos el dato al backend
            await toggleHabitCompletion(habitId, today);
        } catch (error) {
            console.error('Error toggling habit completion:', error);
        }
    };


    const handleDeleteHabit = async (habitId: string) => {
        try {
            await deleteHabit(habitId);
            loadHabits();
        } catch (error) {
            console.error('Error deleting habit:', error);
        }
    }

    const handleHabitCreated = () => {
        setIsModalOpen(false);
        loadHabits(); // Recargar la lista para ver el nuevo hábito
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
            {loading ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">Cargando hábitos...</p>
                </div>
            ) : habits.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                    <div className="text-6xl mb-4">🌱</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Empieza tu aventura
                    </h3>
                    <p className="text-gray-500 mb-6 max-w-md mx-auto">
                        Los pequeños cambios hacen grandes diferencias. Crea tu primer hábito hoy.
                    </p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                    >
                        Crear Primer Hábito
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {habits.map((habit) => (
                        <HabitCard
                            key={habit._id}
                            habit={habit}
                            streak={0} // Por ahora 0, luego lo conectaremos
                            completedToday={completedHabits.has(habit._id)}
                            onToggle={() => handleToggleHabit(habit._id, new Date().toISOString())}
                            onDelete={() => handleDeleteHabit(habit._id)}
                        />
                    ))}
                </div>
            )}

            {/* Floating Action Button (solo si hay hábitos) */}
            {habits.length > 0 && (
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="mt-6 w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                >
                    <Plus size={24} />
                    Agregar Nuevo Hábito
                </button>
            )}

            {/* Modal de Creación */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Nuevo Hábito"
            >
                <AddHabitForm
                    onSuccess={handleHabitCreated}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>
        </div>
    );
}
