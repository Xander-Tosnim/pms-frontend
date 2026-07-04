'use client'

import PropertyCard from "./_components/PropertyCard";
import { useState, useEffect } from "react";
import CreatePropertyModal from "./_components/CreatePropertyModal";
import { getCurrentProperties } from "@/actions/property";

export default function Property() {
    const [modalOpen, setModalOpen] = useState<boolean>(false);
    const [properties, setProperties] = useState<any[]>([]);

    console.log(properties)

    useEffect(() => {
        getCurrentProperties().then((data) => {
            if (Array.isArray(data)) setProperties(data);
        });
    }, []);

    const handleCreateSuccess = async () => {
        const data = await getCurrentProperties();
        if (Array.isArray(data)) setProperties(data);
        setModalOpen(false);
    };

    return (
        <div className="ml-60 mt-6 min-w-4xl">
            <div className="">
                <h1 className="text-4xl uppercase font-bold">Property</h1>
                <div className="border max-w-xs" />
            </div>
            <div className="flex justify-between m-2">
                <h2 className="text-3xl">
                    Properties You Have
                </h2>
                <button
                    className="border hover:border-black rounded-full px-4 hover:px-8 transition-all duration-500 ease-in-out cursor-pointer hover:bg-white hover:text-black antialiased"
                    onClick={() => setModalOpen(true)}
                >
                    Create New Property
                </button>
            </div>
            <PropertyCard properties={properties} />
            <CreatePropertyModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onSuccess={handleCreateSuccess}
            />
        </div>
    )
}