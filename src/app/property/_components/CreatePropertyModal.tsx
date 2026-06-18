'use client'

import { useState } from "react";
import { createProperty } from "@/actions/property";

const PROPERTY_TYPES = ['RESIDENTIAL', 'COMMERCIAL', 'INDUSTRIAL', 'SPECIAL_PURPOSE'] as const;
type PropertyType = typeof PROPERTY_TYPES[number];

interface CreatePropertyModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CreatePropertyModal({ isOpen, onClose }: CreatePropertyModalProps) {
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [size, setSize] = useState('');
    const [type, setType] = useState<PropertyType>('RESIDENTIAL');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [isPending, setIsPending] = useState(false);

    if (!isOpen) return null;

    async function handleSubmit() {
        setError('');
        setIsPending(true);
        const result = await createProperty({ name, location, size, type, description });
        setIsPending(false);
        if (result?.error) {
            setError(result.error);
            return;
        }
        setName('');
        setLocation('');
        setSize('');
        setType('RESIDENTIAL');
        setDescription('');
        onClose();
    }

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div
            onClick={handleOverlayClick}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        >
            <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 w-full max-w-md flex flex-col gap-4">

                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-white">Create Property</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors cursor-pointer text-xl leading-none"
                    >
                        ✕
                    </button>
                </div>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-300">Property Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sunrise Apartments"
                        className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                    />
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-300">Location</label>
                    <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Dhaka, Bangladesh"
                        className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                    />
                </div>

                {/* Size */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-300">Size</label>
                    <input
                        type="text"
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        placeholder="e.g. 1200 sqft / Large"
                        className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                    />
                </div>

                {/* Type */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-300">Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value as PropertyType)}
                        className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-gray-500"
                    >
                        {PROPERTY_TYPES.map((t) => (
                            <option key={t} value={t} className="bg-neutral-900">{t}</option>
                        ))}
                    </select>
                </div>

                {/* Description */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-300">Description <span className="text-gray-500">(optional)</span></label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Brief description of the property..."
                        rows={3}
                        className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500 resize-none"
                    />
                </div>

                {error && (
                    <p className="text-red-400 text-sm">{error}</p>
                )}

                <div className="flex gap-3 mt-2">
                    <button
                        onClick={onClose}
                        className="flex-1 border border-white/20 rounded-lg py-2 text-sm text-gray-300 hover:bg-red-500 hover:text-white hover:font-bold transition-all cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isPending || !name || !location || !size}
                        className="flex-1 bg-black hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2 text-sm font-semibold text-white hover:text-black transition-all duration-500 cursor-pointer"
                    >
                        {isPending ? 'Creating...' : 'Create Property'}
                    </button>
                </div>

            </div>
        </div>
    );
}