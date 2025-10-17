"use client";

import { useState } from 'react';

interface SpecialtiesListProps {
    specialties: string[];
    advocateKey: string;
}

export function SpecialtiesList({ specialties, advocateKey }: SpecialtiesListProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const displayedSpecialties = isExpanded ? specialties : specialties.slice(0, 3);
    const hasMore = specialties.length > 3;

    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className="flex flex-col gap-2 max-w-xs">
            <div className="flex flex-wrap gap-1">
                {displayedSpecialties.map((specialty, i) => (
                    <span
                        key={`${advocateKey}-specialty-${i}`}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                        {specialty}
                    </span>
                ))}
            </div>

            {hasMore && (
                <button
                    onClick={toggleExpanded}
                    className="text-left text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                    {isExpanded ? 'Show less' : `+${specialties.length - 3} more`}
                </button>
            )}
        </div>
    );
}