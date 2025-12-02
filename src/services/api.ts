const API_URL = 'http://localhost:3001/api';

// Hábitos
export const getHabits = async () => {
    // Enviamos la fecha local para que el backend sepa qué día es para nosotros
    const today = new Date().toISOString().split('T')[0];
    const response = await fetch(`${API_URL}/habits?date=${today}`);
    return response.json();
};

export const createHabit = async (data: any) => {
    const response = await fetch(`${API_URL}/habits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
};

export const updateHabit = async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/habits/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
};

export const deleteHabit = async (id: string) => {
    const response = await fetch(`${API_URL}/habits/${id}`, {
        method: 'DELETE'
    });
    return response.json();
};

// Completaciones
export const toggleHabitCompletion = async (habitId: string, date: string) => {
    const response = await fetch(`${API_URL}/habits/${habitId}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date })
    });
    return response.json();
};

export const getHabitStreak = async (habitId: string) => {
    const response = await fetch(`${API_URL}/habits/${habitId}/streak`);
    return response.json();
};

export const getHabitStats = async (habitId: string) => {
    const response = await fetch(`${API_URL}/habits/${habitId}/stats`);
    return response.json();
};
