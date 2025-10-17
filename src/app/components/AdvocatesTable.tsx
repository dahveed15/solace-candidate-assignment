import { Advocate } from '../types/advocate';
import { SpecialtiesList } from './SpecialtiesList';

interface AdvocatesTableProps {
    advocates: Advocate[];
}

export function AdvocatesTable({ advocates }: AdvocatesTableProps) {
    const formatPhoneNumber = (phone: number) => {
        const phoneStr = phone.toString();
        return `(${phoneStr.slice(0, 3)}) ${phoneStr.slice(3, 6)}-${phoneStr.slice(6)}`;
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Advocate
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Location & Degree
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Specialties
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Experience
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Contact
                        </th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {advocates.map((advocate, index) => {
                        const key = advocate.id || `advocate-${index}-${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`;
                        return (
                            <tr key={key} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div>
                                        <div className="text-sm font-medium text-gray-900">
                                            {advocate.firstName} {advocate.lastName}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">{advocate.city}</div>
                                    <div className="text-sm text-gray-500">{advocate.degree}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <SpecialtiesList
                                        specialties={advocate.specialties}
                                        advocateKey={String(key)}
                                    />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">
                                        {advocate.yearsOfExperience} {advocate.yearsOfExperience === 1 ? 'year' : 'years'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {formatPhoneNumber(advocate.phoneNumber)}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}