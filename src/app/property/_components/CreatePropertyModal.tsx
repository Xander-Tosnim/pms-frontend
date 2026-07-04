'use client'

import { useEffect, useRef, useState } from "react";
import { createProperty } from "@/actions/property";
import { memberByEmail } from "@/actions/member";
import { X } from "lucide-react";

const PROPERTY_TYPES = ['RESIDENTIAL', 'COMMERCIAL', 'INDUSTRIAL', 'SPECIAL_PURPOSE'] as const;
type PropertyType = typeof PROPERTY_TYPES[number];

interface CreatePropertyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

interface FetchedUser {
    id: string;
    name: string;
    phone: string;
    role?: string;
}

interface UnitInput {
    name: string;
    floor?: number | null;
    state?: 'OCCUPIED' | 'VACANT' | 'UNDER_MAINTENANCE';
    rentAmount?: number | null;
    occupiedBy?: string | null;
}

export default function CreatePropertyModal({ isOpen, onClose, onSuccess }: CreatePropertyModalProps) {
    const createEmptyUnit = (): UnitInput => ({
        name: '',
        floor: null,
        state: 'VACANT',
        rentAmount: null,
        occupiedBy: null,
    });

    
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [size, setSize] = useState('');
    const [type, setType] = useState<PropertyType>('RESIDENTIAL');
    const [description, setDescription] = useState('');
    const [units, setUnits] = useState<UnitInput[]>([]);
    const [unitUsers, setUnitUsers] = useState<Array<FetchedUser | null>>([]);
    const [unitErrors, setUnitErrors] = useState<string[]>([]);
    const [error, setError] = useState('');
    const [isPending, setIsPending] = useState(false);
    const searchTimeouts = useRef<Record<number, ReturnType<typeof setTimeout>>>({});
    
    const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    
    const updateUnit = <K extends keyof UnitInput>(index: number, field: K, value: UnitInput[K]) => {
        setUnits((prev) => prev.map((unit, unitIndex) => (
            unitIndex === index ? { ...unit, [field]: value } : unit
        )));
    };
    
    const updateUnitUser = (index: number, user: FetchedUser | null) => {
        setUnitUsers((prev) => prev.map((item, itemIndex) => itemIndex === index ? user : item));
    };
    
    const updateUnitError = (index: number, message: string) => {
        setUnitErrors((prev) => prev.map((item, itemIndex) => itemIndex === index ? message : item));
    };
    
    const addUnit = () => {
        setUnits((prev) => [...prev, createEmptyUnit()]);
        setUnitUsers((prev) => [...prev, null]);
        setUnitErrors((prev) => [...prev, '']);
    };
    
    const removeUnit = (index: number) => {
        setUnits((prev) => prev.filter((_, unitIndex) => unitIndex !== index));
        setUnitUsers((prev) => prev.filter((_, unitIndex) => unitIndex !== index));
        setUnitErrors((prev) => prev.filter((_, unitIndex) => unitIndex !== index));
        if (searchTimeouts.current[index]) {
            clearTimeout(searchTimeouts.current[index]);
            delete searchTimeouts.current[index];
        }
    };
    
    const handleOccupiedByChange = (index: number, value: string) => {
        updateUnit(index, 'occupiedBy', value || null);
        updateUnitUser(index, null);
        updateUnitError(index, '');
        
        if (searchTimeouts.current[index]) {
            clearTimeout(searchTimeouts.current[index]);
        }
        
        if (!value) {
            return;
        }
        
        const email = value.trim();
        if (!isValidEmail(email)) {
            updateUnitError(index, 'Enter a valid email address');
            return;
        }
        
        searchTimeouts.current[index] = setTimeout(async () => {
            try {
                const data = await memberByEmail(email);
                
                if (data?.error || !data?.id) {
                    updateUnitUser(index, null);
                    updateUnitError(index, 'User not found, an invitation email will be sent');
                    return;
                }
                
                updateUnitUser(index, data);
                updateUnitError(index, '');
            } catch (err) {
                updateUnitUser(index, null);
                updateUnitError(index, 'User not found, an invitation email will be sent');
            }
        }, 500);
    };
    
    useEffect(() => {
        return () => {
            Object.values(searchTimeouts.current).forEach(clearTimeout);
        };
    }, []);
    
    if (!isOpen) return null;

    const hasInvalidEmailError = unitErrors.some((message) =>
        message === 'Enter a valid email address'
    );

    async function handleSubmit() {
        setError('');
        setIsPending(true);
        const result = await createProperty({ name, location, size, type, description, units });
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
        setUnits([]);
        setUnitUsers([]);
        setUnitErrors([]);
        onSuccess();
        onClose();
    }

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div
            onClick={handleOverlayClick}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm overflow-y-auto p-4"
        >
            <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 w-full max-w-md flex flex-col gap-4 my-4 max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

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

                <div className="flex flex-col gap-3">
                    {(units.length > 0) && <label className="text-sm text-gray-300">Units</label>}
                    {units.map((unit, index) => (
                        <div key={index} className="rounded-xl border border-white/10 bg-white/5 p-3 space-y-3">
                            <div className="flex items-center justify-end">
                                <button
                                    type="button"
                                    onClick={() => removeUnit(index)}
                                    className="text-gray-400 hover:text-black hover:bg-white transition-colors px-1 rounded-2xl cursor-pointer text-md"
                                >
                                    <X />
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs text-gray-400">Name</label>
                                    <input
                                        type="text"
                                        value={unit.name}
                                        onChange={(e) => updateUnit(index, 'name', e.target.value)}
                                        placeholder="Unit name"
                                        className="bg-neutral-950/80 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                                    />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs text-gray-400">Floor</label>
                                    <input
                                        type="number"
                                        value={unit.floor ?? ''}
                                        onChange={(e) => updateUnit(index, 'floor', e.target.value === '' ? null : Number(e.target.value))}
                                        placeholder="0"
                                        className="bg-neutral-950/80 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs text-gray-400">State</label>
                                    <select
                                        value={unit.state ?? 'VACANT'}
                                        onChange={(e) => updateUnit(index, 'state', e.target.value as UnitInput['state'])}
                                        className="bg-neutral-950/80 border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-gray-500"
                                    >
                                        <option value="OCCUPIED" className="bg-neutral-900">OCCUPIED</option>
                                        <option value="VACANT" className="bg-neutral-900">VACANT</option>
                                        <option value="UNDER_MAINTENANCE" className="bg-neutral-900">UNDER_MAINTENANCE</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs text-gray-400">Rent Amount</label>
                                    <input
                                        type="number"
                                        value={unit.rentAmount ?? ''}
                                        onChange={(e) => updateUnit(index, 'rentAmount', e.target.value ? Number(e.target.value) : null)}
                                        placeholder="0"
                                        className="bg-neutral-950/80 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-gray-400">Occupied By</label>
                                <input
                                    type="email"
                                    value={unit.occupiedBy ?? ''}
                                    onChange={(e) => handleOccupiedByChange(index, e.target.value)}
                                    placeholder="enter-user@email.com"
                                    className={`bg-neutral-950/80 border rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500 ${unitErrors[index] ? 'border-red-500' : 'border-white/10'}`}
                                />
                                {unitErrors[index] && (
                                    <p className="text-red-400 text-xs">{unitErrors[index]}</p>
                                )}
                                {unitUsers[index] && (
                                    <div className="bg-white/5 border border-dashed border-white rounded-lg p-3 mt-2 text-sm">
                                        <p className="text-gray-400">Verified User Info:</p>
                                        <p className="text-white font-medium">Name: <span className="text-gray-300">{unitUsers[index]?.name}</span></p>
                                        <p className="text-white font-medium">Phone: <span className="text-gray-300">{unitUsers[index]?.phone}</span></p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    <button
                        onClick={addUnit}
                        disabled={isPending}
                        className="w-full bg-black hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2 text-sm font-semibold text-white hover:text-black transition-all duration-500 cursor-pointer"
                    >
                        Add Unit
                    </button>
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
                        disabled={isPending || !name || !location || !size || hasInvalidEmailError}
                        className="flex-1 bg-black hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2 text-sm font-semibold text-white hover:text-black transition-all duration-500 cursor-pointer"
                    >
                        {isPending ? 'Creating...' : 'Create Property'}
                    </button>
                </div>

            </div>
        </div>
    );
}