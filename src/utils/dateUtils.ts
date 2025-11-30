import { format, subDays, parseISO } from 'date-fns';

export const getTodayString = (): string => {
    return format(new Date(), 'yyyy-MM-dd');
};

export const getPreviousDay = (dateString: string): string => {
    const date = parseISO(dateString);
    return format(subDays(date, 1), 'yyyy-MM-dd');
};

export const formatDate = (dateString: string): string => {
    return format(parseISO(dateString), 'MMM dd, yyyy');
};

export const isConsecutiveDay = (date1: string, date2: string): boolean => {
    const d1 = parseISO(date1);
    const d2 = parseISO(date2);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1;
};
