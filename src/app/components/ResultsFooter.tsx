interface ResultsFooterProps {
    filteredCount: number;
    totalCount: number;
    hasSearchTerm: boolean;
}

export function ResultsFooter({ filteredCount, totalCount, hasSearchTerm }: ResultsFooterProps) {
    if (filteredCount === 0) return null;

    return (
        <div className="mt-8 text-center text-sm text-gray-500">
            <p>
                Showing {filteredCount} of {totalCount} advocates
                {hasSearchTerm && ' matching your search'}
            </p>
        </div>
    );
}