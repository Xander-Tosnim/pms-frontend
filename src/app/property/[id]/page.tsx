'use client'

import { useParams } from "next/navigation"
import { useEffect, useState } from "react";
import { getPropertyById } from "@/actions/property";
import MemberCard from "./_components/MemberCard";
import AddMemberModal from "./_components/AddMemberModal";

export default function PropertyById() {
    const [modalOpen, setModalOpen] = useState(false);
    const [data, setData] = useState<any>(null);
    const { id } = useParams();

    useEffect(() => {
        getPropertyById(id as string).then((data) => setData(data))
    }, [modalOpen])

    if (!data) return <div className="ml-60 animate-ping">Please Wait a moment......</div>

    return (
        <div className="ml-60 mt-6 min-w-4xl">
            <div>
                <h1 className="text-6xl uppercase tracking-widest underline decoration-4 decoration-dashed font-bold">{data.name}</h1>
                <div className="text-lg">
                    <p>Location: {data.location}</p>
                    <p>Size: {data.size}</p>
                    <p>Type: {data.type}</p>
                    <p>Description: {data.description}</p>
                    <p>Created At: {new Intl.DateTimeFormat("en-GB").format(new Date(data.createdAt))}</p>
                </div>
                <div className="my-3">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="tracking-wider text-5xl font-extrabold underline decoration-3">Members:</h2>
                        <button
                            className="text-lg border hover:border-black py-2 px-6 hover:px-10 rounded-full hover:bg-white hover:text-black transition-all duration-500 ease-in-out cursor-pointer antialiased"
                            onClick={() => setModalOpen(true)}
                        >
                            Add New Member
                        </button>
                    </div>
                    <MemberCard members={data.property_members} invitedMembers={data.invitations} />
                </div>
            </div>
            <AddMemberModal
                propertyId={id as string}
                isOpen={modalOpen}
                currentMembers={data.property_members}
                onClose={() => setModalOpen(false)}
                onSuccess={() => { /* refetch members */ }}
            />
        </div>
    )
}