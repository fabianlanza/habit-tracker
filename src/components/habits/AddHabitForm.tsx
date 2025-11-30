import { useState } from 'react';
import { createHabit } from '@/services/api';

interface AddHabitFormProps {
    onSuccess: () => void; // Función para avisar que se creó el hábito
    onCancel: () => void;  // Función para cancelar
}

const EMOJI_OPTIONS = ['💪', '📚', '💧', '🧘‍♂️', '💰', '🎨', '🎸', '🍎'];
const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];

export default function AddHabitForm({ onSuccess, onCancel }: AddHabitFormProps) {
    const [name, setName] = useState('');
    const [emoji, setEmoji] = useState('💪');
    const [category, setCategory] = useState('Salud');
    const [color, setColor] = useState('#3b82f6');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await createHabit({
                name,
                emoji,
                category,
                color,
                frequency: 'daily'
            });
            onSuccess(); // Avisamos al padre que terminamos
        } catch (error) {
            console.error('Error creating habit:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* 1. Nombre del Hábito */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre del Hábito
                </label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: Leer 30 minutos"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    required
                />
            </div>

            {/* 2. Selector de Emoji */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Elige un icono
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {EMOJI_OPTIONS.map((e) => (
                        <button
                            key={e}
                            type="button"
                            onClick={() => setEmoji(e)}
                            className={`text-2xl p-2 rounded-lg transition-all ${emoji === e ? 'bg-blue-100 scale-110' : 'hover:bg-gray-100'
                                }`}
                        >
                            {e}
                        </button>
                    ))}
                </div>
            </div>

            {/* 3. Selector de Color */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color
                </label>
                <div className="flex gap-3">
                    {COLORS.map((c) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => setColor(c)}
                            className={`w-8 h-8 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-offset-2 ring-gray-300' : 'hover:scale-110'
                                }`}
                            style={{ backgroundColor: c }}
                        />
                    ))}
                </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex gap-3 pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                    {loading ? 'Creando...' : 'Crear Hábito'}
                </button>
            </div>
        </form>
    );
}
