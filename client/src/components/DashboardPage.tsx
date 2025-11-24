'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage({ params: { lang }, dict }: { params: { lang: string }, dict: any }) {
    const router = useRouter();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push(`/${lang}/admin/login`);
            return;
        }

        fetch('http://localhost:3001/api/requests/all', {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => {
                if (res.status === 401 || res.status === 403) {
                    localStorage.removeItem('token');
                    router.push(`/${lang}/admin/login`);
                    throw new Error('Unauthorized');
                }
                return res.json();
            })
            .then((data) => {
                setRequests(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [lang, router]);

    const updateStatus = async (id: number, status: string) => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`http://localhost:3001/api/requests/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ status }),
            });

            if (res.ok) {
                setRequests((prev: any) =>
                    prev.map((req: any) => (req.id === id ? { ...req, status } : req))
                );
            }
        } catch (error) {
            console.error('Error updating status', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        router.push(`/${lang}`);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-900">{dict.admin.dashboardTitle}</h1>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                            {dict.common.logout}
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {requests.length === 0 ? (
                    <div className="card text-center py-12">
                        <p className="text-gray-500 text-lg">No requests submitted yet</p>
                    </div>
                ) : (
                    <div className="card overflow-hidden p-0">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-start text-sm font-semibold text-gray-900">
                                            {dict.submit.coupleNames}
                                        </th>
                                        <th className="px-6 py-4 text-start text-sm font-semibold text-gray-900">
                                            {dict.submit.weddingDate}
                                        </th>
                                        <th className="px-6 py-4 text-start text-sm font-semibold text-gray-900">
                                            {dict.submit.location}
                                        </th>
                                        <th className="px-6 py-4 text-start text-sm font-semibold text-gray-900">
                                            {dict.admin.status}
                                        </th>
                                        <th className="px-6 py-4 text-start text-sm font-semibold text-gray-900">
                                            {dict.admin.actions}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {requests.map((req: any) => (
                                        <tr key={req.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900">{req.coupleNames}</div>
                                                <div className="text-sm text-gray-500">{req.submittedByEmail}</div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-700">
                                                {new Date(req.weddingDate).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric'
                                                })}
                                            </td>
                                            <td className="px-6 py-4 text-gray-700">
                                                {req.location}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`badge ${req.status === 'APPROVED' ? 'badge-approved' :
                                                        req.status === 'REJECTED' ? 'badge-rejected' :
                                                            'badge-pending'
                                                    }`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    {(req.status === 'PENDING' || req.status === 'REJECTED') && (
                                                        <button
                                                            onClick={() => updateStatus(req.id, 'APPROVED')}
                                                            className="btn-success"
                                                        >
                                                            {dict.admin.approve}
                                                        </button>
                                                    )}
                                                    {(req.status === 'PENDING' || req.status === 'APPROVED') && (
                                                        <button
                                                            onClick={() => updateStatus(req.id, 'REJECTED')}
                                                            className="btn-danger"
                                                        >
                                                            {dict.admin.reject}
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
