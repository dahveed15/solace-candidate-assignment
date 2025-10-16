"use client";

import { useEffect, useState } from "react";

interface Advocate {
  id: number;
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
  createdAt?: string;
}

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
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
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;
    setSearchTerm(searchValue);

    console.log("filtering advocates...");
    const filteredAdvocates = advocates.filter((advocate) => {
      const searchLower = searchValue.toLowerCase();
      return (
        advocate.firstName.toLowerCase().includes(searchLower) ||
        advocate.lastName.toLowerCase().includes(searchLower) ||
        advocate.city.toLowerCase().includes(searchLower) ||
        advocate.degree.toLowerCase().includes(searchLower) ||
        advocate.specialties.some(specialty =>
          specialty.toLowerCase().includes(searchLower)
        ) ||
        advocate.yearsOfExperience.toString().includes(searchValue) ||
        advocate.phoneNumber.toString().includes(searchValue)
      );
    });

    setFilteredAdvocates(filteredAdvocates);
  };

  const onClick = () => {
    setSearchTerm("");
    setFilteredAdvocates(advocates);
  };

  if (isLoading) {
    return (
      <main style={{ margin: "24px" }}>
        <h1>Solace Advocates</h1>
        <p>Loading advocates...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ margin: "24px" }}>
        <h1>Solace Advocates</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
      </main>
    );
  }

  return (
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <div>
        <p>
          Searching for: <span>{searchTerm}</span>
        </p>
        <input
          style={{ border: "1px solid black" }}
          onChange={onChange}
          value={searchTerm}
          placeholder="Search by name, city, specialty..."
        />
        <button onClick={onClick} disabled={searchTerm === ''}>Reset</button>
      </div>
      <br />
      <br />
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>First Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Last Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>City</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Degree</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Specialties</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Years of Experience</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {filteredAdvocates.map((advocate, index) => {
            const key = advocate.id
              ? advocate.id
              : `advocate-${index}-${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`;

            return (
              <tr key={key}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{advocate.firstName}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{advocate.lastName}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{advocate.city}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{advocate.degree}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {advocate.specialties.map((s, i) => (
                    <div key={`${key}-specialty-${i}`}>{s}</div>
                  ))}
                </td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{advocate.yearsOfExperience}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{advocate.phoneNumber}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {filteredAdvocates.length === 0 && !isLoading && (
        <p>No advocates found matching your search.</p>
      )}
    </main>
  );
}