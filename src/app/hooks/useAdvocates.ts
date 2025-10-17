import { useState, useEffect } from 'react';
import { Advocate } from '../types/advocate';

export function useAdvocates() {
    const [advocates, setAdvocates] = useState<Advocate[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        console.log("fetching advocates...");
        fetch("/api/advocates")
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to fetch advocates');
                }
                return response.json();
            })
            .then((jsonResponse) => {
                const advocatesWithIds = jsonResponse.data.map((advocate: any, index: number) => ({
                    ...advocate,
                    id: advocate.id || index + 1,
                }));
                setAdvocates(advocatesWithIds);
                setIsLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setIsLoading(false);
            });
    }, []);

    return { advocates, isLoading, error };
}