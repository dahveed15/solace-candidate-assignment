interface SearchSectionProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    onReset: () => void;
    resultCount: number;
}

export function SearchSection({
    searchTerm,
    onSearchChange,
    onReset,
    resultCount
}: SearchSectionProps) {
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onSearchChange(e.target.value);
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                        Search Advocates
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            id="search"
                            type="text"
                            className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Search by name, city, specialty, experience..."
                            onChange={onChange}
                            value={searchTerm}
                        />
                    </div>
                </div>
                <button
                    onClick={onReset}
                    disabled={searchTerm === ''}
                    className="lg:mt-6 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                    Reset
                </button>
            </div>

            {searchTerm && (
                <div className="mt-4 flex items-center text-sm text-gray-600">
                    <span>Showing results for: </span>
                    <span className="ml-2 font-semibold text-blue-600">{searchTerm}</span>
                    <span className="ml-2 text-gray-400">
                        ({resultCount} {resultCount === 1 ? 'advocate' : 'advocates'})
                    </span>
                </div>
            )}

            <div className="mt-3 text-xs text-gray-500">
                {`Tip: Use multiple terms like "John New York" to narrow results.`}
            </div>
        </div>
    );
}