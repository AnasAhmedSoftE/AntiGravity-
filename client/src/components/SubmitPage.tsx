'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SubmitPage({ params: { lang }, dict }: { params: { lang: string }, dict: any }) {
    const router = useRouter();
    const [formData, setFormData] = useState({
        coupleNames: '',
        weddingDate: '',
        location: '',
        submittedByEmail: '',
        details: '',
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch('http://localhost:3001/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setMessage(dict.submit.success);
                setFormData({ coupleNames: '', weddingDate: '', location: '', submittedByEmail: '', details: '' });
            } else {
                setMessage('Error submitting request.');
            }
        } catch (error) {
            setMessage('Error submitting request.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{dict.submit.title}</h1>
                    <p className="text-gray-600">Fill in the details below to submit your wedding celebration</p>
                </div>

                {message ? (
                    <div className="card text-center py-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Success!</h3>
                        <p className="text-gray-600 mb-6">{message}</p>
                        <Link href={`/${lang}`} className="btn-primary inline-block">
                            Back to Home
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="card">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {dict.submit.coupleNames}
                                </label>
                                <input
                                    type="text"
                                    name="coupleNames"
                                    required
                                    value={formData.coupleNames}
                                    onChange={handleChange}
                                    className="input"
                                    placeholder="John & Jane"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {dict.submit.weddingDate}
                                </label>
                                <input
                                    type="date"
                                    name="weddingDate"
                                    required
                                    value={formData.weddingDate}
                                    onChange={handleChange}
                                    className="input"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {dict.submit.location}
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    required
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="input"
                                    placeholder="City, Venue"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {dict.submit.email}
                                </label>
                                <input
                                    type="email"
                                    name="submittedByEmail"
                                    required
                                    value={formData.submittedByEmail}
                                    onChange={handleChange}
                                    className="input"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {dict.submit.details} <span className="text-gray-500">(Optional)</span>
                                </label>
                                <textarea
                                    name="details"
                                    value={formData.details}
                                    onChange={handleChange}
                                    rows={4}
                                    className="input resize-none"
                                    placeholder="Additional information..."
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary flex-1"
                            >
                                {loading ? 'Submitting...' : dict.submit.submitBtn}
                            </button>
                            <Link href={`/${lang}`} className="btn-secondary">
                                Cancel
                            </Link>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
