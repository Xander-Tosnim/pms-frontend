'use client'

import Link from "next/link";

export default function PropertyCard({ properties }: { properties: any[] }) {
    
    return (
        <div className="min-w-2xl mt-3">
            {(properties.length === 0) ? (
                <div>There are no properties</div>
            ) : (
                <div>
                    {properties.map((p) => (
                        <div key={p.id} className="border m-2 p-2 flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl">{p.name}</h3>
                                <p>Location: {p.location}</p>
                                <p>Size: {p.size}</p>
                                <p>Type: {p.type}</p>
                                <p>Description: {p.description}</p>
                            </div>
                            <Link href={`/property/${p.id}`} className="border py-8 px-4 hover:px-12 rounded-xl transition-all duration-500 hover:bg-white hover:text-black antialiased">
                                Details
                            </Link>
                        </div>

                    ))}
                </div>
            )}
        </div>
    )
}