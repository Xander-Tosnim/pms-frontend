'use client'

import { useState, useEffect } from "react";
import { addMember } from "@/actions/member";
import { memberByEmail } from "@/actions/member";

const MEMBER_ROLES = ['TENANT', 'MANAGER', 'CARETAKER', 'GUARD', 'JANITOR'] as const;
type MemberRole = typeof MEMBER_ROLES[number];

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

export default function AddMemberModal({ propertyId, isOpen, currentMembers, onClose, onSuccess }: AddMemberModalProps) {
    const [email, setEmail] = useState('');
    const [userId, setUserId] = useState('');
    const [foundUser, setFoundUser] = useState<FetchedUser | null>(null);
    const [role, setRole] = useState<MemberRole>('TENANT');
    const [rentAmount, setRentAmount] = useState('');
    const [error, setError] = useState('');
    const [isPending, setIsPending] = useState(false);

    const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    useEffect(() => {
        const searchUser = async () => {
            if (!email) {
                setFoundUser(null);
                setUserId('');
                setError('');
                return;
            }

            if (!isValidEmail(email)) {
                setFoundUser(null);
                setUserId('');
                setError('');
                return;
            }

            const existingMember = currentMembers.some((member) => member.user.email === email);
            if (existingMember) {
                setFoundUser(null);
                setUserId('');
                setError('This user is already a member.');
                return;
            }

            try {
                setError('');
                const data = await memberByEmail(email);

                if (data?.error || !data?.id) {
                    setFoundUser(null);
                    setUserId('');
                    setError('Add as email and invite user');
                    return;
                }

                setFoundUser(data);
                setUserId(data.id);
            } catch (err: any) {
                setFoundUser(null);
                setUserId('');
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

        const body = foundUser
            ? {
                userId,
                role,
                rentAmount: role === 'TENANT' && rentAmount ? parseFloat(rentAmount) : undefined,
            }
            : {
                email,
                role,
                rentAmount: role === 'TENANT' && rentAmount ? parseFloat(rentAmount) : undefined,
            };

        const result = await addMember(propertyId, body);

        setIsPending(false);

        if (result?.error) {
            setError(result.error);
            return;
        }

        setEmail('');
        setUserId('');
        setFoundUser(null);
        setRole('TENANT');
        setRentAmount('');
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
                    <h2 className="text-xl font-semibold text-white">Add Member</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors cursor-pointer text-xl leading-none"
                    >
                        ✕
                    </button>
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

                {/* Role */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-gray-300">Role</label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as MemberRole)}
                        className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white focus:outline-none focus:border-gray-500"
                    >
                        {MEMBER_ROLES.map((role) => (
                            <option key={role} value={role} className="bg-neutral-900">{role}</option>
                        ))}
                    </select>
                </div>

                {/* Rent Amount — only shown when TENANT */}
                {role === 'TENANT' && (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm text-gray-300">Rent Amount</label>
                        <input
                            type="number"
                            value={rentAmount}
                            onChange={(e) => setRentAmount(e.target.value)}
                            placeholder="e.g. 1500.00"
                            className="bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-gray-500"
                        />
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
                        disabled={isPending || !isValidEmail(email)}
                        className="flex-1 bg-black hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-2 text-sm font-semibold text-white hover:text-black transition-all duration-500 cursor-pointer"
                    >
                        {isPending
                            ? 'Adding...'
                            : foundUser
                                ? 'Add Member'
                                : 'Add & Invite'}
                    </button>
                </div>
            </div>
        </div>
    );
}