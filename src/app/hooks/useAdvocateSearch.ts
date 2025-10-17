import { useMemo } from 'react';
import { Advocate } from '../types/advocate';

function formatPhoneNumber(phone: number): string {
    const phoneStr = phone.toString();
    return `(${phoneStr.slice(0, 3)}) ${phoneStr.slice(3, 6)}-${phoneStr.slice(6)}`;
}

function createSearchableText(advocate: Advocate): string {
    return [
        // Names in multiple formats
        `${advocate.firstName} ${advocate.lastName}`,
        `${advocate.lastName}, ${advocate.firstName}`,
        advocate.firstName,
        advocate.lastName,

        // Location and degree
        advocate.city,
        advocate.degree,

        // Experience with context
        `${advocate.yearsOfExperience}`,
        `${advocate.yearsOfExperience} years`,
        `${advocate.yearsOfExperience} year${advocate.yearsOfExperience === 1 ? '' : 's'}`,
        `experience`,

        // Phone in multiple formats
        advocate.phoneNumber.toString(),
        formatPhoneNumber(advocate.phoneNumber),

        // Specialties as individual and combined
        ...advocate.specialties,
        advocate.specialties.join(' '),
    ]
        .map(item => item.toLowerCase())
        .join(' ');
}

export function useAdvocateSearch(advocates: Advocate[], searchTerm: string): Advocate[] {
    return useMemo(() => {
        if (!searchTerm.trim()) {
            return advocates;
        }

        const searchLower = searchTerm.toLowerCase().trim();
        const searchTerms = searchLower.split(/\s+/).filter(term => term.length > 0);

        return advocates.filter((advocate) => {
            const searchableText = createSearchableText(advocate);

            //All terms must match (AND search)
            return searchTerms.every(term => searchableText.includes(term));

        });
    }, [advocates, searchTerm]);
}