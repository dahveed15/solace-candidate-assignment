"use client";

import { useState } from "react";
import { useDebounce } from "./hooks/useDebounce";
import { useAdvocates } from "./hooks/useAdvocates";
import { useAdvocateSearch } from "./hooks/useAdvocateSearch";
import { LoadingState } from "./components/LoadingState";
import { ErrorState } from "./components/ErrorState";
import { PageContainer } from "./components/PageContainer";
import { PageHeader } from "./components/PageHeader";
import { SearchSection } from "./components/SearchSection";
import { ResultsContainer } from "./components/ResultsContainer";
import { AdvocatesTable } from "./components/AdvocatesTable";
import { EmptyState } from "./components/EmptyState";
import { ResultsFooter } from "./components/ResultsFooter";

export default function Home() {
  const { advocates, isLoading, error } = useAdvocates();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredAdvocates = useAdvocateSearch(advocates, debouncedSearchTerm);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  const handleReset = () => {
    setSearchTerm("");
  };

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  return (
    <PageContainer>
      <PageHeader />

      <SearchSection
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onReset={handleReset}
        resultCount={filteredAdvocates.length}
      />

      <ResultsContainer>
        {filteredAdvocates.length > 0 ? (
          <AdvocatesTable advocates={filteredAdvocates} />
        ) : (
          <EmptyState hasSearchTerm={searchTerm.length > 0} />
        )}
      </ResultsContainer>

      <ResultsFooter
        filteredCount={filteredAdvocates.length}
        totalCount={advocates.length}
        hasSearchTerm={searchTerm.length > 0}
      />
    </PageContainer>
  );
}