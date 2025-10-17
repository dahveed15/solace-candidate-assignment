interface ResultsContainerProps {
    children: React.ReactNode;
}

export function ResultsContainer({ children }: ResultsContainerProps) {
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {children}
        </div>
    );
}