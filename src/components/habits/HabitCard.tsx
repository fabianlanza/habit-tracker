import { motion } from 'motion/react';
import { Check, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface HabitCardProps {
    habit: {
        _id: string;
        name: string;
        emoji: string;
        category: string;
        color: string;
    };
    streak?: number;
    completedToday?: boolean;
    onToggle?: () => void;
    onDelete?: () => void;
}

export default function HabitCard({
    habit,
    streak = 0,
    completedToday = false,
    onToggle,
    onDelete
}: HabitCardProps) {

    const handleToggle = () => {
        if (onToggle) {
            onToggle();

            // Confetti si se marca como completado
            if (!completedToday) {
                confetti({
                    particleCount: 50,
                    spread: 60,
                    origin: { y: 0.6 }
                });
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 border border-gray-100"
        >
            <div className="flex items-center justify-between">
                {/* Left side - Emoji + Info */}
                <div className="flex items-center gap-4 flex-1">
                    {/* Emoji con fondo de color */}
                    <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
                        style={{
                            backgroundColor: `${habit.color}20`,
                            border: `2px solid ${habit.color}40`
                        }}
                    >
                        {habit.emoji}
                    </div>

                    {/* Habit info */}
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {habit.name}
                        </h3>
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-500 font-medium">
                                {habit.category}
                            </span>
                            {streak > 0 && (
                                <>
                                    <span className="text-gray-300">•</span>
                                    <span className="text-sm font-semibold text-orange-500 flex items-center gap-1">
                                        🔥 {streak} {streak === 1 ? 'día' : 'días'}
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right side - Checkbox */}
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleToggle}
                    className={`
            w-14 h-14 rounded-full flex items-center justify-center
            transition-all duration-200 border-2
            ${completedToday
                            ? 'bg-green-500 border-green-500 shadow-md'
                            : 'bg-white border-gray-300 hover:border-green-400 hover:bg-gray-50'
                        }
          `}
                >
                    {completedToday && (
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        >
                            <Check className="text-white" size={26} strokeWidth={3} />
                        </motion.div>
                    )}
                </motion.button>

                {/* Right side - Delete button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation(); // Para que no marque el hábito al borrar
                        onDelete?.();
                    }}
                    className="ml-4 p-2 text-gray-400 hover:text-red-500 transition-colors rounded-full hover:bg-red-50"
                    title="Eliminar hábito"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </motion.div>
    );
}