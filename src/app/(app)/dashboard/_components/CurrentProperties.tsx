'use client'

import { getCurrentProperties } from "@/actions/property";
import { useEffect, useState } from "react";


export default  function CurrentProperties() {
    const [properties, setProperties] = useState<any[]>([]);

    useEffect(() => {
        getCurrentProperties().then((data) => {
            if (Array.isArray(data)) {
                setProperties(data)
            };
        });
    }, []);
    
    return(
        <div className="border border-gray-200 min-w-2xl mt-3">
            <h2 className="text-3xl ml-2 underline">
                Your Properties
            </h2>
            {(properties.length === 0) ? (
                <div>There are no properties</div>
            ): (
                <div>
                    {properties.map((p) => (
                        <div key={p.id} className="border m-2 p-2">
                            <h3 className="text-2xl">{p.name}</h3>
                            <p>Location: {p.location}</p>
                            <p>Size: {p.size}</p></div>
                    ))}
                </div>
            )}
        </div>
    )
}