import { useState, useEffect } from 'react';

// Using relative path, Vite proxy will handle the redirect to localhost:3000
const API_URL = '/api';

const INITIAL_DATA = {
    users: ['Staff A', 'Staff B', 'Staff C', 'Staff D'],
    logs: []
};

export const useData = () => {
    const [data, setData] = useState(INITIAL_DATA);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch data on mount and poll every 5 seconds
    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // Polling for sync
        return () => clearInterval(interval);
    }, []);

    const fetchData = async () => {
        try {
            const response = await fetch(`${API_URL}/data`);
            if (!response.ok) throw new Error('Failed to fetch data');
            const jsonData = await response.json();
            setData(jsonData);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError(err.message);
            // Fallback to initial if failed (or handled mainly by UI showing offline)
        }
    };

    const addLog = async (log) => {
        try {
            const response = await fetch(`${API_URL}/log`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(log),
            });

            if (!response.ok) throw new Error('Failed to save log');

            const result = await response.json();
            // Optimistic update or use server response
            setData(result.data); // Server returns updated full data object
            return true;
        } catch (err) {
            console.error(err);
            alert('Error saving data: ' + err.message);
            return false;
        }
    };

    const getStats = () => {
        const total = {
            access: 0,
            approach: 0,
            engagement: 0,
            signup: 0
        };

        const byUser = {};

        // Initialize map
        if (data.users) {
            data.users.forEach(user => {
                byUser[user] = { access: 0, approach: 0, engagement: 0, signup: 0 };
            });
        }

        if (data.logs) {
            data.logs.forEach(log => {
                if (log.access) total.access++;
                if (log.approach) total.approach++;
                if (log.engagement) total.engagement++;
                if (log.signup) total.signup++;

                if (byUser[log.user]) {
                    if (log.access) byUser[log.user].access++;
                    if (log.approach) byUser[log.user].approach++;
                    if (log.engagement) byUser[log.user].engagement++;
                    if (log.signup) byUser[log.user].signup++;
                }
            });
        }

        return { total, byUser };
    };

    const resetData = async () => {
        if (confirm('Are you sure you want to reset all data (on all devices)?')) {
            try {
                await fetch(`${API_URL}/reset`, { method: 'POST' });
                fetchData();
            } catch (err) {
                alert('Reset failed');
            }
        }
    };

    return {
        users: data.users,
        logs: data.logs,
        loading,
        error,
        addLog,
        getStats,
        resetData
    };
};
