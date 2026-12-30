'use client'

import { useState, useEffect } from "react";
import { createUnit } from "@/actions/unit";
import { memberByEmail } from "@/actions/member";


interface AddMemberModalProps {
    propertyId: string;
    isOpen: boolean;
    currentMembers: any[];
    onClose: () => void;
    onSuccess: () => void;
}

interface FetchedUser {
    id: string;
    name: string;
    phone: string;
}

export default function AddUnitModal({ propertyId, isOpen, currentMembers, onClose, onSuccess }: AddMemberModalProps) {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [foundUser, setFoundUser] = useState<FetchedUser | null>(null);
    const [floor, setFloor] = useState<number | null>(null);
    const [state, setState] = useState<'VACANT' | 'OCCUPIED' | 'UNDER_MAINTENANCE'>('VACANT');
    const [rentAmount, setRentAmount] = useState<number | null>(null);
    const [error, setError] = useState('');
    const [isPending, setIsPending] = useState(false);

    const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    useEffect(() => {
        const searchUser = async () => {
            if (!email) {
                setFoundUser(null);
                setError('');
                return;
            }

            if (!isValidEmail(email)) {
                setFoundUser(null);
                setError('');
                return;
            }

            const existingMember = currentMembers.some((member) => member.user.email === email);
            if (existingMember) {
                setFoundUser(null);
                setError('This user is already a member.');
                return;
            }

            try {
                setError('');
                const data = await memberByEmail(email);

                if (data?.error || !data?.id) {
                    setFoundUser(null);
                    setError('Add as email and invite user');
                    return;
                }

                setFoundUser(data);
            } catch (err: any) {
                setFoundUser(null);
                setError('Add as email and invite user');
            }
        };

        const delayDebounce = setTimeout(() => {
            searchUser();
        }, 500);

        return () => clearTimeout(delayDebounce);
    }, [email, currentMembers]);

    if (!isOpen) return null;

    async function handleSubmit() {
        setError('');
        setIsPending(true);

        const body = [{
            name,
            propertyId,
            floor: floor ?? 0,
            state,
            rentAmount: rentAmount ?? undefined,
            occupiedBy: email
        }];


        const result = await createUnit(body);

        setIsPending(false);

        if (result?.error) {
            setError(result.error);
            return;
        }

        setEmail('');
        setFoundUser(null);
        setFloor(null);
        setRentAmount(null);
        onSuccess();
        onClose();
    }

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            onClick={handleOverlayClick}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
        >
            <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 w-full max-w-md flex flex-col gap-4">

                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-white">Add Unit</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors cursor-pointer text-xl leading-none"
                    >
                        ✕
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-gray-400">Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Unit name"
                            className="bg-neutral-950/80 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-gray-400">Floor</label>
                        <input
                            type="number"
                            value={floor ?? ''}
                            onChange={(e) => setFloor(e.target.value === '' ? null : Number(e.target.value))}
                            placeholder="0"
                            className="bg-neutral-950/80 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-gray-400">State</label>
                        <select
                            value={state ?? 'VACANT'}
                            onChange={(e) => setState(e.target.value as 'OCCUPIED' | 'VACANT' | 'UNDER_MAINTENANCE')}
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
                            value={rentAmount ?? ''}
                            onChange={(e) => setRentAmount(e.target.value ? Number(e.target.value) : null)}
                            placeholder="0"
                            className="bg-neutral-950/80 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                        />
                    </div>
                </div>

                {/* Search By Email */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-300">Search by Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="enter-user@email.com"
                        className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                    />
                </div>

                {/* Conditionally reveal found user details */}
                {foundUser && (
                    <div className="bg-white/5 border border-dashed border-white rounded-lg p-3 flex flex-col gap-1 text-sm">
                        <p className="text-gray-400">Verified Member Info:</p>
                        <p className="text-white font-medium">Name: <span className="text-gray-300">{foundUser.name}</span></p>
                        <p className="text-white font-medium">Phone: <span className="text-gray-300">{foundUser.phone}</span></p>
                    </div>
                )}
                {error && (
                    <p className="text-red-400 text-sm">{error}</p>
                )}

                <div className="flex gap-3 mt-2">
                    <button onClick={onClose} className="flex-1 border border-white/20 rounded-lg py-2 text-sm text-gray-300 hover:bg-red-500 hover:text-white hover:font-bold transition-all cursor-pointer">
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isPending || name === '' || error === 'This user is already a member.'}
                        className="flex-1 bg-black hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2 text-sm font-semibold text-white hover:text-black transition-all duration-500 cursor-pointer"
                    >
                        {isPending
                            ? 'Adding...' : 'Add Unit'}
                    </button>
                </div>
            </div>
        </div>
    );
}